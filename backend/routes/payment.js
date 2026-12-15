// routes/payment.js — Stripe Checkout + webhook (Premium)
'use strict';
const express = require('express');
const Stripe = require('stripe');
const { db } = require('../db');
const { requireAuth } = require('../auth');

const router = express.Router();
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// FRONT_ORIGIN peut être une liste d'origines (CORS, séparées par des virgules).
// Pour les redirections Stripe on utilise UNIQUEMENT la première (adresse officielle).
const FRONT = String(process.env.FRONT_ORIGIN || 'http://localhost:8080').split(',')[0].trim();
// L'origine seule (sans chemin) sert au CORS ; les redirections de paiement doivent viser
// l'application : sur GitHub Pages il faut donc rajouter le chemin du site.
const FRONT_APP = FRONT.indexOf('github.io') !== -1 ? FRONT + '/revi5-secu-v4x926' : FRONT;

// Base de redirection : l'origine d'où part réellement le paiement (en-tête Origin),
// si elle figure dans FRONT_ORIGIN ; sinon l'adresse officielle. Ainsi un paiement lancé
// depuis onrender ramène sur onrender (session conservée), un paiement depuis GitHub
// Pages ramène sur le bon chemin du site.
function redirectBase(req) {
  // Retour TOUJOURS sur le domaine du backend (front servi ici, cookies first-party,
  // session et achats visibles immédiatement après paiement).
  var host = '';
  try { host = String(req.get('host') || ''); } catch (e) {}
  if (host) return 'https://' + host;
  return FRONT_APP;
}

