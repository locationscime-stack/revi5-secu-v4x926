// sanitize.js — Sanitisation STRICTE du HTML renvoyé par l'IA (liste blanche)
// Objectif : empêcher toute XSS via prompt injection dans les cours générés.
'use strict';

// Balises autorisées dans les fiches/cours générés par l'IA
const ALLOWED_TAGS = ['p', 'b', 'i', 'u', 'em', 'strong', 'br', 'ul', 'ol', 'li', 'h2', 'h3', 'h4', 'table', 'tr', 'td', 'th'];
// Attributs autorisés (aucun gestionnaire d'événement, aucun style inline, aucun href javascript:)
const ALLOWED_ATTRS = {};

function sanitizeHtml(input) {
  if (!input || typeof input !== 'string') return '';
  let s = String(input);
  // 1. Supprimer les blocs script/style/iframe/object/embed/svg complets
  s = s.replace(/<\s*(script|style|iframe|object|embed|svg|form|input|button|link|meta)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '');
  s = s.replace(/<\s*(script|style|iframe|object|embed|svg|form|input|button|link|meta)[^>]*\/?\s*>/gi, '');
  // 2. Neutraliser tous les attributs on*="..." et javascript:
  s = s.replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '');
  s = s.replace(/javascript\s*:/gi, '');
  s = s.replace(/data\s*:\s*text\/html/gi, '');
  // 3. Filtrer les balises : garder uniquement la liste blanche, supprimer le reste (garder le texte)
  s = s.replace(/<\s*(\/?)\s*([a-zA-Z0-9]+)([^>]*)>/g, function (m, closing, tag, attrs) {
    tag = tag.toLowerCase();
    if (ALLOWED_TAGS.indexOf(tag) === -1) return ''; // balise non autorisée → supprimée (texte conservé)
    if (closing) return '</' + tag + '>';
    // ne garder aucun attribut (liste blanche vide = zéro attribut)
    return '<' + tag + '>';
  });
  return s;
}

// Sanitise récursivement un objet JSON venant de l'IA (fiche[], listes d'exercices)
function sanitizeCoursData(data) {
  if (!data || typeof data !== 'object') return data;
  const out = Array.isArray(data) ? [] : {};
  for (const k of Object.keys(data)) {
    const v = data[k];
    if (typeof v === 'string') out[k] = sanitizeHtml(v);
    else if (Array.isArray(v)) out[k] = v.map(x => (typeof x === 'string' ? sanitizeHtml(x) : sanitizeCoursData(x)));
    else if (v && typeof v === 'object') out[k] = sanitizeCoursData(v);
    else out[k] = v;
  }
  return out;
}

module.exports = { sanitizeHtml, sanitizeCoursData };
