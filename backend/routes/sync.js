// routes/sync.js — Synchro cloud de la progression et des Révi Créatifs (JWT + profil vérifié)
'use strict';
const express = require('express');
const { db } = require('../db');
const { requireAuth, requireProfile } = require('../auth');

const router = express.Router();

// POST /api/sync  { profileId, data } — data = JSON chiffré côté client (AES-GCM)
router.post('/', requireAuth, requireProfile, (req, res) => {
  const { data } = req.body || {};
  if (!data || typeof data !== 'string') return res.status(400).json({ error: 'data requis (chaîne chiffrée)' });
  const now = new Date().toISOString();
  db.run('INSERT INTO progress(profile_id, data, updated_at) VALUES (?,?,?) ON CONFLICT(profile_id) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at',
    [req.profileId, data, now]);
  res.json({ ok: true, updated_at: now });
});

// GET /api/sync?profileId=...
router.get('/', requireAuth, requireProfile, (req, res) => {
  const row = db.get('SELECT data, updated_at FROM progress WHERE profile_id = ?', [req.profileId]);
  res.json(row || { data: null, updated_at: null });
});

// POST /api/sync/mesrevis  { profileId, modId, data }
router.post('/mesrevis', requireAuth, requireProfile, (req, res) => {
  const { modId, data } = req.body || {};
  if (!modId || !data) return res.status(400).json({ error: 'modId et data requis' });
  db.run('INSERT INTO mesrevis(profile_id, mod_id, data, updated_at) VALUES (?,?,?,?) ON CONFLICT(profile_id,mod_id) DO UPDATE SET data=excluded.data, updated_at=excluded.updated_at',
    [req.profileId, modId, JSON.stringify(data), new Date().toISOString()]);
  res.json({ ok: true });
});

// GET /api/sync/mesrevis?profileId=... → liste des modules
router.get('/mesrevis', requireAuth, requireProfile, (req, res) => {
  const rows = db.all('SELECT mod_id, data, updated_at FROM mesrevis WHERE profile_id = ?', [req.profileId]);
  res.json(rows.map(r => ({ modId: r.mod_id, data: JSON.parse(r.data), updated_at: r.updated_at })));
});

// DELETE /api/sync/mesrevis  { profileId, modId }
router.delete('/mesrevis', requireAuth, requireProfile, (req, res) => {
  const { modId } = req.body || {};
  db.run('DELETE FROM mesrevis WHERE profile_id = ? AND mod_id = ?', [req.profileId, modId]);
  res.json({ ok: true });
});

// POST /api/sync/lectures  { profileId, lectId, title, data } — sauvegarde une lecture adaptée
router.post('/lectures', requireAuth, requireProfile, (req, res) => {
  const { lectId, title, data } = req.body || {};
  if (!lectId || !data) return res.status(400).json({ error: 'lectId et data requis' });
  const now = new Date().toISOString();
  db.run('INSERT INTO lectures(profile_id, lect_id, title, data, updated_at) VALUES (?,?,?,?,?) ON CONFLICT(profile_id,lect_id) DO UPDATE SET title=excluded.title, data=excluded.data, updated_at=excluded.updated_at',
    [req.profileId, String(lectId).slice(0, 40), String(title || '').slice(0, 80), JSON.stringify(data), now]);
  res.json({ ok: true, updated_at: now });
});

// GET /api/sync/lectures?profileId=... → liste des lectures du compte
router.get('/lectures', requireAuth, requireProfile, (req, res) => {
  const rows = db.all('SELECT lect_id, title, data, updated_at FROM lectures WHERE profile_id = ? ORDER BY updated_at DESC', [req.profileId]);
  res.json(rows.map(r => ({ lectId: r.lect_id, title: r.title, data: JSON.parse(r.data), updated_at: r.updated_at })));
});

// DELETE /api/sync/lectures  { profileId, lectId }
router.delete('/lectures', requireAuth, requireProfile, (req, res) => {
  const { lectId } = req.body || {};
  if (!lectId) return res.status(400).json({ error: 'lectId requis' });
  db.run('DELETE FROM lectures WHERE profile_id = ? AND lect_id = ?', [req.profileId, String(lectId)]);
  res.json({ ok: true });
});

module.exports = router;
