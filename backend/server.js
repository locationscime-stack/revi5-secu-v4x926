// server.js — Backend Révi5 : proxy API Mistral (clé serveur), auth JWT, synchro cloud, paiement Stripe.
// Lancer : npm install && cp .env.example .env (éditer) && npm run dev
'use strict';
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const path = require('path');

const { initSchema } = require('./db');
const authRoutes = require('./routes/auth');
const creatifRoutes = require('./routes/creatif');
const syncRoutes = require('./routes/sync');
const paymentRoutes = require('./routes/payment');
const lectureRoutes = require('./routes/lecture');

const app = express();
app.set('trust proxy', 1); // Render (et autres hébergeurs) : proxy HTTPS devant l'app — requis par express-rate-limit pour voir la vraie IP client
const PORT = process.env.PORT || 3000;
const FRONT = process.env.FRONT_ORIGIN || 'http://localhost:8080';

initSchema();

// ===== Sécurité transverse =====
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"], // le front utilise des handlers inline (onclick=...) — aligné sur la CSP meta du front
      styleSrc: ["'self'", "'unsafe-inline'"], // styles inline autorisés (CSS dynamique)
      imgSrc: ["'self'", 'data:', 'blob:'],
      connectSrc: ["'self'"],
      workerSrc: ["'self'", 'blob:'], // Tesseract.js (OCR) utilise des workers blob
      objectSrc: ["'none'"],
      frameAncestors: ["'none'"]
    }
  },
  hsts: { maxAge: 31536000, includeSubDomains: true }
}));
const FRONT_ORIGINS = FRONT.split(',').map(s => { try { return new URL(s.trim()).origin; } catch { return s.trim(); } }); // CORS : origin SANS chemin (le navigateur n'envoie jamais de chemin dans Origin)
app.use(cors({ origin: FRONT_ORIGINS, credentials: true })); // domaines du front (séparés par des virgules)
app.use(cookieParser());

// Rate-limit général
const generalLimit = rateLimit({ windowMs: 15 * 60 * 1000, max: 100, message: { error: 'Trop de requêtes.' } });
app.use('/api/', generalLimit);

// Webhook Stripe a besoin du body RAW → monter AVANT express.json()
app.use('/api/payment/webhook', express.raw({ type: 'application/json' }));
app.use(express.json({ limit: '1mb' })); // le reste en JSON (photos passent en multipart via multer)

// ===== Routes =====
app.use('/api/auth', authRoutes);
app.use('/api/creatif', creatifRoutes);
app.use('/api/sync', syncRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/lecture', lectureRoutes);

app.get('/api/health', (req, res) => res.json({ ok: true }));

// ===== Front servi par le backend : un seul domaine, cookies first-party =====
// (Safari et Chrome bloquent les cookies tiers : deux domaines = session cassée)
const FRONT_DIR = path.join(__dirname, '..');
app.use(express.static(FRONT_DIR));
app.get('/', (req, res) => res.sendFile(path.join(FRONT_DIR, 'index.html')));

app.listen(PORT, () => {
  console.log('Backend Révi5 démarré : http://localhost:' + PORT);
  console.log('CORS autorisé pour : ' + FRONT);
});
