# DESIGN.md — Révi, système de design unifié

Document de référence pour toute évolution de l'interface. À adapter (et mettre à jour) à chaque changement visuel.

## 1. Principes

- **Une question / une action par écran** dans les parcours guidés (onboarding, éval).
- **Mobile-first** : cibles tactiles ≥ 44 px, conteneur centré max 480 px pour les parcours.
- **Mode sombre contextuel** : fond noir uniquement sur les écrans sans profil actif (connexion, onboarding). Le reste de l'app reste clair (fond bleuté `--bg`, cartes blanches, images de fond).
- **Ton** : tutoiement, direct, ludique (robot mascotte, emojis, Révi points).

## 2. Couleurs (variables :root de css/style.css)

| Token | Valeur | Usage |
|---|---|---|
| `--bg` | #f4f5fb | fond général app |
| `--card` | #ffffff | cartes .exo, bulles |
| `--ink` | #1e1e1e | texte principal |
| `--muted` | #64748b | texte secondaire (.s) |
| `--primary` | #7c3aed | actions, sélection, barres |
| `--primary-dark` | #4f46e5 | texte sur fond clair lié au primaire |
| `--cyan` | #22d3ee | dégradé topbar |
| `--ok / --ok-bg` | #16a34a / #f0fdf4 | messages .fb.ok |
| `--bad / --bad-bg` | #dc2626 / #fef2f2 | messages .fb.bad |
| `--radius` | 14px | coins des cartes |
| Fluo flashy (Saison 2) | #ff00de → #8b00ff → #ff0066, texte #ffe600, bordure #00ff88 | bouton/bannière saison 2 |
| Noir login | #000 | body.login-screen |

Règles : une seule couleur d'action primaire par écran ; l'état sélectionné = `outline:3px solid var(--primary)` + ✅.

**RÈGLE IMMUABLE — couleurs des 2 types de boutons (figée en fin de style.css, ne pas modifier)** :
- Type 1, bouton violet (dégradé Révi `#6d28d9→#9333ea`) : écriture et icônes BLANCHES (`!important`).
- Type 2, bouton clair `.sec` (fond blanc) : écriture et icôs NOIRES `#1e1e1e` (`!important`).
- Exceptions explicites : `.auth-apple` (fond noir → texte blanc), `.auth-google` (fond blanc → texte noir).

## 3. Typographie

- Police système : -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial.
- Base 14 px (html, réduit de 16 en déc. 2026). Titres : h1 1.35rem, h2 1.1rem, h3 1rem.
- Secondaire : `.s` = 0.78rem, --muted.
- Boutons : .9–1rem, weight 700–900.
- Fond noir (login/onboarding) : texte principal #e2e8f0, secondaire #cbd5e1, champs de saisie texte #1e293b (fond blanc).

## 4. Composants

### Boutons — inventaire complet (dédoublonné v153 : UN SEUL bloc CSS par sélecteur)
Tous les boutons respectent la RÈGLE IMMUABLE (§2) : violet → texte blanc ; clair → texte noir #1e1e1e.

