# Révi5 — Révisions 6e, 5e, 4e, 3e et Mode Daron

Application web de révision (front HTML/CSS/JS vanilla + backend Node/Express sécurisé), utilisable sur téléphone.

- **Adresse officielle** : https://locationscime-stack.github.io/revi5-secu-v4x926/
- Adresse alternative : https://revi5-secu-backend.onrender.com/ (front servi par le backend)

## Niveaux

L'application contient cinq programmes, sélectionnables sous le logo (le sélecteur mémorise le choix) :

### Niveau 6e
Français (sujet et verbe, types de phrases), maths (nombres décimaux, fractions), anglais (to be, présent simple), SVT (le vivant, chaînes alimentaires), histoire-géo (Grèce et Rome antiques). Un module par matière (fiche + cours + QCM + champs à trous). Modules complémentaires : français, maths, histoire-géo, anglais, SVT, physique-chimie et EMC, soit 7 matières (fiche + 5 QCM + 5 champs à trous par module).

### Niveau 5e
Maths (triangles, unités, angles ; géométrie : droites, notations, constructions, inégalité triangulaire, calculs d’angles), français (discours direct/indirect, passé simple/imparfait), anglais (Thanksgiving), espagnol (couleurs, présent), SVT (volcans, séismes, tectonique des plaques ; phénomènes géologiques : séisme du Myanmar, échelles Richter et MSK, deux types d’éruptions, répartition mondiale). Modules complémentaires : français, maths, histoire-géo, anglais, SVT, physique-chimie, EMC, espagnol et technologie, soit 9 matières (fiche + 5 QCM + 5 champs à trous par module).

### Niveau 4e
Maths (théorème de Pythagore, puissances, fractions), français (propositions subordonnées, figures de style), anglais (London, comparatifs/superlatifs), espagnol (familia, ciudad), SVT (système digestif), histoire-géo (Révolution française). Modules complémentaires : français, maths, histoire-géo, anglais, SVT, physique-chimie, EMC, espagnol et technologie, soit 9 matières (fiche + 5 QCM + 5 champs à trous par module).

### Niveau 3e
Français (argumentation, connecteurs logiques), maths (Thalès, trigonométrie), anglais (past simple vs present perfect), SVT (génétique, immunité), histoire-géo (les deux guerres mondiales). Un module par matière (fiche + cours + QCM + champs à trous). Modules complémentaires : français, maths, histoire-géo, anglais, SVT, physique-chimie, EMC, espagnol et technologie, soit 9 matières (fiche + 5 QCM + 5 champs à trous par module).

### Mode Daron (masqué)
Maths financières (intérêts simples/composés, règle de 72, emprunts, TAEG, budget, TVA, inflation), histoire de l'économie (révolutions industrielles, crises de 1929 à 2008, histoire de la monnaie, RGPD et données perso), philosophie (Socrate, Platon, Aristote, stoïciens, Kant, Spinoza, Sartre). Le bouton n'apparaît que si le mode est actif.

## Codes

- **R5-6667** : code parental unique (créer/supprimer un profil, valider le temps de jeu).
- **R5-6677** : code unique pour accéder au Mode Daron (5 taps sur le logo) ; il ne sert à rien d'autre.

## Fonctionnalités

