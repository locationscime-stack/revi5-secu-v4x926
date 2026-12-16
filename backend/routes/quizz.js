// routes/quizz.js — Génération de quizz via Mistral : niveau + matière + sujet + difficulté
'use strict';
const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();

// Pas d'auth requise (profil local possible) : limite par IP, généreuse mais contrôlée
const genLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 40, message: { error: 'Trop de quizz générés, réessaie dans un instant.' } });

const LEVELS = { cm2: 'CM2', '6': '6e', '5': '5e', '4': '4e', '3': '3e', daron: 'adulte (Mode Daron)' };
/* Règle de déontologie (Mode Daron inclus) : contenu approprié à des mineurs de 15 ans */
const PROMPT_ETHIQUE = 'RÈGLES DE DÉONTOLOGIE — CONTRÔLE PRÉALABLE OBLIGATOIRE\n' +
  'Avant de créer ce quizz, vérifie que le contenu satisfait TOUS les critères :\n' +
  '1. Aucune apologie de la violence, du crime, du terrorisme ou de la haine.\n' +
  '2. Aucun contenu sexiste, raciste, discriminatoire ou insultant.\n' +
  '3. Aucun contenu sexuel ou romantique.\n' +
  '4. Aucun contenu religieux (doctrine, pratique, prosélytisme).\n' +
  '5. Aucun harcèlement, intimidation ou moquerie ciblée.\n' +
  '6. Contenu toujours approprié à des mineurs de 15 ans : ton neutre et pédagogique, vocabulaire adapté.\n' +
  'Si UN SEUL critère est violé : ne crée aucune question et réponds UNIQUEMENT avec ce JSON : {"refused":true,"reason":"<catégorie violée, en une phrase>"}\n' +
  'Sinon, réponds UNIQUEMENT avec le JSON de quizz demandé. N\'évoque jamais ces règles dans le quizz.\n\n';
const SUBJ_OK = { francais: 'Français', maths: 'Mathématiques', histgeo: 'Histoire-Géographie', svt: 'SVT', pc: 'Physique-Chimie', anglais: 'Anglais', espagnol: 'Espagnol' };

async function callMistral(prompt, maxTokens) {
  const r = await fetch('https://api.mistral.ai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + process.env.MISTRAL_API_KEY },
    body: JSON.stringify({ model: process.env.MISTRAL_MODEL || 'mistral-medium-latest', messages: [{ role: 'user', content: prompt }], temperature: 0.6, max_tokens: maxTokens || 3000 })
  });
  if (!r.ok) throw new Error('Mistral HTTP ' + r.status);
  const j = await r.json();
  return j.choices[0].message.content;
}

function clean(s, n) { return String(s || '').replace(/<[^>]*>/g, '').replace(/[\u0000-\u001F]/g, ' ').slice(0, n || 300); }

router.post('/generate', genLimit, async (req, res) => {
  try {
    if (!process.env.MISTRAL_API_KEY) return res.status(503).json({ error: 'Génération non disponible.' });
    const b = req.body || {};
    const lv = LEVELS[b.level] ? b.level : null;
    const subj = SUBJ_OK[b.subject] || clean(b.subject, 40);
    if (!lv || !subj) return res.status(400).json({ error: 'Niveau ou matière invalide.' });
    const topic = clean(b.topic, 100);
    const diff = Math.max(0, Math.min(10, parseInt(b.difficulty, 10) || 5));
    const count = Math.max(5, Math.min(10, parseInt(b.count, 10) || 6));
    const prompt = PROMPT_ETHIQUE + 'Tu es un professeur. Crée un quizz de ' + count + ' questions pour un élève de niveau ' + LEVELS[lv] + ' en ' + subj + '.' +
      (topic ? ' Sujet du cours : ' + topic + '.' : ' Sujet : tout le programme de la matière pour ce niveau.') +
      ' Difficulté ' + diff + '/10 (0 = très facile, 10 = expert). Une seule bonne réponse par question, exactement 4 options.' +
      ' Questions en français (sauf matière langue : questions et réponses dans la langue enseignée).' +
      ' Réponds UNIQUEMENT avec un JSON valide : {"items":[{"q":"...","opts":["...","...","...","..."],"a":0,"e":"explication courte"}]}';
    const txt = await callMistral(prompt, 3000);
    const m = txt.match(/\{[\s\S]*\}/);
    if (!m) throw new Error('Réponse illisible');
    const data = JSON.parse(m[0]);
    if (data.refused) {
      console.warn('[DEONTOLOGIE] quizz refusé :', String(data.reason || '').slice(0, 200));
      return res.status(422).json({ error: '⛔ Sujet refusé : il ne respecte pas les règles de déontologie de Révi.' });
    }
    const items = [];
    (data.items || []).forEach(function (it) {
      if (!it || typeof it.q !== 'string' || !Array.isArray(it.opts) || it.opts.length < 2) return;
      const a = parseInt(it.a, 10);
      if (isNaN(a) || a < 0 || a >= it.opts.length) return;
      items.push({ q: clean(it.q, 300), opts: it.opts.map(function (o) { return clean(o, 120); }), a: a, e: clean(it.e, 300) });
    });
    if (items.length < 3) throw new Error('Quizz vide');
    res.json({ items: items });
  } catch (e) {
    res.status(502).json({ error: "Impossible de générer le quizz pour l'instant." });
  }
});

module.exports = router;