| Sélecteur | Forme | Fond | Police | Couleur texte | Taille |
|---|---|---|---|---|---|
| `.btn` (button, label, a — unifiés) | pilule 999px | dégradé Révi #6d28d9→#9333ea | système, weight 700 | #fff | 1rem, padding .75/1.35rem |
| `.btn.sec` | pilule 999px | #fff, bordure #e5e7eb | weight 700 | #1e1e1e | 1rem |
| `.linklike` | texte souligné, sans bordure | aucun | weight 700 | #475569 | .85rem — TOUJOURS un `<button>`, jamais `<a href="javascript:...">` |
| `.auth-apple` | pilule `btn` | #000 | weight 700 | #fff | 1rem |
| `.auth-google` | pilule `btn sec` | #fff, bordure #d1d5db | weight 700 | #1e1e1e | 1rem |
| `.tabs button` | pilule 999px, flex:1 | #94a3b8, inset bas | weight 800, uppercase | #fff | .78rem |
| `.tabs button.act` | idem | dégradé #38bdf8→#2563eb | idem | #fff | idem |
| `.choice button` (QCM) | 12px | #fff, bordure rgba(30,41,59,.1) | weight 700 | --ink | .9rem, min-width 120px |
| `.choice button.good` | idem | --ok-bg, bordure --ok | weight 700 | --ok | idem |
| `.choice button.badpick` | idem | --bad-bg, bordure --bad | weight 700 | --bad | idem |
| `.lvl-switch button` | pilule 999px | transparent, bordure #cbd5e1 | weight 700 | --ink | .75rem |
| `.lvl-switch button.on` / `.lvl-panel button.on` | pilule | --primary / --primary-dark | weight 700-800 | #fff | .75-.85rem |
| `.lvl-panel button` | pilule | rgba(255,255,255,.15) sur bandeau coloré | weight 800 | #fff | .85rem |
| `.top-lvl button` | hérite lvl-switch | idem | idem | idem | .8rem |
| `.eggopts button` | 12px | #fff | weight 700 | #1e293b | 1rem |
| `.ob-cell` (tuiles de choix) | 14px, bordure #e2e8f0 | #fff | weight 800 | #1e293b | .88rem (icône .ob-ic 1.9rem) |
| `.prof-chip` (bandeau) | pilule | rgba(255,255,255,.18) | weight 700 | #fff | .85rem |
| `.footer-link` | pilule 999px | #eef2ff, bordure #c7d2fe | weight 700 | --primary-dark | .85rem |
| `#saison2-btn` (flashy) | pilule | dégradé #ff00de→#8b00ff→#ff0066, bordure #00ff88, glow animé | weight 900 | #ffe600 | .85rem |

- Révi Calm (`body.quiet`) : placé APRÈS la règle immuable — tous les boutons passent en noir sur blanc, bordure 2px #000 (svg #000).
- Les états `act`/`on` gardent la même forme que leur bouton de base, seul le fond change.

### Cartes
- `.exo` : carte blanche standard (radius 14, ombre, padding 1/1.1rem). Tout contenu de page vit dans des .exo.
- `.hero` : bannière d'accueil (dégradé, texte blanc).
- `.ob-bubble` : bulle de la mascotte — blanche, radius 18/18/18/4, weight 800, texte --ink.

### Grilles de choix
- `.ob-grid` : grid 2 colonnes, gap .9rem (onboarding matières, éval matières).
- `.ob-cell` : tuile blanche, icône grande (`.ob-ic` 1.9rem) + libellé .88rem ; état sélectionné = classe `on`.
- `.menu-today .ob-cell` : variante empilée (1 colonne, icône 1.7rem à gauche) pour le menu d'accueil.
- Icônes matières (OB_ICONS) : ✍️ Français · 🧮 Maths · 🏛️ Histoire-géo · 🧬 SVT · ⚗️ Physique-chimie · 🇬🇧 Anglais · 🇪🇸 Espagnol · 🇩🇪 Allemand · 📜 Latin · 📘 fallback.

### Champs
- `.ob-field` : padding .8/.9rem, 1rem, radius 12, bordure 1.5px #cbd5e1 (selects et inputs des parcours).

### Barres
- Progression parcours : `.obDots` = barre continue max 420 px, h 8 px, dégradé 90deg --primary→#7A00FF, remplissage step/9, transition .3s.
- Progression accueil : `.pbar` existante.

### Messages
- `.fb.ok / .fb.bad / .fb.info` : encadrés teintés, jamais de texte hérité du fond noir.

## 5. Structure d'écran

