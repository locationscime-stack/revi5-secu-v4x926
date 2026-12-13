// routes/creatif.js — PROXY SÉCURISÉ vers l'API Mistral (Révi Créatif)
// La clé API reste côté serveur. Le client envoie la photo, reçoit du JSON SANITISÉ.
// Gratuit : 3 analyses par semaine. Premium : illimité.
'use strict';
const express = require('express');
const rateLimit = require('express-rate-limit');
const multer = require('multer');
const { db } = require('../db');
const { requireAuth, requireProfile } = require('../auth');
const { sanitizeCoursData } = require('../sanitize');

const router = express.Router();
const upload = multer({ limits: { fileSize: 8 * 1024 * 1024 } }); // 8 Mo max

// Rate-limit : gratuit = N analyses par SEMAINE, premium = illimité
const FREE = parseInt(process.env.FREE_ANALYSES_PER_WEEK || '3', 10);
const iaLimit = rateLimit({
  windowMs: 7 * 24 * 3600 * 1000, // fenêtre glissante de 7 jours
  max: (req) => isPremium(req) ? 1000 : FREE,
  message: { error: 'Limite de 3 analyses gratuites atteinte pour cette semaine (passe Premium pour illimité).' }
});

function isPremium(req) {
  const p = db.get('SELECT status, expires_at FROM payments WHERE user_id = ?', [req.userId]);
  return p && p.status === 'active' && (!p.expires_at || new Date(p.expires_at) > new Date());
}

function logApi(profileId, endpoint) {
  db.run('INSERT INTO api_logs(profile_id, endpoint, created_at) VALUES (?,?,?)',
    [profileId, endpoint, new Date().toISOString()]);
}

async function callMistral(messages, maxTokens) {
  const r = await fetch('https://api.mistral.ai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + process.env.MISTRAL_API_KEY },
    body: JSON.stringify({ model: process.env.MISTRAL_MODEL || 'mistral-medium-latest', messages, temperature: 0.3, max_tokens: maxTokens || 4000 })
  });
  if (!r.ok) throw new Error('Mistral HTTP ' + r.status);
  return r.json();
}

const PROMPT_ANALYSE = 'Tu es un professeur. À partir de cette photo de cours, crée une fiche de révision et des exercices. Réponds UNIQUEMENT avec un JSON valide : ' +
  '{"titre":"...","desc":"...","fiche":["<p>...</p>"],"lists":[' +
  '{"type":"choice","title":"Questions","items":[{"q":"...","opts":["...","...","..."],"a":0,"e":"..."}]},' +
  '{"type":"fill","title":"À retenir","items":[{"q":"... {}","a":["..."],"e":"..."}]}]} ' +
  'Le HTML de la fiche doit utiliser uniquement : p, b, i, u, em, strong, br, ul, ol, li, h2, h3.';

const PROMPT_EXOS = 'À partir de cette fiche de révision, génère UNIQUEMENT un JSON valide : ' +
  '{"lists":[{"type":"choice","title":"Questions","items":[{"q":"...","opts":["...","...","..."],"a":0,"e":"..."}]},' +
  '{"type":"fill","title":"À retenir","items":[{"q":"... {}","a":["..."],"e":"..."}]}]} Fiche :\n';

// POST /api/creatif/analyser — auth requise, profil vérifié, photo en multipart
router.post('/analyser', requireAuth, upload.single('photo'), requireProfile, iaLimit, async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'Photo manquante' });
    logApi(req.profileId, '/api/creatif/analyser');
    const imgB64 = 'data:' + req.file.mimetype + ';base64,' + req.file.buffer.toString('base64');

    // Passe 1 : analyse de la photo
    const j1 = await callMistral([{ role: 'user', content: [
      { type: 'text', text: PROMPT_ANALYSE },
      { type: 'image_url', image_url: imgB64 }
    ]}]);
    let txt = j1.choices[0].message.content;
    let data = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));

    // Passe 2 si pas d'exercices : génération depuis la fiche
    if (!data.lists || !data.lists.length) {
      const ficheTxt = (data.fiche || []).join('\n').replace(/<[^>]+>/g, ' ');
      const j2 = await callMistral([{ role: 'user', content: PROMPT_EXOS + ficheTxt }], 2500);
      const t2 = j2.choices[0].message.content;
      data.lists = JSON.parse(t2.slice(t2.indexOf('{'), t2.lastIndexOf('}') + 1)).lists || [];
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
