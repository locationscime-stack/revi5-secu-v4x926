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

function bumpAccount() {
  const day = new Date().toISOString().slice(0, 10);
  bump('accounts_total'); bump('accounts_day_' + day);
}

function bumpLogin() {
  const day = new Date().toISOString().slice(0, 10);
  bump('logins_total'); bump('logins_day_' + day);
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

module.exports = { bumpAccount, bumpLogin, readStats };
