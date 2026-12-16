// metrics.js — Compteurs internes et anonymes (remplace le compteur externe Abacus) :
// nombre de comptes clients créés et de connexions, au total et par jour.
// Aucune donnée personnelle : uniquement des compteurs agrégés.
'use strict';
const { db } = require('./db');

function bump(name, by) {
  db.run(
    'INSERT INTO metrics(name, value, updated_at) VALUES (?,?,?) ON CONFLICT(name) DO UPDATE SET value = value + excluded.value, updated_at = excluded.updated_at',
    [name, by || 1, new Date().toISOString()]
  );
}

function logEvent(type, userId, profileId) {
  db.run('INSERT INTO events(id, type, user_id, profile_id, created_at) VALUES (?,?,?,?,?)',
    ['E' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), String(type).slice(0, 40), userId || null, profileId || null, new Date().toISOString()]);
}
function bumpAccount(userId) {
  const day = new Date().toISOString().slice(0, 10);
  bump('accounts_total'); bump('accounts_day_' + day);
  logEvent('account_created', userId || null, null);
}

function bumpLogin(userId) {
  const day = new Date().toISOString().slice(0, 10);
  bump('logins_total'); bump('logins_day_' + day);
  logEvent('login', userId || null, null);
}

// Lecture des compteurs (totaux + jour courant)
function readStats() {
  const today = new Date().toISOString().slice(0, 10);
  const rows = db.all('SELECT name, value FROM metrics');
  const out = { accounts_total: 0, logins_total: 0, accounts_today: 0, logins_today: 0 };
  for (const r of rows) {
    if (r.name === 'accounts_total') out.accounts_total = r.value;
    else if (r.name === 'logins_total') out.logins_total = r.value;
    else if (r.name === 'accounts_day_' + today) out.accounts_today = r.value;
    else if (r.name === 'logins_day_' + today) out.logins_today = r.value;
  }
  return out;
}

function readEvents(limit) {
  return db.all('SELECT type, user_id, profile_id, created_at FROM events ORDER BY created_at DESC LIMIT ?', [Math.min(1000, parseInt(limit, 10) || 500)]);
}
module.exports = { bumpAccount, bumpLogin, readStats, logEvent, readEvents };