- **Profils** : plusieurs profils sur le même appareil, code d'accès par profil, code parental requis pour créer/supprimer un profil (R5-6667).
- **Points** : chaque bonne réponse rapporte 1 Révi point (le bonus du jour en vaut 2), 1 Révi point = 1 minute de jeu gagnée, plafond 120 min. Note globale sur 20 plafonnée. Progression par matière.
- **Exercice du jour** : un QCM par matin (rotation automatique), +2 points bonus une fois par jour, pool distinct par niveau.
- **Fiches-résumés** : chaque module a sa fiche (2-3 phrases) et son cours détaillé repliable.
- **Skin battle pass** : bannière SAISON 1, badges NOUVELLE QUÊTE, cartes 3D, barre de progression type XP, fond d'écran illustré pour les modes 5e/4e.
- **Niveaux d'expérience** (style Pokémon) : 1 Révi point = 1 XP, courbe cubique, 12 niveaux et 10 rangs (Œuf, Jeune, Bronze, Argent, Or, Cristal, Élite, Champion, Maître, Légende), barre d'XP sur l'accueil et écran de level-up animé. Les médailles suivent les mêmes seuils.
- **Calendrier de l'Avent** (décembre) : une fenêtre par jour (bascule 7h, heure de Paris), question du jour thématisée, +2 points bonus, compteur de quêtes réussies.
- **Questions figées** : une seule tentative par question — réussie ou ratée, elle se verrouille (réponse correcte affichée en vert, explication révélée) ; les points ne sont pas récupérables en réessayant. S'applique aux QCM, champs à trous, traductions et à la question du jour.
- **Variantes acceptées** : champs à trous tolérants (« 0.01 » = « 0,01 », « esta » = « está », articles anglais optionnels : « turkey » accepté pour « a turkey »).
- **Auto-refresh** : à chaque ouverture, l'app vérifie en arrière-plan si une nouvelle version est déployée et se recharge automatiquement (un contrôle par session, garde-fou anti-boucle).
- **Confidentialité (RGPD)** : page « Confidentialité » (lien discret en pied de page), données locales en localStorage ; avec un compte, email + données de progression sur le serveur (mot de passe bcrypt, suppression du compte = effacement complet), bouton « Tout effacer », code parental haché (empreinte, jamais en clair).
- **Barre de navigation basse** : Profil — Révi Créatif 📸 — Certificat 🎓 — Accueil ; sélecteur de niveaux (6e/5e/4e/3e) sous le logo.
- **Utiliser mon temps** : depuis le Certificat d'Études, conversion des Révi points en minutes de jeu — première utilisation : 20 min, ensuite par tranches de 10 min ; chaque validation demande le code parent (R5-6667). Les Révi points restent acquis pour le niveau, seules les minutes utilisées disparaissent.
- **Certificat d'Études** : diplôme de l'Académie Révi5 affichant le nom du profil, la date, les Révi points, le rang et niveau atteints, le temps de jeu gagné et le nombre d'Easter Eggs trouvés.
- **Révi Créatif (📸)** : photographie une page de cours, l'API vision Mistral génère une fiche de révision + 5 QCM + 5 champs à trous dans la matière « Mes Révis » ; si l'IA renvoie le cours sans exercices, une seconde passe les génère automatiquement à partir de la fiche. Analyse via le proxy serveur sécurisé (aucune clé API dans le navigateur, comptes requis). **1 à 5 photos par analyse** (pages d'un même cours, compression avant envoi) ; révis cloisonnées par profil ; suppression d'un profil purge ses données (RGPD).
- **Easter Egg** : question bonus maths en plein écran (même style que le passage de niveau), points comptés double (+2 Révi points). Déclenchement aléatoire après 60 questions validées, puis de plus en plus rare (50 % à 60 actions, plancher 2 %). Pool limité à 2 questions, une seule tentative chacune.
- **Easter Egg** (mise à jour) : question bonus maths surprise, une seule tentative par question puis elle disparaît ; bandeau 🐣 masqué une fois toutes les questions jouées. (La série spéciale française 7h00–19h30 a été supprimée en v3.18.) Signalé sur l’accueil par un badge 🐣 au style Saison 2 (dégradé magenta/violet, texte jaune, liseré vert, halo animé) avec un lien d’accès direct (chaque question ne rapporte des points qu’une fois). À partir de 7h00, un badge 🎁 au même style signale la fenêtre du calendrier de l’Avent avec un lien d’accès.
- **Suivi par module** : chaque module affiche une pastille « x/y » sur la page matière — grise (rien fait), violette (entamé), verte « tout est fait ! » (complet).
- **Réponses tolérantes** : la normalisation ignore les différences d'article (le/la/l'/un...), la casse, la ponctuation et les accents ; « clés » = « clefs », « cm » = « centimètres ».
- **Tâches planifiées** : pool quotidien vérifié chaque matin à 7h (Europe/Paris) ; 2-4 exercices ajoutés chaque lundi à 7h.

## Déploiement Render

