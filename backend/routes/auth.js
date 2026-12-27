// routes/auth.js — Inscription / Connexion / Refresh / Logout / Création de profil
'use strict';
const express = require('express');
const rateLimit = require('express-rate-limit');
const { db } = require('../db');
const { hashPassword, verifyPassword, newId, signAccess, signRefresh, requireAuth, requireProfile } = require('../auth');
const { bumpAccount, bumpLogin, readStats, logEvent, readEvents } = require('../metrics');

const router = express.Router();

const loginLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { error: 'Trop de tentatives, réessaie dans 15 min.' }
});

// ---- Bêta : suivi des codes testeurs (une ligne par inscription : code, email, profil, date) ----
db.run('CREATE TABLE IF NOT EXISTS beta_pins (pin TEXT, email TEXT, profile TEXT, used_at TEXT)');
// GET /api/auth/pins — rapport d'utilisation des codes (compteur par code + détail)
router.get('/pins', requireAuth, (req, res) => {
  try {
    const rows = db.all('SELECT pin, email, profile, used_at FROM beta_pins ORDER BY used_at DESC');
    const byPin = {};
    rows.forEach(function(r){ byPin[r.pin] = (byPin[r.pin] || 0) + 1; });
    res.json({ total: rows.length, by_pin: byPin, details: rows });
  } catch (e) { res.status(500).json({ error: 'Erreur rapport codes' }); }
});
// POST /api/auth/register — code parental requis pour le premier compte famille
router.post('/register', loginLimit, (req, res) => {
  const { email, password, parentCode, profileName } = req.body || {};
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ error: 'Email invalide' });
  if (!password || password.length < 8) return res.status(400).json({ error: 'Mot de passe : 8 caractères min.' });
  const norm = String(parentCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const mainPin = String(process.env.PARENT_CODE || 'R56667').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const testerPins = String(process.env.TESTER_PINS || '').split(',').map(function(s){ return s.toUpperCase().replace(/[^A-Z0-9]/g, ''); }).filter(Boolean);
  if (norm !== mainPin && testerPins.indexOf(norm) === -1) {
    return res.status(403).json({ error: 'Code parental incorrect' });
  }
  if (db.get('SELECT id FROM users WHERE email = ?', [email.toLowerCase()])) {
    return res.status(409).json({ error: 'Email déjà utilisé' });
  }
  try {
    db.run('INSERT INTO beta_pins (pin, email, profile, used_at) VALUES (?, ?, ?, ?)', [norm, String(email).toLowerCase(), String(profileName || ''), new Date().toISOString()]);
  } catch (e) {}
  const userId = newId();
  db.run('INSERT INTO users(id, email, password_hash, created_at) VALUES (?,?,?,?)',
    [userId, email.toLowerCase(), hashPassword(password), new Date().toISOString()]);
  // Profil par défaut
  const pid = newId();
  var code = 'R5-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  db.run('INSERT INTO profiles(id, user_id, name, code, created_at) VALUES (?,?,?,?,?)',
    [pid, userId, profileName || 'Élève', code, new Date().toISOString()]);
  // Essai Premium 7 jours offert à l'inscription, SANS carte bancaire : statut 'trial',
  // l'accès Premium se coupe seul à l'échéance (aucune action d'annulation requise).
  var trialEnd = new Date(Date.now() + 7 * 86400000).toISOString();
  db.run('INSERT INTO payments(user_id, status, plan, expires_at) VALUES(?,?,?,?)', [userId, 'trial', '', trialEnd]);
  bumpAccount(userId);
  const access = signAccess(userId);
  const refresh = signRefresh(userId);
  res.cookie('access', access, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict', maxAge: 15 * 60 * 1000 });
  res.status(201).json({ refreshToken: refresh, profileId: pid, profileCode: code });
});

