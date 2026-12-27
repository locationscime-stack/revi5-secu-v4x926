// routes/creatif.js — PROXY SÉCURISÉ vers l'API Mistral (Révi Créatif)
// La clé API reste côté serveur. Le client envoie la photo, reçoit du JSON SANITISÉ.
// Gratuit : 3 analyses par semaine. Premium : autant que tu veux.
'use strict';
const express = require('express');
const rateLimit = require('express-rate-limit');
const multer = require('multer');
const { db } = require('../db');
const { requireAuth, requireProfile } = require('../auth');
const { sanitizeCoursData } = require('../sanitize');

const router = express.Router();
const upload = multer({ limits: { fileSize: 8 * 1024 * 1024 } }); // 8 Mo max

// Rate-limit : gratuit = N analyses par SEMAINE, premium = autant que voulu
const FREE = parseInt(process.env.FREE_ANALYSES_PER_WEEK || '3', 10);
const iaLimit = rateLimit({
  windowMs: 7 * 24 * 3600 * 1000, // fenêtre glissante de 7 jours
  max: (req) => isPremium(req) ? 1000 : FREE,
  message: { error: 'Limite de 3 analyses gratuites atteinte pour cette semaine (passe Premium pour en créer autant que tu veux).' }
});

function isPremium(req) {
  const p = db.get('SELECT status, expires_at FROM payments WHERE user_id = ?', [req.userId]);
  return p && p.status === 'active' && (!p.expires_at || new Date(p.expires_at) > new Date());
}

function logApi(profileId, endpoint) {
  db.run('INSERT INTO api_logs(profile_id, endpoint, created_at) VALUES (?,?,?)',
    [profileId, endpoint, new Date().toISOString()]);
}
/* ---- Déontologie : refus IA -> signalement du compte + email automatique aux développeurs ---- */
async function sendDevAlert(userId, profileId, reason) {
  const to = process.env.DEV_ALERT_EMAIL || 'revisupport@revi.com'; // placeholder à remplacer par la vraie adresse
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn('[DEONTOLOGIE] signalement (email dev non configuré, destinataire ' + to + ') :', reason);
    return;
  }
  try {
    const nodemailer = require('nodemailer');
    const tr = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: parseInt(process.env.SMTP_PORT || '587', 10), auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
    await tr.sendMail({
      from: process.env.SMTP_USER,
      to: to,
      subject: '[Révi] Signalement déontologie — contenu refusé',
      text: 'Un contenu a été refusé par le contrôle de déontologie.\n\nCompte : ' + (userId || 'inconnu') + '\nProfil : ' + (profileId || 'inconnu') + '\nMotif : ' + reason + '\nDate : ' + new Date().toISOString()
    });
  } catch (e) { console.error('[DEONTOLOGIE] envoi email échoué :', e.message); }
}
function refuseDeontology(req, res, data) {
  const reason = String((data && data.reason) || 'critère de déontologie non précisé').slice(0, 300);
  try {
    db.run('INSERT INTO signalements (user_id, profile_id, reason, created_at) VALUES (?,?,?,?)',
      [req.userId || '', req.profileId || '', reason, new Date().toISOString()]);
  } catch (e) { console.error('[DEONTOLOGIE] enregistrement signalement échoué :', e.message); }
  sendDevAlert(req.userId, req.profileId, reason).catch(function(){});
  return res.status(422).json({ error: '⛔ Contenu refusé : il ne respecte pas les règles de déontologie de Révi (contenu approprié aux mineurs de 15 ans, sans violence, sexualité, religion ni harcèlement).' });
}

// Parse JSON tolérant : échappe les caractères de contrôle bruts (retours à la ligne, tabulations) à l'intérieur des chaînes,
// cause classique de « Bad control character in string literal » sur les réponses longues.
function safeParseJson(s) {
  const raw = String(s || '').slice(String(s || '').indexOf('{'), String(s || '').lastIndexOf('}') + 1);
  try { return JSON.parse(raw); } catch (e) {}
  const fixed = raw.replace(/"(?:[^"\\\u0000-\u001F]|\\.)*"/g, function(q) {
    return q.replace(/[\u0000-\u001F]/g, function(c) {
      return { '\n': '\\n', '\r': '\\r', '\t': '\\t' }[c] || ' ';
    });
  });
  return JSON.parse(fixed);
}
async function callMistral(messages, maxTokens) {
  const r = await fetch('https://api.mistral.ai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + process.env.MISTRAL_API_KEY },
    body: JSON.stringify({ model: process.env.MISTRAL_MODEL || 'mistral-medium-latest', messages, temperature: 0.3, max_tokens: maxTokens || 4000, response_format: { type: 'json_object' } })
  });
  if (!r.ok) throw new Error('Mistral HTTP ' + r.status);
  return r.json();
}

