# 🔐 PLAN — SÉCURITÉ DU SITE + PARTIE PAYANTE

Deux seuls objectifs pour ce projet :
1. **Renforcer la sécurité** du site (audit des failles actuelles + correctifs)
2. **Créer la partie payante** (abonnement Premium)

Hors scope : tout changement de design ou de « saison » — il existe un projet dédié ailleurs.

---

## 1. Renforcement de la sécurité (site actuel, 100 % statique)

Filles identifiées (voir analyse sécurité) et correctifs prioritaires :

| Priorité | Faille | Correctif | Effort |
|---|---|---|---|
| **P0** | Clé API Mistral en clair dans `localStorage` (`revi5-api-key`) → volable par XSS/inspection | Backend proxy : la clé reste côté serveur (variable d'env, jamais côté client) ; le front appelle uniquement `/api/creatif/analyser` | Moyen |
| **P0** | XSS via HTML généré par l'IA inséré en `innerHTML` (filtre maison incomplet) | Sanitisation stricte côté serveur (liste blanche de balises, zéro attribut) + CSP sans `unsafe-inline` | Moyen |
| **P0** | Hash du code parental faible (djb2 non salé) | Hash renforcé (PBKDF2 côté client en attendant, bcrypt/argon2 côté serveur avec le backend) + rate-limiting | Moyen |
| **P1** | Fuite de visites vers compteur externe Abacus (`js/visits.js`) | Supprimer l'appel ou consentement explicite (RGPD) | Faible |
| **P1** | Photo du cours envoyée à l'API Mistral sans consentement explicite | Case de consentement RGPD avant envoi | Faible |
| **P2** | CSP permissive (`'unsafe-inline'` sur les scripts) | Nonces/hashes pour les scripts inline autorisés | Moyen |
| **P2** | Données sensibles en localStorage en clair | Chiffrement AES-GCM des données sensibles | Moyen |
| **P3** | Saisie du code parental via `prompt()` natif | Formulaire dédié avec masquage + rate-limit | Faible |

### Architecture cible (minimale)
```
Navigateur ── photo + JWT ──▶ Backend (Node/Express) ──▶ Mistral API (clé serveur)
              ◀─ JSON sanitisé ◀─┘
```
- Backend : Express + Helmet + CORS strict + rate-limiting + JWT (access 15 min httpOnly, refresh révocable)
- Base : SQLite en local, PostgreSQL en prod ; mots de passe bcrypt 12 rounds
- Secrets : uniquement en variables d'environnement (`.env` gitignoré)

## 2. Partie payante (Premium)

| Fonctionnalité | Gratuit | Premium |
|---|---|---|
| Niveaux et révision | ✅ | ✅ |
| Révi Créatif (IA) | 3 analyses/semaine | ✅ illimité |
| Sauvegarde cloud (si backend) | ❌ | ✅ |
| Contenus exclusifs | ❌ | ✅ |

- Paiement : **Stripe Checkout** (abonnement mensuel, essai gratuit 7 jours), webhook à signature vérifiée, portail client pour annuler
- Statut Premium vérifié **côté serveur** à chaque appel sensible (jamais de confiance au client)

## 3. Ordre de réalisation

1. Backend (auth + proxy API + paiement) en local, testé
2. Correctifs sécurité P0 sur le front (plus de clé en localStorage, plus d'appel direct Mistral)
3. Intégration Stripe en mode test
4. Tests de la checklist sécurité (XSS, force brute, rate-limit, 401/403)
5. Déploiement : front statique + backend hébergé (HTTPS)

## 4. Checklist avant mise en ligne

- [ ] Aucune clé API côté client (vérifié via inspection réseau)
- [ ] Prompt injection IA → rien ne s'exécute
- [ ] 6e tentative de login → bloquée ; 4e analyse gratuite de la semaine → 429
- [ ] CSP sans `unsafe-inline`, Helmet, CORS strict, HTTPS
- [ ] Webhook Stripe signé ; mots de passe bcrypt ; logs d'audit
- [ ] RGPD : consentement photo, page Confidentialité à jour, droit à l'effacement