// POST /api/payment/checkout  { priceId } → abonnement OU { type:'points', amountEur, enseigne } → achat de points (1 € = 100 pts, commission 20 % intégrée au montant)
router.post('/checkout', requireAuth, async (req, res) => {
  try {
    const body = req.body || {};
    if (body.type === 'points') {
      const eur = Number(body.amountEur);
      if (![5, 8, 10, 20].includes(eur)) return res.status(400).json({ error: 'Montant invalide (5, 8, 10 ou 20 €)' });
      // Garde-fou : tout achat de points exige le code parental (vérifié côté serveur, jamais côté client)
      const norm = String(body.parentCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (norm !== String(process.env.PARENT_CODE || 'R56667').replace(/[^A-Z0-9]/g, '')) {
        return res.status(403).json({ error: 'Code parental requis pour un achat' });
      }
      const total = Math.round(eur * 1.2 * 100); // commission 20 %
      const points = eur * 100;
      const session = await stripe.checkout.sessions.create({
        mode: 'payment',
        line_items: [{ price_data: { currency: 'eur', unit_amount: total, product_data: { name: 'Révi — ' + points + ' Révi points (' + (body.enseigne || 'crédit gaming') + ')' } }, quantity: 1 }],
        success_url: redirectBase(req) + '/?payment=success',
        cancel_url: redirectBase(req) + '/?payment=cancel',
        client_reference_id: req.userId,
        metadata: { kind: 'points', points: String(points), enseigne: String(body.enseigne || ''), niveau: String(body.niveau || '') }
      });
      return res.json({ url: session.url, total, points });
    }
    // Offre demandée : monthly (défaut) | yearly | family — seuls les prix définis côté serveur sont acceptés
    var plan = ['monthly', 'yearly', 'family'].indexOf(String(body.plan || 'monthly')) !== -1 ? String(body.plan || 'monthly') : 'monthly';
    var priceId = plan === 'family' ? process.env.STRIPE_PRICE_FAMILY : (plan === 'yearly' ? process.env.STRIPE_PRICE_YEARLY : process.env.STRIPE_PRICE_MONTHLY);
    if (!priceId) {
      return res.status(400).json({ error: 'Offre « ' + plan + ' » pas encore activée (prix Stripe manquant). Réessaie plus tard ou choisis une autre offre.' });
    }
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      line_items: [{ price: priceId, quantity: 1 }], // Famille : prix unique 59,99 €/an, la limite de profils (3) est gérée côté serveur
      success_url: redirectBase(req) + '/?payment=success',
      cancel_url: redirectBase(req) + '/?payment=cancel',
      client_reference_id: req.userId,
      metadata: { plan: plan }
    });
    res.json({ url: session.url });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET /api/payment/wallet → solde de Révi points
router.get('/wallet', requireAuth, (req, res) => {
  const w = db.get('SELECT points, updated_at FROM wallets WHERE user_id = ?', [req.userId]);
  res.json({ points: w ? w.points : 0, eur: w ? w.points / 100 : 0 }); // 1 € = 100 Révi points
});

// GET /api/payment/status → { premium, trial, trial_days, plan, expires_at }
router.get('/status', requireAuth, (req, res) => {
  const p = db.get('SELECT status, plan, expires_at FROM payments WHERE user_id = ?', [req.userId]);
  const now = new Date();
  const trial = !!(p && p.status === 'trial' && p.expires_at && new Date(p.expires_at) > now);
  const active = !!(p && p.status === 'active' && (!p.expires_at || new Date(p.expires_at) > now));
  const trialDays = trial ? Math.max(1, Math.ceil((new Date(p.expires_at) - now) / 86400000)) : 0;
  res.json({ premium: trial || active, trial: trial, trial_days: trialDays, plan: (p && p.plan) || null, expires_at: p && p.expires_at });
});

// POST /api/payment/webhook — raw body requis (voir server.js)
router.post('/webhook', async (req, res) => {
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET);
  } catch (e) {
    return res.status(400).send('Signature invalide');
  }
  const userId = event.data.object.client_reference_id || (event.data.object.customer && await findUserByCustomer(event.data.object.customer));
  if (!userId) return res.json({ received: true });
  // Achat de Révi points (paiement one-shot) → crédite le portefeuille
  if (event.type === 'checkout.session.completed' && event.data.object.mode === 'payment' && event.data.object.metadata && event.data.object.metadata.kind === 'points') {
    const pts = parseInt(event.data.object.metadata.points || '0', 10);
    const now = new Date().toISOString();
    db.run('INSERT INTO wallets(user_id, points, updated_at) VALUES (?,?,?) ON CONFLICT(user_id) DO UPDATE SET points=points+excluded.points, updated_at=excluded.updated_at', [userId, pts, now]);
    db.run('INSERT INTO purchases(user_id, kind, amount_cents, points, enseigne, created_at) VALUES (?,?,?,?,?,?)',
      [userId, 'points', event.data.object.amount_total, pts, event.data.object.metadata.enseigne || '', now]);
    return res.json({ received: true });
  }
  if (event.type === 'checkout.session.completed' || event.type === 'customer.subscription.updated') {
    const sub = event.data.object.subscription ? await stripe.subscriptions.retrieve(event.data.object.subscription) : null;
    var evPlan = (event.data.object.metadata && event.data.object.metadata.plan) || '';
    db.run('INSERT INTO payments(user_id, stripe_customer_id, status, plan, expires_at) VALUES (?,?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET status=excluded.status, plan=CASE WHEN excluded.plan != \'\' THEN excluded.plan ELSE payments.plan END, expires_at=excluded.expires_at',
      [userId, event.data.object.customer, sub && sub.status === 'active' || sub && sub.status === 'trialing' ? 'active' : 'inactive',
       evPlan,
       sub ? new Date(sub.current_period_end * 1000).toISOString() : null]);
    if (event.type === 'checkout.session.completed') {
      db.run('INSERT INTO purchases(user_id, kind, amount_cents, created_at) VALUES (?,?,?,?)',
        [userId, 'subscription', event.data.object.amount_total || null, new Date().toISOString()]);
    }
  }
  if (event.type === 'customer.subscription.deleted') {
    db.run('UPDATE payments SET status = ? WHERE user_id = ?', ['inactive', userId]);
  }
  res.json({ received: true });
});

// GET /api/payment/history → historique des achats du compte connecté (parent)
router.get('/history', requireAuth, (req, res) => {
  const rows = db.all('SELECT kind, amount_cents, points, enseigne, created_at FROM purchases WHERE user_id = ? ORDER BY created_at DESC LIMIT 50', [req.userId]);
  res.json({ purchases: rows });
});

async function findUserByCustomer(customerId) {
  const p = db.get('SELECT user_id FROM payments WHERE stripe_customer_id = ?', [customerId]);
  return p && p.user_id;
}

module.exports = router;
