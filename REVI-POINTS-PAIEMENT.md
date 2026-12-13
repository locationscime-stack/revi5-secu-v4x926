# 💳 PAIEMENT — Menu Connexion & achat de Révi points convertibles

## 1. Deux offres sur la page Connexion (section ⭐ Révi Premium)

| Offre | Détail |
|---|---|
| **Abonnement Premium** | 4,99 €/mois (déjà en place, essai 7 j) : cloud, multi-appareils, IA illimitée |
| **Achat de Révi points** | Packs de points convertibles en crédit gaming (voir §2) |

## 2. Conversion Révi points → crédit gaming (catalogue indicatif)

**Taux de base : 1 € = 100 Révi points.** Commission Révi : **20 %**, toujours affichée avant paiement.

| Enseigne | Crédit mini boutique | Montant choisi | **Prélevé (×1,20)** | Révi points crédités | Conversion |
|---|---|---|---|---|---|
| PlayStation (PS Store) | 10 € | 10 € | **12,00 €** | 1 000 pts | 10 € crédit PS |
| Nintendo eShop | 10 € | 10 € | **12,00 €** | 1 000 pts | 10 € crédit Nintendo |
| Xbox / Microsoft | 5 € | 5 € | **6,00 €** | 500 pts | 5 € crédit Xbox |
| V-Bucks (Fortnite) | ~8 € (1 000 V-Bucks) | 8 € | **9,60 €** | 800 pts | ~1 000 V-Bucks |
| Steam | 5 € | 5 € | **6,00 €** | 500 pts | 5 € portefeuille Steam |

**Règle d'affichage obligatoire** (exemple PlayStation, exigé par l'utilisateur) :
> « Crédit PlayStation de 10 € → **12,00 € prélevés** (10 € + 2,00 € de commission Révi à 20 %) → **1 000 Révi points** crédités sur le profil. »

## 3. Mécanique

1. Parent connecté choisit l'enseigne + montant (boutons 5/8/10/20 € grisés si < mini boutique)
2. Récap clair : montant, commission 20 %, total prélevé, points crédités, conversion indicative
3. Paiement **Stripe Checkout** (même flux que l'abonnement, mode `payment` pas `subscription`)
4. Webhook `payment_intent.succeeded` / `checkout.session.completed` crédite les points (`table wallets` ou champ `points` du profil)
5. Les points convertis sont **indicatifs** : Révi vend des points, la conversion en V-Bucks/ crédit est affichée à titre indicatif (taux du jour, non garanti)

## 4. Garde-fous

- **Code parental obligatoire** (R5-6667) pour tout achat de points
- Commissions et total **toujours affichés avant** le paiement (pas de surprise)
- Mineurs : consentement parental, hébergement UE, RGPD (rétention minimale)
- Historique des achats dans le compte (parent), droit à l'effacement
- Pas de remboursement automatique des points consommés (CGU à rédiger)

## 5. Implémentation (backend existant)

- `POST /api/payment/checkout` : ajouter `mode: 'payment'` + `amount` quand `type=points` (réutilise le même endpoint avec un champ)
- Webhook : créditer `points` du profil sur `checkout.session.completed` (métadonnées : userId, points, enseigne)
- Front : section « Acheter des Révi points » sous Premium dans `renderProfiles()` avec le tableau de conversion et le récap commission