- **Service** : `revi5-secu-backend` (dashboard.render.com → service → Events pour l'état des déploiements)
- **URL** : https://revi5-secu-backend.onrender.com/ (front + API sur le même domaine, cookies first-party)
- **Version en cours** : commit [`0d1a4ec`](https://github.com/locationscime-stack/revi5-secu-v4x926/commit/0d1a4ec62cf2b430faa968ef3880c8600ab7ccb5) — « Tiroir latéral accordé au bandeau » (16/12/2026, 07:29)
- **Versions des fichiers** : `app.js` v139 · `style.css` v55 · `sound.js` v8 · `data.js` v5 · `data3.js` v6 · `data4.js` v4 · `data6.js` v6 · `cm2.js` v4 · pied de page v139
- **Nouveautés récentes** (déc. 2026) : fonds et bandeau colorés par page · design arrondi (SF Pro Rounded) · offre Famille 59,99 €/an · QR code « Partager Révi » (page Profil) · limites compte gratuit (3 quiz / 1 Mes Révi / 1 éval par jour, Premium sans limite) · classe fixe par compte · onboarding 2 matières max · déconnexion totale (profil + compte parent, session serveur supprimée) · logo « Révi compose… » partout · FAQ (faq.html) · contrôle de déontologie IA (mineurs 15 ans) avec signalement compte + alerte email développeurs
- **Précédents** : `5b3dde5` (fix URL de retour Stripe), `cbd6793` (désactivation CSP front), `5180992` (fix apostrophe prompts)
- **Historique récent** :
  - `5180992` (14/12, 00:24) : fix apostrophe dans les prompts backend (photos multiples) — déploiement `Live` à 00:24 GMT
  - `ad9fc1a` (14/12, 00:23) : déploiement échoué (syntaxe JS cassée, corrigée par `5180992`)
  - `cbd6793` (14/12, 09:50) : désactivation de la CSP front (staging) — les onclick restaient bloqués
- **Auto-Deploy** : activé, chaque push sur `main` déclenche un build (2-4 min). Un déploiement en échec conserve l'ancienne version `Live`.
- **Variables d'environnement** (Render → Environment) : `FRONT_ORIGIN` = liste des deux origines séparées par une virgule (CORS), `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_MONTHLY`, `MISTRAL_API_KEY`, `JWT_SECRET`, `PARENT_CODE`, `FREE_ANALYSES_PER_WEEK`
- **Limites de l'offre gratuite** : mise en sommeil (première requête lente ~30-60 s), base SQLite **éphémère** — chaque déploiement ou redémarrage efface les comptes de staging

## Règles d'affichage (figées — ne pas modifier)

- **Lien « Qui sommes-nous ? »** : visible **uniquement sur la page Profil** (`#/profil`, rendu par `renderProfiles()` dans `js/app.js`). Ne **jamais** le remettre dans le `<footer>` global de `index.html` : l'app est une SPA, le footer statique s'affiche sur **toutes** les pages. `about.html` reste accessible directement par son URL.

## Utilisation

### En ligne
Ouvrir https://locationscime-stack.github.io/revi5-secu-v4x926/ sur un téléphone ou un ordinateur.

### En local (développement)
Le backend Express sert aussi le front :

```bash
cd backend
npm install
cp .env.example .env   # renseigner les clés
npm run dev
```

- front + API : http://localhost:3000
- sinon front seul sur :8080, l'app bascule automatiquement vers l'API sur :3000

## Structure

- `backend/` : API Express (auth JWT, sync, paiements Stripe, proxy IA, OCR) — sert aussi le front en production
- `backend/routes/` : auth, creatif, sync, payment, lecture
- `index.html` : page d'accueil et navigation (sélecteur 5e/4e/Daron)
- `css/style.css` : style mobile-first + skin battle pass + fond d'écran
- `js/data.js` : contenus niveau 5e
- `js/data4.js` : contenus niveau 4e
- `js/data6.js` : contenus niveau 6e
- `js/data3.js` : contenus niveau 3e
- `js/data_cm2.js` : contenus niveau CM2
- `js/data_daron.js` : contenus Mode Daron
- `js/app.js` : logique, profils, points, exercices
- `js/backgrounds.js` : fonds d'écran aléatoires (change à chaque chargement)
- `logo.svg` : logo éclair · `logo-robot.svg` : logo robot (barre supérieure et favicon)

## Historique des versions

### v1.0 — Fondations (5e)
- Application 5e : français (discours direct/indirect, passé simple/imparfait), modules maths/anglais/espagnol/SVT.
- Profils multiples avec code parental, points, note globale, serveur Node sans dépendance, déploiement GitHub Pages.

### v1.1 — Contenu 5e enrichi
- Modules triangles, unités, angles, couleurs, présent, Thanksgiving, volcans.
- Entraîneur de conjugaison libre, système de fiches-résumés.

### v1.2 — Gamification
- Exercice du jour avec bonus +2 (pool de 10 QCM, rotation quotidienne).
- Code parental actualisé (R5-6667).
- Tâches planifiées : vérification quotidienne 7h, enrichissement hebdomadaire (lundi 7h).

### v1.3 — Fiches simplifiées
- Fiches-résumés raccourcies (2-3 phrases par leçon), cours détaillé toujours accessible.

### v1.4 — Codes compatibles
- L'ancien code parental R5-8742 accepté à côté de R5-6667 (code retiré depuis, voir v3.11).

### v1.5 — Identité visuelle
- Illustration robot intégrée comme logo circulaire (barre supérieure + favicon).

### v2.0 — Niveau 4e
- Programme complet 4e : 10 modules toutes matières, y compris histoire-géo (Révolution française). Modules complémentaires : français, maths, histoire-géo, anglais, SVT, physique-chimie, EMC, espagnol et technologie, soit 9 matières (fiche + 5 QCM + 5 champs à trous par module).
- Sélecteur de niveau 5e/4e mémorisé, exercice du jour et bonus distincts par niveau.

### v2.1 — Mode Daron
- Troisième programme : maths financières, histoire de l'économie, philosophie (8 modules).
- Bouton Daron masqué par défaut, visible uniquement quand le mode est actif.

### v3.0 — Skin SAISON 1
- Refonte visuelle inspirée des menus de jeu : bannière SAISON 1, badge NOUVELLE QUÊTE, cartes à relief, boutons 3D, onglets pills, barre de progression XP.
- Fond d'écran illustré pour les modes 5e et 4e (voile clair, cartes translucides), mode Daron inchangé.

### v3.1 — Champs à trous et questions figées
- Réparation des 3 items sans marqueur `{...}` (familia, ciudad, antiquité), champs pleine largeur, variantes de réponse acceptées.
- Verrouillage des questions dès la première réponse (réussite ou erreur), points non récupérables.

### v3.2 — Niveaux d'expérience et RGPD
- Système XP style Pokémon : courbe cubique, 12 niveaux, 10 rangs, barre d'XP, écran de level-up ; médailles alignées sur les seuils XP.
- Module RGPD (Mode Daron) : fiche, 6 QCM, 5 champs à trous.
- Page Confidentialité, réinitialisation des données, PIN haché, auto-refresh sur déploiement, bouton Accueil.

### v3.3 — Easter Egg et barre de navigation basse
- Barre de navigation fixe en bas d'écran : Profil — 5e/4e — Accueil.
- Exercice 3 « Direct ou indirect ? » (variantes de réponse acceptées), clés/clefs équivalents, questions figées sur tous les types d'exercices.
- Easter Egg : question bonus maths doublement payée, aléatoire après 60 actions puis de plus en plus rare.

### v3.4 — Corrections Volcans et suivi par module
- « le foyer » et « cm » acceptés (articles ignorés, variantes d'unité ajoutées).
- Pastille de progression x/y sur chaque module des pages matières.

### v3.5 — Niveaux 6e et 3e, Certificat d'Études
- Deux nouveaux niveaux complets (5 matières chacun), sélecteur remonté sous le logo.
- Certificat d'Études de l'Académie Révi5 : points, rang, temps de jeu, Easter Eggs, nom du profil.
- Barre basse compacte (Profil — Certificat — Accueil), photo du diplôme retirée.

### v3.6 — Révi Créatif et cloisonnement par profil
- Révi Créatif : photo du cours → fiche + exercices générés par l'API vision, matière « Mes Révis » (intègre points, XP, questions figées, suivi).
- « Mes Révis », actions et photos indexées par profil ; suppression d'un profil purge toutes ses données.
- Section « Changer de profil » retirée (bascule non authentifiée, faille entre profils).
- Logo descendu sous la barre de statut, barre de niveaux compacte.

### v3.7 — Révi Créatif : exercices corrigés
- Correction du bug « seul le cours s'affiche » : les exercices générés par l'IA sont convertis au format interne (champs `s`/`q`, réponses en tableau, index numériques, accolades vides `{}` acceptées) à la création ET au chargement — QCM et champs à trous s'affichent, se valident et rapportent des points, y compris pour les modules déjà créés avant le correctif.
- Items invalides filtrés, modèle vision `mistral-medium-latest` vérifié par test réel, clé API validée en direct à l'enregistrement, accès limité aux profils connectés.

### v3.20 — Bouton invité plus visible
- Sur l’écran de création de profil, « Continuer sans profil (mode invité) » devient un bouton au même format que « créer le profil », placé au-dessus de la section Créer un profil (l’ancien lien discret en bas est supprimé).

### v3.19 — Easter Egg : pool réduit à 2 questions
- Le pool de questions bonus maths passe de 10 à 2 ; l’Easter Egg se termine donc après 2 questions jouées par profil.

### v3.18 — Suppression de l’Easter Egg français (7h00–19h30)
- La série spéciale de 5 questions de français et sa plage horaire 7h00–19h30 sont supprimées : l’Easter Egg redevient uniquement la question bonus maths classique (une seule tentative par question, bandeau masqué une fois tout joué).

### v3.17 — Bandeaux et questions jouées disparaissent
- Le bandeau Avent ne s’affiche plus une fois la fenêtre du jour jouée ; le bandeau Easter Egg disparaît une fois toutes les questions jouées.
- Après une réponse (fenêtre Avent ou Easter Egg), la page se rafraîchit automatiquement : bandeaux et questions déjà traitées ne restent pas à l’écran.

### v3.16 — Bandeau 🐣 masqué quand tout est joué
- Le bandeau Easter Egg de l’accueil disparaît dès que toutes les questions (françaises et maths) ont été jouées.
- Hors plage 7h00–19h30 avec des questions françaises restantes, le bandeau reste affiché et le lien rappelle l’horaire.

### v3.15 — Easter Egg : une seule tentative par question
- Chaque question d’Easter Egg (maths et français) ne peut être répondue qu’une seule fois, réussie ou ratée ; elle disparaît ensuite définitivement (suivi par profil).
- Le lien d’accès direct affiche un message quand toutes les questions ont été jouées.

### v3.14 — Bannières accueil au style Saison 2
- Le badge 🐣 Easter Egg et le badge 🎁 Calendrier de l’Avent (visible à partir de 7h00) reprennent la mise en forme de l’annonce Saison 2 : fond dégradé magenta/violet, texte jaune fluo, encadrement vert, halo animé.
- Le lien Avent amène à la fenêtre du jour (message « reviens demain à 7h » si déjà jouée).

### v3.13 — Badge 🐣 sur l’accueil
- L’Easter Egg est signalé sur la page d’accueil par un petit logo 🐣 avec un lien pour y accéder directement (série française dans la plage 7h00–19h30, question bonus sinon).

### v3.12 — Easter Egg spécial français
- Nouvel Easter Egg : 5 questions très difficiles en QCM sur l’imparfait, le passé simple et le discours direct/indirect (concordance des temps, passé antérieur, subjonctif conservé).
- Disponible uniquement de 7h00 à 19h30 ; +2 Révi points par bonne réponse ; chaque question ne rapporte des points qu’une fois.
- Hors plage horaire : Easter Egg maths classique.

### v3.11 — Simplification des codes
- Seuls deux codes restent valables : R5-6667 (code parental : créer un profil, utiliser le temps de jeu) et R5-6677 (Mode Daron). R5-7811 et R5-8742 supprimés.

### v3.8 — Utiliser mon temps et clarification des codes
- Bouton « Utiliser mon temps » sur le Certificat d'Études : première validation de 20 minutes, puis tranches de 10 minutes, code parent demandé à chaque validation (R5-6667).
- Rôle de chaque code clarifié : R5-6667 (code parental unique : profils et temps de jeu), R5-6677 (accès au Mode Daron uniquement, via 5 taps sur le logo).
- Les Révi points restent pour le niveau ; seules les minutes de jeu consommées disparaissent.

### v3.9 — Module 5e « Phénomènes géologiques »
- Nouveau module SVT 5e construit à partir du cours « Des phénomènes géologiques témoins de l’activité de la Terre » : séisme du Myanmar (28 mars 2025), échelles de Richter et MSK (isoséistes), éruptions effusive (Piton de la Fournaise) et explosive (Lewotobi Laki-Laki), répartition mondiale des séismes et des volcans.
- 30 QCM + fiche + cours détaillé.

### v3.10 — Module 5e « Géométrie : droites, angles, triangles »
- Nouveau module maths 5e construit à partir du cours complet de géométrie : notations (droite (AB), segment [AB], demi-droite [Ax)), positions de deux droites (sécantes, perpendiculaires, parallèles), constructions à la règle, l’équerre et le compas, mesure et tracé d’angles au rapporteur, types d’angles, inégalité triangulaire, constructions de triangles, triangles particuliers et calculs d’angles.
- 28 QCM + 18 exercices de calcul avec rédaction (angles manquants, inégalité triangulaire, problèmes de synthèse) + fiche + cours détaillé.

### v4.0 — Migration sécurité + partie payante (saison « migration de sécurité »)

**Architecture** : ajout d'un backend Node/Express (`backend/`) devant l'app statique. Le navigateur ne parle plus jamais directement à l'API Mistral : il appelle le proxy `/api/creatif/analyser` ; la clé API vit uniquement côté serveur (`.env` gitignoré). L'ancienne clé `revi5-api-key` est purgée du `localStorage` des appareils.

**Sécurité (P0 du PLAN-SECURITE-ET-PAYANT.md)** :
- Clé Mistral côté serveur uniquement (backend proxy)
- Sanitisation serveur des réponses IA (liste blanche de balises HTML) + CSP sans `unsafe-inline` (Helmet)
- Mots de passe bcrypt, JWT (access 15 min httpOnly + refresh révocable), code parental vérifié côté serveur (403 si faux)
- Rate-limiting : 5 tentatives login/register par 15 min (429 ensuite), 3 analyses IA gratuites par semaine pour non-premium (429 ensuite), limite générale 100 req/15 min
- Webhook Stripe à signature vérifiée (rejet 400 sans signature)

**Partie payante (Stripe, mode test validé le 13/12/2026)** :
- Abonnement Premium mensuel (4,99 EUR, essai 7 jours), achat de Révi points (ex. 10 EUR → 12 EUR prélevés avec frais → 1000 points)
- Statut premium et portefeuille vérifiés côté serveur ; webhook `checkout.session.completed` crédite le portefeuille (`{"points":1000,"eur":10}` mesuré en local)
- Correctif de bug validé : `allowedPrices` filtré par `.filter(Boolean)` dans `backend/routes/payment.js` (sans `STRIPE_PRICE_YEARLY` défini, un `body.priceId` absent faisait tomber `indexOf(undefined)` sur l'entrée vide et renvoyait un prix `undefined` à Stripe)

**Tests locaux (scripts non commités)** : `test-paiement-local.sh` (paiement bout en bout : compte → abonnement → achat points → paiement réel carte test → webhook signé `[200]` → crédit portefeuille) et `test-securite-local.sh` (10/10 PASS : 401 sans auth, 403 code parental faux, 429 force brute à la 5e requête, 429 à la 4e analyse gratuite, en-têtes Helmet/CSP sans `unsafe-inline`, webhook rejeté sans signature).

**Reste à faire avant mise en ligne** : committer les correctifs `payment.js` (dont URL de succès/annulation à découpler de `FRONT_ORIGIN`, qui est une liste CORS) ; tester la prompt injection IA avec une vraie clé Mistral en environnement réel ; items RGPD (consentement photo, page Confidentialité à jour, droit à l'effacement) ; déploiement front statique + backend hébergé HTTPS.

### v4.1 — Mise en ligne staging (13/12/2026)

**Déploiement** : le backend Express peut aussi servir le front (un seul domaine `https://revi5-secu-backend.onrender.com/`), ce qui supprime le problème des cookies tiers bloqués par Safari/Chrome (session cassée sur deux domaines). GitHub Pages reste une copie statique.

**Correctifs de mise en ligne** :
- CSP `connect-src` autorise le backend ; puis CSP unique (header Helmet uniquement, meta CSP retirée) avec `script-src 'unsafe-inline'` (handlers inline du front) et `worker-src blob:` (OCR)
- CORS : l'origine autorisée est dérivée de `FRONT_ORIGIN` **sans le chemin** (le navigateur n'envoie jamais de chemin dans l'en-tête `Origin`) ; `FRONT_ORIGIN` garde son chemin pour les redirections Stripe
- Session : le front stocke le `refreshToken` et renouvelle le cookie `access` toutes les 10 min (durée 15 min) ; déconnexion = purge du token

**Photos multiples** : Révi Créatif et Lecture adaptée acceptent **1 à 5 photos par analyse** (sélection multiple, compression 1100-1400 px JPEG 0.8 côté navigateur, envoi groupé `photos` en multipart, multi-images Mistral avec consigne d'ordre des pages et d'anti-duplication).

**Lecture adaptée (dyslexie)** : OCR serveur → mode Lecture (syllabes, TTS) ; fiche LLM débloquée après 80 % de lecture.

## v5.x — Session du 16/12/2026 (front v144–v151)

**Lecture adaptée + Révi Calm réactivés** :
- Route `#/lecture` active (profil requis) ; entrée « Lecture adaptée » dans le menu déroulant uniquement (pas sur l'accueil), avec mini-logo SVG dédié (assets/logo-lecture.svg).
- Thème dédié page lecture (bleu #2563eb) : bandeau, bouton menu et panneau accordés via setBg().
- Voix TTS au choix Femme / Homme (localStorage revi5-tts-voice), lecture par phrases (plus fluide), sélecteur 🎙️ dans la barre Mode Lecture.
- Lectures sauvegardées : boutons icônes 📂 ouvrir / 🗑️ supprimer intégrés dans le bloc.

**Révi Boost renommé « Révi Calm »** partout (header, tiroir, messages) : mode noir et blanc sans son, bouton ON/OFF dans le menu déroulant, désactivé à chaque rechargement.

**Règle immuable des couleurs de boutons** (figée en fin de css/style.css) :
- Bouton violet (dégradé Révi) → écriture et icônes blanches.
- Bouton clair .sec (fond blanc) → écriture et icôs noires #1e1e1e.
- Exceptions : Apple (noir/blanc), Google (blanc/noir).

**Pied de page épuré** : la version seule reste en footer global ; la devise « Réviser Malin, réviser partout. » puis les boutons FAQ / Qui sommes-nous ? / Confidentialité (empilés, centrés, texte noir) n'apparaissent que sur la page profil/connexion et l'écran de création de compte. Footers de faq.html et about.html épurés pareil.

**Versions** : app.js?v=151, style.css?v=59, lecture.js?v=12, index.html v151.

## Ajouter un module

Tout le contenu est dans `js/data.js` (5e), `js/data4.js` (4e) et `js/data_daron.js` (Daron) : ajouter une entrée dans `modules`, `fiches`, `lessons` et `generic` (ou `exos`) du niveau concerné.


## Hors ligne (PRÉPARÉ, NON ACTIVÉ) — 16/12/2026

Objectif : utiliser Révi hors ligne et à l'école. Tout le contenu pédagogique (fiches, leçons, exercices) est déjà dans les fichiers `js/data*.js` : l'app est 100 % fonctionnelle sans réseau une fois le shell mis en cache.

**Ce qui est prêt dans le repo :**
- `sw.js` — service worker cache-first sur l'app shell. Le backend `/api` n'est jamais caché. `CACHE` versionné : bump à chaque release (même n° que le footer), l'ancien cache est purgé à l'activation.
- `manifest.json` — PWA standalone (Ajouter à l'écran d'accueil). Icônes provisoires : `assets/logo-calme.jpg` ; prévoir de vraies icônes 192/512.

**Rien n'est branché** : aucune page n'enregistre le service worker, le comportement de l'app est inchangé.

**Pour activer (phase 1) :**
1. Ajouter dans `index.html` : `<link rel="manifest" href="manifest.json">` et l'enregistrement :
   ```
   if ('serviceWorker' in navigator) { navigator.serviceWorker.register('sw.js').catch(function(){}); }
   ```
2. Bump `CACHE` dans `sw.js` + footer vN à chaque release.

**Phase 2 (à faire) : file d'attente de synchronisation.** `revi5SyncPush` échoue silencieusement hors ligne : les points gagnés hors ligne ne remontent pas. Prévu : queue `localStorage` (`revi5-sync-queue`), flush sur event `online` / `navigator.onLine`. Le pull garde déjà le total le plus élevé : pas de conflit.

**Reste impossible hors ligne** : compte, connexion, achat Premium, traçage events (actions ponctuelles, à faire en ligne).