- **Topbar** : dégradé --primary→--cyan, logo robot + « Révi / Révi Calm / classe », sticky. Thème par page via setBg() (barre + tiroir accordés ; page lecture = bleu #2563eb).
- **Menu déroulant (droite, #lvl-drawer)** : statique = Profil, Saison 2, Support. Dynamique (#drawer-dyn, via refreshDrawer()) : avec profil actif → niveau du compte (non cliquable) + 📖 Lecture adaptée (mini-logo assets/logo-lecture.svg) + 📸 Mes Révis + bouton 🌙 Révi Calm ON/OFF (toggleQuiet) ; sans profil → rien. La Lecture adaptée n'est PAS sur l'accueil, uniquement ici. JAMAIS de liens `javascript:` ; fermeture via lvlDrawerClose().
- **Barre du bas** : Profil, Révi Créatif 📸, Certificat 🎓, Musique (injection sound.js), Accueil 🏠.
- **Pied de page** : version vN seule (à incrémenter à CHAQUE push). La devise « Réviser Malin, réviser partout. » puis les boutons FAQ / Qui sommes-nous ? / Confidentialité (type clair, texte noir, centrés, empilés) n'apparaissent QUE sur la page profil/connexion et l'écran de création de compte.

## 6. Parcours

### Connexion (sans profil actif — fond noir, body.login-screen)
1. « Bienvenue sur Révi » + Apple / Google (placeholder, obAuthMsg) / « Créer un compte avec un email » (lance l'onboarding) / lien discret « Déjà un compte ? Se connecter » (formulaire email+mdp, acctLogin).
2. Profils locaux existants → écran Connexion : cartes profils + Se connecter + Créer un compte.

### Onboarding — 9 étapes, une question par page (ob-wrap max 480 px, fond noir)
1. Comment t'appelles-tu ? (prénom/pseudo + photo + captcha)
2. Tu t'identifies comment ? (4 options, optionnel)
3. En quelle classe es-tu ? (CM2→3e, avance au clic)
4. Ta moyenne actuelle (select /20)
5. Ta moyenne cible (≥ actuelle) + encadré progression dynamique
6. Tes matières préférées (grille logos, max 2)
7. Tes matières à améliorer (grille logos, max 2) + récap du plan
8. Ton compte parent (email, mdp, code parental)
9. Offre Premium (4,99 €/mois, 7j essai) ou Continuer gratuitement

Données profil : name, photo, gender, moy, goal, fav, weak, lvl.

### Accueil (profil actif — fond image aléatoire, setBg())
- Hero saison + menu « On fait quoi aujourd'hui, [prénom] ? » : 🎮 Faire un quizz · 📸 Mes Révis · 📅 Préparer une éval.
- « Ma progression » : barre + Niveau/rang + points + lien Certificat d'Études (les détails vivent dans le Certificat, pas sur l'accueil).

### Lecture adaptée (#/lecture — réactivée déc. 2026)
- En-tête : logo SVG appli (assets/logo-lecture.svg, dégradé violet + livre blanc) + titre, thème bleu #2563eb.
- Voix TTS au choix 🎙️ Femme / Homme (localStorage `revi5-tts-voice`), lecture par phrases (débit 0,95, tonalité selon la voix), plus fluide que l'ancien mot-à-mot.
- Lectures sauvegardées : boutons icônes 📂 ouvrir / 🗑️ supprimer DANS le bloc, taille compacte.
- Révi Calm (ex « Révi Boost » / Mode Zen) : noir et blanc, coupe le son, désactivé à chaque rechargement (réactivation manuelle), indisponible en invité.

### Préparer une éval (#/eval)
Matière (grille logos) → sujet (modules) → module ouvert directement sur l'onglet Exercices (window.__eval).

## 7. États et règles transverses

- Cache-bust : `js/app.js?v=N` et version pied de page bumpés ensemble à chaque commit.
- Fond d'écran : setBg() affiche une image SI ET SEULEMENT SI profil actif ; sinon noir.
- Sélection de profil / connexion / déconnexion doivent appeler refreshDrawer() et setBg().
- Tout libellé de fichier contenant une apostrophe dans une chaîne JS simple-quote doit l'échapper (\') — bug récurrent (v80–v82).
- Compte de test : test@revi.app / Test-Revi5 (Premium + 2000 pts, seed backend, à retirer en prod).
- Numéro WhatsApp Support : 33612345678 (EXEMPLE, à remplacer).

## 8. À faire / ouvert

- OAuth Apple/Google réel (clés + backend).
- Logo du compte de test et branding manga (fonds Avengers) : saisonnier, géré dans backgrounds.js.
- Base managée (Render PostgreSQL) si les comptes doivent survivre aux déploiements.
