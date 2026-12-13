// syllabes.js — Segmentation syllabique FR (heuristique lexicale simplifiée, embarquée)
// MVP : règles phonotactiques françaises ; fallback = pas de coupure plutôt que coupure fausse.
// Remplacer par dictionnaire Lexique.org en V2 (PRD AC-1 : jamais "e-nfant").
'use strict';

window.hyphenateFr = function (mot) {
  mot = String(mot || '').toLowerCase().replace(/[^a-zàâäéèêëîïôöùûüç-]/g, '');
  if (!mot || mot.length < 4) return [mot];
  var voyelles = 'aàâäeéèêëîïoôöuùûüyw';
  var estVoyelle = function (c) { return voyelles.indexOf(c) !== -1; };
  // groupes de consonnes insécables / muets
  var groupes = ['ch', 'ph', 'th', 'gn', 'qu', 'gu', 'an', 'en', 'in', 'on', 'ou', 'oi', 'ai', 'ei', 'au', 'eau', 'eu'];
  var i, cuts = [];
  var n = mot.length;
  // repérer les groupes (voyelle+consonne collées = groupe)
  var isGroupe = function (a, b) { return groupes.indexOf(a + b) !== -1; };
  for (i = 1; i < n - 1; i++) {
    var c = mot[i];
    if (estVoyelle(c)) continue;
    var prev = mot[i - 1], next = mot[i + 1];
    if (estVoyelle(prev) && estVoyelle(next)) {
      // V C V → coupe après la consonne (a·mi) SAUF groupe consonnant inicio
      if (!isGroupe(prev, c)) cuts.push(i + 1);
    } else if (!estVoyelle(prev) && estVoyelle(next)) {
      // C C V → coupe entre les deux consonnes (lec·ture)
      cuts.push(i);
    }
  }
  // élision : ne jamais couper juste avant une voyelle muette finale non accentuée
  cuts = cuts.filter(function (p) { return p > 1 && p < n - 1; });
  // tri + dédoublonnage
  cuts = cuts.filter(function (p, idx) { return cuts.indexOf(p) === idx; }).sort(function (a, b) { return a - b; });
  var out = [], last = 0;
  for (i = 0; i < cuts.length; i++) { out.push(mot.slice(last, cuts[i])); last = cuts[i]; }
  out.push(mot.slice(last));
  return out.filter(Boolean);
};

// Applique l'espacement syllabique à un texte selon le niveau :
// 0 = normal, 1 = inter-mots renforcé, 2 = syllabes séparées par point médian
window.dysText = function (texte, niveau) {
  if (!niveau) return texte;
  if (niveau === 1) return texte.replace(/ /g, '   ');
  return texte.replace(/[A-Za-zàâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ'-]+/g, function (m) {
    if (m.length < 4) return m;
    return window.hyphenateFr(m).join('·');
  });
};