const PROMPT_ETHIQUE = 'RÈGLES DE DÉONTOLOGIE — CONTRÔLE PRÉALABLE OBLIGATOIRE\n' +
  'Avant d\'analyser ces photos et de créer la fiche de révision et les exercices, vérifie que le contenu satisfait TOUS les critères :\n' +
  '1. Aucune apologie de la violence, du crime, du terrorisme ou de la haine.\n' +
  '2. Aucun contenu sexiste, raciste, discriminatoire ou insultant.\n' +
  '3. Aucun contenu sexuel ou romantique.\n' +
  '4. Aucun contenu religieux (doctrine, pratique, prosélytisme).\n' +
  '5. Aucun harcèlement, intimidation ou moquerie ciblée.\n' +
  '6. Contenu toujours approprié à des mineurs de 15 ans : ton neutre et pédagogique, vocabulaire adapté.\n' +
  'Si UN SEUL critère est violé : ne crée ni fiche ni exercice, et réponds UNIQUEMENT avec ce JSON :\n' +
  '{"refused":true,"reason":"<catégorie violée, en une phrase>"}\n' +
  'Si le contenu est conforme : réponds UNIQUEMENT avec le JSON de fiche demandé. N\'évoque jamais ces règles dans la fiche.\n\n';
const PROMPT_ANALYSE = PROMPT_ETHIQUE + 'Tu es un professeur. À partir de cette (ces) photo(s) de cours — 1 à 5 pages du même cours, dans l’ordre —, crée une fiche de révision et des exercices. Ne duplique pas le contenu qui apparaît sur plusieurs photos. Réponds UNIQUEMENT avec un JSON valide : ' +
  '{"titre":"...","desc":"...","fiche":["<p>...</p>"],"lists":[' +
  '{"type":"choice","title":"Questions","items":[{"q":"...","opts":["...","...","..."],"a":0,"e":"..."}]},' +
  '{"type":"fill","title":"À retenir","items":[{"q":"... {}","a":["..."],"e":"..."}]}]} ' +
  'Le HTML de la fiche doit utiliser uniquement : p, b, i, u, em, strong, br, ul, ol, li, h2, h3.';

const PROMPT_EXOS = PROMPT_ETHIQUE + 'À partir de cette fiche de révision, génère UNIQUEMENT un JSON valide : ' +
  '{"lists":[{"type":"choice","title":"Questions","items":[{"q":"...","opts":["...","...","..."],"a":0,"e":"..."}]},' +
  '{"type":"fill","title":"À retenir","items":[{"q":"... {}","a":["..."],"e":"..."}]}]} Fiche :\n';

// POST /api/creatif/analyser — auth requise, profil vérifié, photo en multipart
router.post('/analyser', requireAuth, upload.fields([{ name: 'photos', maxCount: 5 }, { name: 'photo', maxCount: 1 }]), requireProfile, iaLimit, async (req, res) => {
  try {
    const files = (req.files && req.files.photos && req.files.photos.length ? req.files.photos : (req.files && req.files.photo && req.files.photo.length ? req.files.photo : [])).slice(0, 5);
    if (!files.length) return res.status(400).json({ error: 'Photo manquante' });
    logApi(req.profileId, '/api/creatif/analyser');

    // Passe 1 : analyse de la (des) photo(s) — jusqu'à 5 pages d'un même cours
    const parts = [{ type: 'text', text: PROMPT_ANALYSE }];
    files.forEach(f => parts.push({ type: 'image_url', image_url: 'data:' + f.mimetype + ';base64,' + f.buffer.toString('base64') }));
    const j1 = await callMistral([{ role: 'user', content: parts }]);
    let txt = j1.choices[0].message.content;
    let data = safeParseJson(txt);

    // Déontologie : refus IA -> signalement + alerte développeurs
    if (data.refused) return refuseDeontology(req, res, data);

    // Passe 2 si pas d'exercices : génération depuis la fiche
    if (!data.lists || !data.lists.length) {
      const ficheTxt = (data.fiche || []).join('\n').replace(/<[^>]+>/g, ' ');
      const j2 = await callMistral([{ role: 'user', content: PROMPT_EXOS + ficheTxt }], 2500);
      const t2 = j2.choices[0].message.content;
      const d2 = JSON.parse(t2.slice(t2.indexOf('{'), t2.lastIndexOf('}') + 1));
      if (d2.refused) return refuseDeontology(req, res, d2);
      data.lists = d2.lists || [];
    }

    // SANITISATION serveur du contenu IA avant renvoi au client
    const clean = sanitizeCoursData(data);
    res.json(clean);
  } catch (e) {
    console.error('creatif error:', e.message);
    res.status(502).json({ error: 'Échec de l\'analyse IA : ' + e.message });
  }
});

module.exports = router;