// POST /api/auth/login
router.post('/login', loginLimit, (req, res) => {
  const { email, password } = req.body || {};
  const u = db.get('SELECT * FROM users WHERE email = ?', [(email || '').toLowerCase()]);
  if (!u || !verifyPassword(password || '', u.password_hash)) {
    return res.status(401).json({ error: 'Identifiants incorrects' });
  }
  bumpLogin(u.id);
  const access = signAccess(u.id);
  const refresh = signRefresh(u.id);
  res.cookie('access', access, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict', maxAge: 15 * 60 * 1000 });
  const profiles = db.all('SELECT id, name, code, reward, lvl FROM profiles WHERE user_id = ?', [u.id]);
  res.json({ refreshToken: refresh, profiles });
});

// POST /api/auth/refresh
router.post('/refresh', (req, res) => {
  const { refreshToken } = req.body || {};
  const s = db.get('SELECT * FROM sessions WHERE token = ?', [refreshToken]);
  if (!s || new Date(s.expires_at) < new Date()) return res.status(401).json({ error: 'Refresh invalide' });
  const access = signAccess(s.user_id);
  res.cookie('access', access, { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict', maxAge: 15 * 60 * 1000 });
  res.json({ ok: true });
});

// POST /api/auth/profile — crée un profil supplémentaire sur le compte connecté
router.post('/profile', requireAuth, (req, res) => {
  const { name } = req.body || {};
  if (!name || typeof name !== 'string' || name.length > 40) {
    return res.status(400).json({ error: 'Nom de profil invalide' });
  }
  // Limite de profils : 2 en gratuit/mensuel/annuel, 3 avec l'offre Famille (contrôle serveur)
  const cnt = (db.get('SELECT COUNT(*) AS n FROM profiles WHERE user_id = ?', [req.userId]) || {}).n || 0;
  const pay = db.get('SELECT status, plan, expires_at FROM payments WHERE user_id = ?', [req.userId]);
  const familyActive = !!(pay && pay.status === 'active' && pay.plan === 'family' && (!pay.expires_at || new Date(pay.expires_at) > new Date()));
  if (cnt >= (familyActive ? 3 : 2)) {
    return res.status(403).json({ error: 'Limite de profils atteinte (2, ou 3 avec l\'offre Famille à 59,99 €/an).' });
  }
  const pid = newId();
  db.run('INSERT INTO profiles(id, user_id, name, code, created_at) VALUES (?,?,?,?,?)',
    [pid, req.userId, name.slice(0, 40), 'R5-' + Math.random().toString(36).slice(2, 6).toUpperCase(), new Date().toISOString()]);
  res.status(201).json({ profileId: pid });
});

// PUT /api/auth/profile/reward — enregistre la monnaie de récompense choisie par le parent pour ce profil
router.put('/profile/reward', requireAuth, requireProfile, (req, res) => {
  const enseigne = String((req.body && req.body.enseigne) || '').slice(0, 40);
  db.run('UPDATE profiles SET reward = ? WHERE id = ?', [enseigne, req.profileId]);
  res.json({ ok: true, reward: enseigne });
});

// GET /api/auth/profiles — profils du compte (avec monnaie de récompense)
router.get('/profiles', requireAuth, (req, res) => {
  const profiles = db.all('SELECT id, name, code, reward, lvl FROM profiles WHERE user_id = ?', [req.userId]);
  res.json({ profiles });
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  const { refreshToken } = req.body || {};
  if (refreshToken) db.run('DELETE FROM sessions WHERE token = ?', [refreshToken]);
  res.clearCookie('access');
  res.json({ ok: true });
});

// GET /api/auth/stats — compteurs agrégés anonymes (comptes créés, connexions), remplace Abacus
router.get('/stats', (req, res) => {
  res.json(readStats());
});

// POST /api/auth/stats/event — usage d'un outil (quizz, eval, mesrevis, creatif, lecture...) : type + profil, aucun contenu
router.post('/stats/event', requireAuth, (req, res) => {
  const { type, profileId } = req.body || {};
  if (!type) return res.status(400).json({ error: 'type requis' });
  logEvent('tool_' + String(type), req.userId, profileId || null);
  res.json({ ok: true });
});

// GET /api/auth/stats/events — journal daté : créations de compte, connexions, outils (500 derniers)
router.get('/stats/events', requireAuth, (req, res) => {
  res.json(readEvents(req.query.limit));
});

// POST /api/auth/password — change le mot de passe (ancien mot de passe requis)
router.post('/password', requireAuth, (req, res) => {
  const { oldPassword, newPassword } = req.body || {};
  const u = db.get('SELECT * FROM users WHERE id = ?', [req.userId]);
  if (!u || !verifyPassword(String(oldPassword || ''), u.password_hash)) {
    return res.status(401).json({ error: 'Ancien mot de passe incorrect' });
  }
  if (!newPassword || newPassword.length < 8) return res.status(400).json({ error: 'Nouveau mot de passe : 8 caractères min.' });
  db.run('UPDATE users SET password_hash = ? WHERE id = ?', [hashPassword(newPassword), req.userId]);
  db.run('DELETE FROM sessions WHERE user_id = ?', [req.userId]); // révoque toutes les sessions
  res.json({ ok: true });
});

// DELETE /api/auth/account — droit à l'effacement (RGPD) : purge complète du compte et de ses données
router.delete('/account', requireAuth, (req, res) => {
  const uid = req.userId;
  db.run('DELETE FROM sessions WHERE user_id = ?', [uid]);
  db.run('DELETE FROM progress WHERE profile_id IN (SELECT id FROM profiles WHERE user_id = ?)', [uid]);
  db.run('DELETE FROM mesrevis WHERE profile_id IN (SELECT id FROM profiles WHERE user_id = ?)', [uid]);
  db.run('DELETE FROM profiles WHERE user_id = ?', [uid]);
  db.run('DELETE FROM wallets WHERE user_id = ?', [uid]);
  db.run('DELETE FROM payments WHERE user_id = ?', [uid]);
  db.run('DELETE FROM purchases WHERE user_id = ?', [uid]);
  db.run('DELETE FROM users WHERE id = ?', [uid]);
  res.clearCookie('access');
  res.json({ ok: true });
});

module.exports = router;
