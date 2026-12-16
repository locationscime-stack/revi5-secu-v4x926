// db.js — Base de données : SQLite en local via node:sqlite (zéro dépendance, Node ≥ 22), PostgreSQL en prod via DATABASE_URL
'use strict';
const path = require('path');

let db;
const isPg = !!process.env.DATABASE_URL;

if (isPg) {
  const { Pool } = require('pg');
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
  db = {
    run: (sql, params) => pool.query(sql.replace(/AUTOINCREMENT/g, 'SERIAL').replace(/INTEGER PRIMARY KEY AUTOINCREMENT/g, 'SERIAL PRIMARY KEY'), params).then(() => {}),
    get: (sql, params) => pool.query(sql, params).then(r => r.rows[0]),
    all: (sql, params) => pool.query(sql, params).then(r => r.rows),
    exec: (sql) => pool.query(sql).then(() => {})
  };
} else {
  const { DatabaseSync } = require('node:sqlite');
  const local = new DatabaseSync(path.join(__dirname, 'revi5.db'));
  local.exec('PRAGMA journal_mode = WAL');
  local.exec('PRAGMA foreign_keys = ON');
  db = {
    run: (sql, params = []) => { local.prepare(sql).run(...params); },
    get: (sql, params = []) => local.prepare(sql).get(...params),
    all: (sql, params = []) => local.prepare(sql).all(...params),
    exec: (sql) => local.exec(sql)
  };
}

function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      code TEXT,
      fav TEXT DEFAULT '[]',
      weak TEXT DEFAULT '[]',
      reward TEXT DEFAULT '',
      lvl TEXT DEFAULT '',
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS progress (
      profile_id TEXT PRIMARY KEY,
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS mesrevis (
      profile_id TEXT NOT NULL,
      mod_id TEXT NOT NULL,
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (profile_id, mod_id)
    );
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      user_id TEXT,
      profile_id TEXT,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS lectures (
      profile_id TEXT NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
      lect_id TEXT NOT NULL,
      title TEXT,
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (profile_id, lect_id)
    );
    CREATE TABLE IF NOT EXISTS payments (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      stripe_customer_id TEXT,
      status TEXT DEFAULT 'inactive',
      expires_at TEXT
    );
    CREATE TABLE IF NOT EXISTS wallets (
      user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      points INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS api_logs (
      id INTEGER PRIMARY KEY ${isPg ? '' : 'AUTOINCREMENT'},
      profile_id TEXT,
      endpoint TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS signalements (
      id INTEGER PRIMARY KEY ${isPg ? '' : 'AUTOINCREMENT'},
      user_id TEXT,
      profile_id TEXT,
      reason TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS metrics (
      name TEXT PRIMARY KEY,
      value INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS purchases (
      id INTEGER PRIMARY KEY ${isPg ? '' : 'AUTOINCREMENT'},
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      kind TEXT NOT NULL,
      amount_cents INTEGER,
      points INTEGER,
      enseigne TEXT,
      created_at TEXT NOT NULL
    );
  `);
  // migration : colonne reward sur les profils existants
  try { db.exec("ALTER TABLE profiles ADD COLUMN reward TEXT DEFAULT ''"); } catch (e) {}
  // migration : colonne lvl (niveau scolaire du profil) sur les profils existants
  try { db.exec("ALTER TABLE profiles ADD COLUMN lvl TEXT DEFAULT ''"); } catch (e) {}
  // migration : colonne plan (offre souscrite : monthly/yearly/family) sur les paiements
  try { db.exec("ALTER TABLE payments ADD COLUMN plan TEXT DEFAULT ''"); } catch (e) {}
}

module.exports = { db, initSchema, isPg };
