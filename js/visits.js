/* Révi — compteur de connexions (1 par appareil et par jour)
   - Local : total par mois dans localStorage, affiché sur la page Connexion.
   - Le compteur global (comptes créés / connexions) est tenu côté serveur dans la base
     (table metrics, endpoint /api/auth/stats) : plus aucun appel vers un service externe. */
(function(){
'use strict';
var NS = 'revi-charlesetduc';
var DK = 'revi5-visit-day';
var LK = 'revi5-visits-local-v1';
function pad(x){ return ('0' + x).slice(-2); }
function monthStr(){ var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1); }
function dayStr(){ var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
window.visitsThisMonth = function(){
  try { return (JSON.parse(localStorage.getItem(LK) || '{}')[monthStr()]) || 0; } catch (e) { return 0; }
};
window.countVisit = function(){
  var today = null;
  try { today = localStorage.getItem(DK); } catch (e) { return; }
  if (today === dayStr()) return;
  try { localStorage.setItem(DK, dayStr()); } catch (e) {}
  try {
    var v = JSON.parse(localStorage.getItem(LK) || '{}');
    v[monthStr()] = (v[monthStr()] || 0) + 1;
    localStorage.setItem(LK, JSON.stringify(v));
  } catch (e) {}
  // Plus d'appel externe (RGPD) : le compteur global vit côté serveur (voir /api/auth/stats).
  void NS;
};
window.countVisit();
})();
