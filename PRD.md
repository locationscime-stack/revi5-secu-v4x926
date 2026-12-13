# Révi5 — Product Requirement Document (PRD)

## 1. Vision

Révi5 est une application de révisions pour enfant (CM2 à 3e), jouable sur téléphone, qui transforme le travail scolaire en temps de jeu : chaque bonne réponse rapporte des Révi points, et 1 Révi point = 1 minute de jeu. L'objectif est de motiver la révision régulière par la gamification, avec un compte parent optionnel pour la sauvegarde cloud et les achats.

- **Adresse principale** : https://revi5-secu-backend.onrender.com/ (front servi par le backend)
- Copie statique : https://locationscime-stack.github.io/revi5-secu-v4x926/
- Dépôt : `locationscime-stack/revi5-secu-v4x926` (branche main) ; les modifications passent directement par GitHub (jamais par le dossier local)

## 2. Utilisateurs

- **Enfant (persona principal)** : élève de CM2 à la 3e. Révise par courtes sessions, veut gagner du temps de jeu, aime les niveaux, badges et surprises.
- **Parent (persona secondaire)** : détient le compte parent (email + mot de passe). Contrôle la création/suppression des profils, le temps de jeu validé, l'accès au Mode Daron et les achats (abonnement Premium, points). Vérifie la progression via le Certificat d'Études.

## 3. Parcours utilisateur

1. Premier lancement : création d'un profil local (nom + code d'accès), validation par code parental ; le mode invité reste possible sans compte.
2. Compte parent (optionnel, requis pour IA, sync et achats) : email + mot de passe + code parental, vérifié côté serveur (403 si faux).
3. Accueil : progression, XP, badges, exercice du jour (+2), badge 🐣 Easter Egg.
4. Révision : choix de la matière puis du module — fiche, cours repliable, QCM, champs à trous, traductions. Questions figées après la première tentative.
5. Révi Créatif / Lecture adaptée : 1 à 5 photos d'un cours → fiche + exercices ou transcription adaptée dyslexie.
6. Certificat d'Études : points, rang, Easter Eggs trouvés, bouton « Utiliser mon temps » (20 min puis tranches de 10 min, code parent requis).

## 4. Exigences fonctionnelles

- **Niveaux** : CM2, 6e, 5e, 4e, 3e + Mode Daron (masqué, accès par code).
- **Profils multiples** cloisonnés ; suppression purgeant toutes les données du profil (local + serveur si compte).
- **Comptes parent** : bcrypt + JWT (access 15 min httpOnly + refresh révocable), session renouvelée automatiquement par le front (refresh toutes les 10 min), cookies first-party (front servi par le backend).
- **Points et temps de jeu** : 1 point = 1 min, plafond 120 min ; bonus du jour +2 ; temps validé par tranche, code parent obligatoire.
- **Gamification** : XP style Pokémon (courbe cubique, 12 niveaux, 10 rangs), badges, calendrier de l'Avent (décembre, fenêtres à 7h), Saison 1.
- **Easter Eggs** : déclenchement aléatoire après 60 actions ; question bonus maths, une seule tentative, points doubles ; badge 🐣 d'accès direct sur l'accueil.
- **Révi Créatif** : 1 à 5 photos (pages d'un même cours) → fiche + exercices générés par l'API vision Mistral **via le proxy serveur** (clé API uniquement côté serveur, gitignorée), matière « Mes Révis ». Compression des photos côté navigateur (1100-1400 px JPEG 0.8). Gratuit : 3 analyses/semaine ; Premium : illimité.
- **Lecture adaptée (dyslexie)** : 1 à 5 photos → OCR serveur (retranscription stricte, zones douteuses signalées jamais corrigées) → mode Lecture (syllabes, taille, interligne, TTS) ; fiche LLM débloquée après 80 % de lecture. Gratuit : 5 OCR et 3 fiches/semaine ; Premium plus.
- **Premium / achats (Stripe)** : abonnement mensuel 4,99 EUR (essai 7 jours), achat de Révi points (ex. 10 EUR → 1000 points) ; statut vérifié côté serveur ; webhook signé créditant le portefeuille.
- **Auto-refresh** : vérification de version à chaque ouverture, rechargement automatique.

## 5. Codes d'accès

| Code | Usage |
|---|---|
| R5-6667 | Code parental : créer/supprimer un profil, valider le temps de jeu, créer un compte, valider les achats |
| R5-6677 | Accès au Mode Daron uniquement (5 taps sur le logo) |

## 6. Exigences non fonctionnelles

- **Architecture** : front statique servi par le backend Express (un seul domaine = cookies first-party, obligatoire sur Safari/Chrome qui bloquent les cookies tiers). Base SQLite (backend/db.js). Hébergement Render (auto-déploiement sur push).
- **Sécurité** : Helmet + CSP unique par header (script-src 'self' 'unsafe-inline' pour les handlers inline, worker-src blob:) ; sanitisation serveur des réponses IA (liste blanche HTML) ; rate-limiting (5 login/15 min, 100 req/15 min générales, quotas IA hebdomadaires) ; webhook Stripe à signature vérifiée ; CORS = origine sans chemin.
- **Confidentialité (RGPD)** : sans compte, tout reste en localStorage de l'appareil ; avec compte, email + progression sur le serveur, mot de passe bcrypt, suppression du compte = effacement complet ; page Confidentialité ; bouton « Tout effacer » ; code parental haché côté client, vérifié côté serveur.
- **Mobile-first** : interface pensée téléphone, barre de navigation basse ; bump `?v=` systématique sur toute modif JS (cache iOS tenace).
- **Performance** : chargement < 2 s sur mobile (hors réveil Render ~30-60 s en offre gratuite) ; photos compressées avant envoi ; fonds d'écran aléatoires sans peser le premier rendu.
- **Fiabilité** : chaque déploiement validé syntaxiquement avant push ; garde-fou anti-boucle sur l'auto-refresh.

## 7. Métriques de succès

- Régularité : une session de révision au moins un jour sur deux (observable via l'exercice du jour).
- Progression : remplissage des pastilles de progression par module (x/y) ; comptes créés / connexions (table metrics).
- Engagement : quêtes du jour réussies, Easter Eggs trouvés ; conversion Premium.
- Efficacité : note globale par matière sur le Certificat d'Études.

## 8. Contraintes et risques

- LocalStorage peut être vidé (perte de progression) : atténué par le compte parent (sync cloud, en cours de fiabilisation).
- Les prompts natifs (confirm/prompt) limitent l'ergonomie des validations parentales.
- Render offre gratuite : mise en sommeil (première requête lente), base SQLite éphémère à chaque redéploiement (données de staging non durables) — passer à un disque persistant ou une base managée avant la prod.
- Le Mode Daron reste masqué : l'activation par code est volontairement non documentée dans l'interface.

## 9. Roadmap

- **31/12/2026** : lancement Saison 2 (onglet teaser déjà présent, compte à rebours affiché).
- Avant prod : persistance des données Render (disque ou base managée), fusion des contenus de l'ancien repo CharlesEtduc (fonds d'écran `img/`), tests de prompt injection IA en réel, items RGPD restants (consentement photo, page Confidentialité à jour).
- Enrichissement continu des contenus par niveau (modules ajoutés dans js/data*.js).
- Pistes : statistiques de révision par matière, révision espacée (spaced repetition), export de la progression.
