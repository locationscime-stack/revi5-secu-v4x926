// auth.js — Middleware JWT + helpers (register/login/refresh/logout)
'use strict';
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { db } = require('./db');

const ACCESS_TTL = '15m';
const REFRESH_TTL_MS = 30 * 24 * 3600 * 1000;

function hashPassword(pw) { return bcrypt.hashSync(pw, 12); }
function verifyPassword(pw, hash) { return bcrypt.compareSync(pw, hash); }
function newId() { return crypto.randomBytes(16).toString('hex'); }

function signAccess(userId) {
  return jwt.sign({ sub: userId, type: 'access' }, process.env.JWT_SECRET, { expiresIn: ACCESS_TTL });
}
function signRefresh(userId) {
  const token = crypto.randomBytes(48).toString('hex');
  const expires = new Date(Date.now() + REFRESH_TTL_MS).toISOString();
  db.run('INSERT INTO sessions(token, user_id, expires_at) VALUES (?,?,?)', [token, userId, expires]);
  return token;
}

// Middleware : vérifie le cookie httpOnly `access` ou le header Authorization
function requireAuth(req, res, next) {
  let token = null;
  const h = req.headers.authorization;
  if (h && h.startsWith('Bearer ')) token = h.slice(7);
  if (!token && req.cookies && req.cookies.access) token = req.cookies.access;
  if (!token) return res.status(401).json({ error: 'Non authentifié' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (payload.type !== 'access') throw new Error('bad type');
    // Le compte a pu être supprimé (RGPD) : le token ne suffit plus, l'utilisateur doit exister
    if (!db.get('SELECT id FROM users WHERE id = ?', [payload.sub])) throw new Error('unknown user');
    req.userId = payload.sub;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Session expirée' });
  }
}

// Vérifie qu'un profil appartient bien à l'utilisateur connecté
function requireProfile(req, res, next) {
  const pid = req.params.profileId || req.query.profileId || (req.body && req.body.profileId);
  if (!pid) return res.status(400).json({ error: 'profileId requis' });
  const p = db.get('SELECT id FROM profiles WHERE id = ? AND user_id = ?', [pid, req.userId]);
  if (!p) return res.status(403).json({ error: 'Profil introuvable ou non autorisé' });
  req.profileId = pid;
  next();
}

module.exports = { hashPassword, verifyPassword, newId, signAccess, signRefresh, requireAuth, requireProfile };
