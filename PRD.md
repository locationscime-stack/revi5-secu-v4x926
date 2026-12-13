# Révi5 — Product Requirement Document (PRD)

## 1. Vision

Révi5 est une application de révisions pour enfant (CM2 à 3e), jouable sur téléphone, qui transforme le travail scolaire en temps de jeu : chaque bonne réponse rapporte des Révi points, et 1 Révi point = 1 minute de jeu. L'objectif est de motiver la révision régulière par la gamification, sans collecter aucune donnée.

- URL : https://locationscime-stack.github.io/CharlesEtduc/
- Dépôt : CharlesEtduc (branche main, GitHub Pages)

## 2. Utilisateurs

- **Enfant (persona principal)** : élève de CM2 à la 3e. Révise par courtes sessions, veut gagner du temps de jeu, aime les niveaux, badges et surprises.
- **Parent (persona secondaire)** : contrôle la création/suppression des profils, le temps de jeu validé et l'accès au Mode Daron. Vérifie la progression via le Certificat d'Études.

## 3. Parcours utilisateur

1. Premier lancement : création d'un profil (nom + code d'accès), validation par code parental.
2. Accueil : progression, XP, badges, exercice du jour (+2), badge 🐣 Easter Egg.
3. Révision : choix de la matière puis du module — fiche, cours repliable, QCM, champs à trous, traductions. Questions figées après la première tentative.
4. Certificat d'Études : points, rang, Easter Eggs trouvés, bouton « Utiliser mon temps » (20 min puis tranches de 10 min, code parent requis).

## 4. Exigences fonctionnelles

- **Niveaux** : CM2, 6e, 5e, 4e, 3e + Mode Daron (masqué, accès par code).
- **Profils multiples** cloisonnés sur un même appareil ; suppression purgeant toutes les données du profil.
- **Points et temps de jeu** : 1 point = 1 min, plafond 120 min ; bonus du jour +2 ; temps validé par tranche (20 min initiales puis 10 min), code parent obligatoire.
- **Gamification** : XP style Pokémon (courbe cubique, 12 niveaux, 10 rangs), badges, calendrier de l'Avent (décembre, fenêtres à 7h), Saison 1.
- **Easter Eggs** : déclenchement aléatoire après 60 actions ; série spéciale française (5 questions difficiles, points doubles) de 7h00 à 19h30, signalée par un badge 🐣 avec accès direct ; hors plage, question bonus maths.
- **Révi Créatif** : photo d'une page de cours → fiche + exercices générés par l'API vision Mistral, matière « Mes Révis », clé API stockée uniquement sur l'appareil.
- **Auto-refresh** : vérification de version à chaque ouverture, rechargement automatique.

## 5. Codes d'accès

| Code | Usage |
|---|---|
| R5-6667 | Code parental : créer/supprimer un profil, valider le temps de jeu |
| R5-6677 | Accès au Mode Daron uniquement (5 taps sur le logo) |

## 6. Exigences non fonctionnelles

- **100 % statique** : HTML/CSS/JS vanilla, zéro dépendance, aucun backend.
- **Confidentialité (RGPD)** : tout en localStorage de l'appareil ; code parental haché ; page Confidentialité ; bouton « Tout effacer » ; aucune donnée collectée ni transmise (hors appels opt-in à l'API vision avec clé saisie par le parent).
- **Mobile-first** : interface pensée téléphone, barre de navigation basse.
- **Performance** : chargement < 2 s sur mobile ; fonds d'écran aléatoires sans peser le premier rendu.
- **Fiabilité** : chaque déploiement validé syntaxiquement avant push ; garde-fou anti-boucle sur l'auto-refresh.

## 7. Métriques de succès

- Régularité : une session de révision au moins un jour sur deux (observable via l'exercice du jour).
- Progression : remplissage des pastilles de progression par module (x/y).
- Engagement : quêtes du jour réussies, Easter Eggs trouvés.
- Efficacité : note globale par matière sur le Certificat d'Études.

## 8. Contraintes et risques

- LocalStorage peut être vidé (perte de progression) : risque accepté, pas de compte en ligne.
- Les prompts natifs (confirm/prompt) limitent l'ergonomie des validations parentales.
- Le Mode Daron reste masqué : l'activation par code est volontairement non documentée dans l'interface.

## 9. Roadmap

- **31/12/2026** : lancement Saison 2 (onglet teaser déjà présent, compte à rebours affiché).
- Enrichissement continu des contenus par niveau (modules ajoutés dans js/data*.js).
- Pistes : statistiques de révision par matière, révision espacée (spaced repetition), export de la progression.
