// routes/lecture.js — Mode Fiche de la Lecture adaptée (dyslexie)
// LLM via proxy serveur (clé jamais côté client), schéma strict anti-hallucination (PRD FR-11/FR-12).
'use strict';
const express = require('express');
const rateLimit = require('express-rate-limit');
const multer = require('multer');
const { db } = require('../db');
const { requireAuth, requireProfile } = require('../auth');

const router = express.Router();
const upload = multer({ limits: { fileSize: 8 * 1024 * 1024 } }); // 8 Mo max

const ficheLimit = rateLimit({
  windowMs: 7 * 24 * 3600 * 1000,
  max: (req) => isPremium(req) ? 50 : 3,
  message: { error: 'Limite de fiches atteinte cette semaine (Premium : autant que tu veux).' }
});

const ocrLimit = rateLimit({
  windowMs: 7 * 24 * 3600 * 1000,
  max: (req) => isPremium(req) ? 100 : 5,
  message: { error: 'Limite d’analyses photo atteinte cette semaine (Premium : autant que tu veux).' }
});

function isPremium(req) {
  const p = db.get('SELECT status, expires_at FROM payments WHERE user_id = ?', [req.userId]);
  return p && p.status === 'active' && (!p.expires_at || new Date(p.expires_at) > new Date());
}

// Parse JSON tolérant : échappe les caractères de contrôle bruts dans les chaînes (fix « Bad control character »)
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
    body: JSON.stringify({ model: process.env.MISTRAL_MODEL || 'mistral-medium-latest', messages, temperature: 0.2, max_tokens: maxTokens || 2000, response_format: { type: 'json_object' } })
  });
  if (!r.ok) throw new Error('Mistral HTTP ' + r.status);
  return r.json();
}

const PROMPT_OCR = 'Tu es un moteur d’OCR (reconnaissance de texte) pour des cours d’élèves. ' +
  'RÈGLES STRICTES : retranscris UNIQUEMENT le texte visible sur la (les) photo(s) — 1 à 5 pages du même cours, dans l’ordre —, caractère pour caractère, sans dupliquer les passages identiques, sans jamais corriger, ' +
  'compléter ou inventer de contenu. Si un mot ou un passage est illisible, laisse-le tel quel ou marque [illisible]. ' +
  'Ne rajoute aucun commentaire, aucun titre, aucune mise en forme. ' +
  'Réponds UNIQUEMENT avec un JSON valide : ' +
  '{"texte":"...","avertissements":["passage peu lisible ici — vérifie ton cours"]} ';

// POST /api/lecture/ocr — photo (multipart) → texte extrait via Mistral Vision
router.post('/ocr', requireAuth, upload.fields([{ name: 'photos', maxCount: 5 }, { name: 'photo', maxCount: 1 }]), requireProfile, ocrLimit, async (req, res) => {
  try {
    const files = (req.files && req.files.photos && req.files.photos.length ? req.files.photos : (req.files && req.files.photo && req.files.photo.length ? req.files.photo : [])).slice(0, 5);
    if (!files.length) return res.status(400).json({ error: 'Photo manquante' });
    const parts = [{ type: 'text', text: PROMPT_OCR }];
    files.forEach(f => parts.push({ type: 'image_url', image_url: 'data:' + f.mimetype + ';base64,' + f.buffer.toString('base64') }));
    const j = await callMistral([{ role: 'user', content: parts }], 4000);
    const txt = j.choices[0].message.content;
    let data = safeParseJson(txt);
    data = {
      texte: String(data.texte || '').slice(0, 20000),
      avertissements: Array.isArray(data.avertissements) ? data.avertissements.slice(0, 10).map(String) : []
    };
    if (!data.texte.trim()) return res.status(422).json({ error: 'Aucun texte détecté sur la photo.' });
    res.json(data);
  } catch (e) {
    console.error('ocr error:', e.message);
    res.status(502).json({ error: 'Échec de la reconnaissance : ' + e.message });
  }
});

const PROMPT_FICHE = 'Tu es un professeur. À partir UNIQUEMENT du texte source ci-dessous (cours d’un élève), produis une fiche de révision. ' +
  'RÈGLES ANTI-HALLUCINATION : reformule exclusivement ce qui est dans le texte source ; si une information est absente, mets-la dans "avertissements", n’invente RIEN. ' +
  'Réponds UNIQUEMENT avec un JSON valide : ' +
  '{"titre":"...","notions":[{"nom":"...","def":"max 20 mots","ex":"exemple tiré du texte"}],"vocabulaire":["mot difficile = reformulation"],"avertissements":["passage peu lisible / info possiblement manquante — vérifie ton cours"]} ' +
  '3 à 6 notions maximum. Texte source :\n';

// POST /api/lecture/fiche  { profileId, texte }
router.post('/fiche', requireAuth, requireProfile, ficheLimit, async (req, res) => {
  try {
    const { texte } = req.body || {};
    if (!texte || typeof texte !== 'string' || texte.length < 20) return res.status(400).json({ error: 'texte requis (min 20 car.)' });
    if (texte.length > 20000) return res.status(400).json({ error: 'texte trop long (20 000 car. max)' });
    const j = await callMistral([{ role: 'user', content: PROMPT_FICHE + texte.slice(0, 20000) }]);
    const txt = j.choices[0].message.content;
    let data = safeParseJson(txt);
    // nettoyage défensif
    data = {
      titre: String(data.titre || 'Fiche de révision').slice(0, 120),
      notions: Array.isArray(data.notions) ? data.notions.slice(0, 6).map(n => ({ nom: String(n.nom || '').slice(0, 80), def: String(n.def || '').slice(0, 200), ex: String(n.ex || '').slice(0, 200) })) : [],
      vocabulaire: Array.isArray(data.vocabulaire) ? data.vocabulaire.slice(0, 20).map(String) : [],
      avertissements: Array.isArray(data.avertissements) ? data.avertissements.slice(0, 10).map(String) : []
    };
    res.json(data);
  } catch (e) {
    console.error('fiche error:', e.message);
    res.status(502).json({ error: 'Échec de la génération : ' + e.message });
  }
});

module.exports = router;
