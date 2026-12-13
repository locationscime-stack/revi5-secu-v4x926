# 📖 LECTURE ADAPTÉE (dyslexie) — préparation de la fonction

Source : PRD « Application d'aide à la lecture pour élèves dyslexiques » (v0.1, 12/12/2026).
Intégration dans Révi : entrée de menu **après « 3e »** dans le sélecteur de niveau (lvl-drawer).

---

## 1. Parcours (pipeline)

```
Photo du cours ──▶ OCR ──▶ aperçu texte + zones douteuses ──▶ MODE LECTURE (texte adapté + TTS)
                                                                    │
                                            80 % parcouru/écouté ──┘
                                                                    ▼
                                                          MODE FICHE (LLM, schéma strict)
```

## 2. Contenu & méthodologie (points clés du PRD)

- **Espacement syllabique lexicale** (jamais d'algo naïf : interdiction « e-nfant »)
  - 3 niveaux : désactivé / inter-mots renforcé / syllabes séparées (`pho·to`)
  - Librairie lexicale FR (dérivée Lexique.org / LiLiF), embarquée ; tests de non-régression sur 200 mots pièges (AC-1)
- **Mise en page** : police dys-friendly ou système, taille 14–28 px, interligne 1,5–2,5, contraste réglable
- **TTS** : `speechSynthesis` (moteur système, gratuit), surlignage mot à mot synchronisé, vitesse 0,7×–1,3× (FR-8)
- **Masque une-ligne** (reading mask) en option (FR-10)
- **Mode progression** : Mode Fiche verrouillé tant que < 80 % du texte lu/écouté (FR-9, AC-3)
- **Mode Fiche** : LLM via notre proxy Mistral existant (`/api/creatif/analyser` ou endpoint dédié), schéma strict :
  titre, 3–6 notions (définition ≤ 20 mots + exemple tiré du texte), vocabulaire, avertissements « passage peu lisible » — **jamais d'invention** (ancrage source obligatoire, AC-2)
- **OCR** : texte imprimé d'abord ; on-device prioritaire (confidentialité mineurs), Tesseract.js côté client en MVP
- **Zéro invention** : blocs OCR < 85 % de confiance surlignés, jamais corrigés silencieusement (FR-3)
- **Traçabilité** : photo originale + texte OCR conservés avec chaque fiche (AC-5)

## 3. Mode « Quiet » (calme) — bouton dédié

Bouton **🔇 Mode Quiet** (où : dans la page Lecture adaptée) :
- **Noir et blanc strict** : fond blanc, texte noir, zéro couleur (désactive les fonds d'écran `bg-*`, badges colorés, dégradés)
- **Pas de musique ni sons** : coupe `sound.js` (déjà un réglage `revi5-sound-v1`, le Quiet le force à off)
- Police sobre, interligne max, une colonne
- Persisté en localStorage (`revi5-quiet-v1`), indépendant du niveau

## 4. Implémentation proposée dans Révi (statique)

| Élément | Fichier | Détail |
|---|---|---|
| Entrée menu après 3e | `index.html` (lvl-panel) | `<a href="#/lecture">📖 Lecture adaptée</a>` après le bouton 3e |
| Page Lecture | `js/app.js` `renderLecture()` | onglets : Photo → Lecture → Fiche |
| OCR client | nouveau `js/ocr.js` (Tesseract.js CDN, MVP) | aperçu + score confiance par bloc |
| Syllabation | nouveau `js/syllabes.js` (librairie FR embarquée) | `hyphenateFr(mot)` + 3 niveaux d'affichage |
| Affichage adapté | `css/style.css` classes `.dys-*` + `body.quiet` | tailles/interligne/contraste, masque une ligne |
| TTS | `js/lecture.js` `speechSynthesis` fr-FR | surlignage mot à mot, vitesse réglable |
| Fiche LLM | backend existant `routes/creatif.js` (nouvel endpoint `/api/lecture/fiche` ou réutilisation) | schéma strict + avertissements, proxy clé serveur |
| Quiet | `body.quiet` + arrêt sons | bouton bascule, persisté |

## 5. Hors périmètre MVP (selon PRD §9)
Coloration syllabique fixe, comblement de notions par LLM, pointage→image, rééducation phonologique, OCR manuscrit serveur (V2), export PDF (V2), quiz auto-éval (V2).

## 6. Risques repris du PRD
Segmentation fausse (→ librairie lexicale + tests), hallucination LLM (→ schéma strict + ancrage), app anti-lecture (→ mode progression), RGPD mineurs (→ OCR local, consentement parental).
