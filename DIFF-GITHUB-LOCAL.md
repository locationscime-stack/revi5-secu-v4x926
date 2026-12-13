# 🔍 DIFF — GitHub `main` vs copie locale (Saison 1)
# Vérifié le 11/01/2027 via connecteur GitHub (owner=locationscime-stack, repo=CharlesEtduc, branche main)

## Fichiers PRÉSENTS sur GitHub mais ABSENTS en local
| Fichier GitHub | Taille | Rôle |
|---|---|---|
| `about.html` | 12 313 o | page « à propos » |
| `projet.html` | 100 595 o | page projet (très lourde) |
| `js/ambiance.js` | 682 959 o | moteur audio d'ambiance (gros fichier) |
| `assets/test.png` | 82 o | image test |
| `happy.mp3` | 5 663 541 o | musique |
| `piano.mp3` | 3 627 784 o | musique |
| `Musique Espionnage Spy Music....mp3` | 1 396 864 o | musique |

## Fichiers avec NOM ou CONTENU différent
| Fichier | GitHub | Local | Diff |
|---|---|---|---|
| `js/data.js` vs `js/data5.js` | `data5.js` 71 632 o | `data.js` 71 632 o | **même contenu, nom différent** (data5 = niveau 5e) |
| `index.html` | 3 584 o | 3 509 o | 75 o de diff (versions de query `?v=`) |
| `js/app.js` | 81 812 o | 81 848 o | 36 o de diff (R5_VERSION) |
| `js/sound.js` | 10 313 o | 10 076 o | version différente |

## Fichiers IDENTIQUES (taille identique)
PRD.md · README.md · css/style.css · js/backgrounds.js · js/data3.js · js/data4.js · js/data6.js · js/data_cm2.js · js/data_daron.js · js/visits.js · logo.svg · logo-robot.svg · manifest.webmanifest · package.json · server.js

## Conclusion
- GitHub `main` = Saison 1 **avec médias** (mp3, ambiance.js, about.html, projet.html) et `data5.js`.
- Le local = Saison 1 **allégé** (data.js renommé, sans médias, sans about/projet).
- ➡️ Le dossier `saison-1/` dans ce brouillon = snapshot de la version **locale** (celle qu'on fait évoluer).
