(function(){
var R5_VERSION = '2026-12-16.16';
window.R5_VERSION = R5_VERSION;
var PRONOUNS = ['je','tu','il/elle','nous','vous','ils/elles'];
var PROFILES_KEY = 'revi5-profiles-v1';
var ACTIVE_KEY = 'revi5-active-v1';
var MAXES = { 'fr.discours.ddi':10, 'fr.discours.idd':6, 'fr.discours.type':6, 'fr.conj.choix':6, 'fr.conj.fill':8, 'fr.trainer':22 };
var LEVEL_KEY = 'revi5-level-v1';
window.getLevel = function(){ try { return localStorage.getItem(LEVEL_KEY) || 'cm2'; } catch(e){ return 'cm2'; } };
window.setLevel = function(l){
  l = (l === '6' || l === '4' || l === '3' || l === 'cm2' || l === 'daron') ? l : '5';
  try { localStorage.setItem(LEVEL_KEY, l); } catch(e){}
  location.hash = '#/'; location.reload();
};
/* ---- Saison 2 : onglet teaser, sortie le 31-12-2026 ---- */
var S2_RELEASE = '2026-12-31T00:00:00';
window.saison2 = function(){
  if (Date.now() < new Date(S2_RELEASE).getTime()) {
    alert('Saison 2 arrive le 31 décembre 2026 ! Encore un peu de révisions avant le grand saut.');
    return;
  }
  alert('Saison 2 est lancée ! Ouvre l\'app pour découvrir la suite.');
};
(function(){
  try {
    var b = document.getElementById('saison2-btn');
    if (!b) return;
    var rel = new Date(S2_RELEASE).getTime();
    var update = function(){
      var d = Math.ceil((rel - Date.now()) / 86400000);
      if (d > 0) { b.textContent = 'Saison 2 · J-' + d; b.classList.add('s2-lock'); }
      else { b.textContent = 'Saison 2'; b.classList.remove('s2-lock'); }
    };
    update();
    setInterval(update, 3600000);
  } catch(e){}
})();
var _lvl0 = window.getLevel();
if(_lvl0 === '4' && window.DATA4){ window.DATA5 = window.DATA; window.DATA = window.DATA4; }
else if(_lvl0 === '6' && window.DATA6){ window.DATA5 = window.DATA; window.DATA = window.DATA6; }
else if(_lvl0 === '3' && window.DATA3){ window.DATA5 = window.DATA; window.DATA = window.DATA3; }
else if(_lvl0 === 'daron' && window.DATAD){ window.DATA5 = window.DATA; window.DATA = window.DATAD; }
else if(_lvl0 === 'cm2' && window.DATACM2){ window.DATA5 = window.DATA; window.DATA = window.DATACM2; }
/* ---- Règle matières : un profil avec une classe mais sans matières récupère TOUTES les matières de son niveau ---- */
(function(){
  try {
    var DS = {cm2: window.DATACM2, '6': window.DATA6, '5': window.DATA, '4': window.DATA4, '3': window.DATA3};
    var lvlSubjects = function(lv){ var D = DS[lv] || window.DATA; var S = (D && D.subjects) || []; var o = []; for(var i=0;i<S.length;i++){ if(S[i].ready) o.push(S[i].id); } return o; };
    var l = loadProfiles(), ch = false;
    for(var i=0;i<l.length;i++){
      var lv = l[i].lvl; if(!lv) continue;
      var all = lvlSubjects(lv);
      if(all.length && (!l[i].fav || !l[i].fav.length)){ l[i].fav = all.slice(); ch = true; }
      if(all.length && (!l[i].weak || !l[i].weak.length)){ l[i].weak = all.slice(); ch = true; }
    }
    if(ch) saveProfiles(l);
  } catch(e){}
})();
/* ---- Fond d'ecran aleatoire : change a chaque chargement de page / changement de niveau ---- */
/* ---- Fond par page : couleurs (plus d'images) — 15/12/2026 ---- */
var REV_THEMES = {
  login:    { bg: '#000000', bar: '#000000' },
  home:     { bg: '#e9e7fb', bar: '#4f46e5' },
  quizz:    { bg: '#fdeada', bar: '#d97706' },
  mesrevis: { bg: '#e9eddc', bar: '#5f7a1f' },
  eval:     { bg: '#ddf0ee', bar: '#0d9488' },
  creatif:  { bg: '#fbe5ef', bar: '#db2777' },
  lecture:  { bg: '#eef4ff', bar: '#2563eb' },
  defaut:   { bg: '#f4f5fb', bar: '#4f46e5' }
};
window.setBg = function(){
  var h = location.hash.replace(/^#\/?/, '');
  var p0 = h.split('/')[0];
  var th;
  if(!getActiveProfile()) th = REV_THEMES.login;
  else if(p0 === '') th = REV_THEMES.home;
  else if(p0 === 'quizz' || p0 === 'monquizz') th = REV_THEMES.quizz;
  else if(p0 === 'lecture') th = REV_THEMES.lecture;
  else if(p0 === 'mesrevis') th = REV_THEMES.mesrevis;
  else if(p0 === 'eval') th = REV_THEMES.eval;
  else if(p0 === 'creatif') th = REV_THEMES.creatif;
  else if(p0 === 'profil') th = REV_THEMES.login;
  else th = REV_THEMES.defaut;
  try {
    if(!getActiveProfile()) document.body.classList.add('login-screen');
    else document.body.classList.remove('login-screen');
    document.body.style.backgroundImage = 'none';
    document.body.style.background = th.bg;
    var tb = document.querySelector('header.topbar');
    if(tb) tb.style.background = th.bar;
    var tg = document.querySelector('.lvl-toggle');
    if(tg) tg.style.background = th.bar;
    var pn = document.querySelector('.lvl-panel');
    if(pn) pn.style.background = th.bar;
  } catch(e){}
};
window.setBg();
window.addEventListener('hashchange', function(){ try { window.setBg(); } catch(e){} });

/* ---- Révi Créatif : modules personnels (photo du cours -> fiche + exercices) ---- */
function creaModsKey(){ return 'revi5-custom-mods-v1-' + (getActiveId() || 'invite'); }
window.loadCustomMods = function(){
  try {
    if(!getActiveProfile()) return;
    if(!window.DATA.modules.mesrevis) window.DATA.modules.mesrevis = [];
    var raw = localStorage.getItem(creaModsKey());
    if(!raw) return;
    var mods = JSON.parse(raw);
    if(!mods || !mods.length) return;
    for(var i=0;i<mods.length;i++){
      var m = mods[i];
      m.lists = creaNormalize(m.lists || []);
      if(!m.lists.length) continue;
      window.DATA.modules.mesrevis.push({id:m.id, title: creaText(m.title), desc: creaText(m.desc), ic: m.ic || '📸', color:'#ec4899'});
      var fichesS = [];
      for(var fi=0; fi<(m.fiche || []).length; fi++) fichesS.push(creaSan(m.fiche[fi]));
      window.DATA.fiches[m.id] = fichesS;
      window.DATA.lessons[m.id] = fichesS;
      window.DATA.generic[m.id] = { lists: m.lists };
    }
  } catch(e){}
};
window.loadCustomMods();
function $(id){ return document.getElementById(id); }
function app(){ return $('app'); }
function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function norm(s){
  return (s||'').toLowerCase()
    .replace(/clés\b/g, 'clefs')
    .replace(/^(le |la |les |l |un |une |des |du |d )/, '')
    .replace(/[\u2019\u2018]/g, "'")
    .replace(/^l'/, '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u00AB\u00BB\u201C\u201D\"'?!.,;:\u2013\u2014-]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function looseEq(v, ref){ var a = norm(v), b = norm(ref); if(!a || !b) return false; if(a === b) return true; var x = a.replace(/(es|e|s)$/, ''), y = b.replace(/(es|e|s)$/, ''); return x === y && x.length >= 4; }
function match(v, item){
  var n = norm(v);
  if(!n) return false;
  var pool = [];
  if(Array.isArray(item.a)){ pool = pool.concat(item.a); } else { pool.push(item.a); }
  var alts = item.alts || [];
  pool = pool.concat(alts);
  var i;
  for(i=0;i<pool.length;i++){ if(n === norm(pool[i])) return true; }
  for(i=0;i<pool.length;i++){ if(looseEq(n, pool[i])) return true; }
  return false;
}
/* ---------- profils ---------- */
function loadProfiles(){ try { return JSON.parse(localStorage.getItem(PROFILES_KEY)) || []; } catch(e){ return []; } }
function saveProfiles(l){ try { localStorage.setItem(PROFILES_KEY, JSON.stringify(l)); } catch(e){} }
// La mémoire des comptes/profils vit dans la base de données : le localStorage n'est qu'un cache.
window.syncProfilesFromCloud = function (cb) {
  fetch(API_BASE + '/api/auth/profiles', { credentials: 'include' })
    .then(function(r){ if(!r.ok) throw 0; return r.json(); })
    .then(function(j){
      var remote = j.profiles || [];
      if(!remote.length) return;
      var local = loadProfiles();
      var byId = {}; for(var q=0;q<local.length;q++) byId[String(local[q].id)] = local[q];
      var next = [];
      for(var i2=0;i2<remote.length;i2++){
        var sp = remote[i2];
        var np = byId[String(sp.id)] || { photo:'', moy:'', goal:'', fav:[], weak:[], created:Date.now() };
        np.id = String(sp.id); np.name = String(sp.name || 'Élève');
        np.code = String(sp.code || genCode()); np.reward = sp.reward || '';
        if(sp.lvl) np.lvl = sp.lvl;
        next.push(np);
      }
      saveProfiles(next);
      var act = getActiveId(); var ok = false;
      for(var k2=0;k2<next.length;k2++) if(String(next[k2].id) === act) ok = true;
      if(!ok && next.length) setActive(next[0].id);
      window.refreshDrawer && window.refreshDrawer();
      window.revi5SyncPull && window.revi5SyncPull(getActiveId());
      cb && cb(next);
    })
    .catch(function(){ cb && cb(null); });
};
// ---- Mémoire du compte : photo, réglages et Révi points suivis en base (/api/sync) ----
window.revi5SyncPush = function(){
  if(!window.__acctOK) return;
  var p = getActiveProfile(); if(!p) return;
  var payload = { score: loadScore(), photo: p.photo || '', moy: p.moy || '', goal: p.goal || '', fav: p.fav || [], weak: p.weak || [], lvl: p.lvl || '' };
  fetch(API_BASE + '/api/sync', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profileId: p.id, data: JSON.stringify(payload) }) }).catch(function(){});
};
window.revi5SyncPull = function(pid){
  if(!window.__acctOK || !pid || pid === 'invite') return;
  fetch(API_BASE + '/api/sync?profileId=' + encodeURIComponent(pid), { credentials: 'include' })
    .then(function(r){ if(!r.ok) throw 0; return r.json(); })
    .then(function(j){
      var pay = null;
      try { pay = j && j.data ? JSON.parse(j.data) : null; } catch(e){}
      if(pay){
        var l = loadProfiles();
        for(var i=0;i<l.length;i++){
          if(String(l[i].id) === String(pid)){
            if(pay.photo && !l[i].photo) l[i].photo = pay.photo;
            if(pay.moy) l[i].moy = pay.moy;
            if(pay.goal) l[i].goal = pay.goal;
            if(pay.fav && pay.fav.length) l[i].fav = pay.fav;
            if(pay.weak && pay.weak.length) l[i].weak = pay.weak;
            if(pay.lvl) l[i].lvl = pay.lvl;
            break;
          }
        }
        saveProfiles(l);
        // points : on garde toujours le total le plus élevé (jamais de perte)
        var remotePts = 0; for(var k2 in (pay.score || {})) remotePts += pay.score[k2];
        if(remotePts > countPoints('') && String(pid) === String(getActiveId())) saveScore(pay.score || {});
      }
      window.revi5SyncPush();
    })
    .catch(function(){});
};
function getActiveId(){ try { return localStorage.getItem(ACTIVE_KEY) || ''; } catch(e){ return ''; } }
function setActive(id){ try { localStorage.setItem(ACTIVE_KEY, id); } catch(e){} }
function getActiveProfile(){
  var id = getActiveId();
  if(!id || id === 'invite') return null;
  var l = loadProfiles();
  for(var i=0;i<l.length;i++){ if(String(l[i].id) === id) return l[i]; }
  return null;
}
function genCode(){
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', c = '';
  for(var i=0;i<4;i++) c += chars.charAt(Math.floor(Math.random()*chars.length));
  return 'R5-' + c;
}
var DEFAULT_PIN = 'R56667';
var ALT_PINS = []; // R5-6677 : code Mode Daron uniquement, jamais accepté comme code parental
function normPin(p){ return String(p||'').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
function hashPin(p){ p = String(p||''); var h = 5381; for(var i=0;i<p.length;i++){ h = ((h << 5) + h + p.charCodeAt(i)) >>> 0; } return h.toString(16); }
function getPin(){
  var v = null;
  try { v = localStorage.getItem('revi5-pin'); } catch(e){}
  if(v && /^[0-9a-f]+$/.test(v)) return v;
  if(v){ try { localStorage.setItem('revi5-pin', hashPin(normPin(v))); } catch(e){} return hashPin(normPin(v)); }
  return hashPin(normPin(DEFAULT_PIN));
}
function setPin(p){ try { localStorage.setItem('revi5-pin', hashPin(normPin(p))); } catch(e){} }
window.askPin = function(onDone, creating){
  var pin = getPin();
  if(!pin){
    var p1 = prompt('Aucun code parental n\u2019est défini. Choisis un code à 4 chiffres (il protégera la création et la suppression des profils) :');
    if(!p1 || p1.length < 4){ onDone(false, 'Code trop court : 4 chiffres minimum.'); return; }
    var p2 = prompt('Confirme le code parental :');
    if(normPin(p1) !== normPin(p2)){ onDone(false, 'Les deux codes ne correspondent pas.'); return; }
    setPin(normPin(p1));
    onDone(true, '');
    return;
  }
  var tried = prompt('Entre le code parental :');
  if(tried === null){ onDone(false, 'Annulé.'); return; }
  var n = normPin(tried);
  var hh = hashPin(n), okPin = (hh === pin) || ALT_PINS.some(function(x){ return hashPin(normPin(x)) === hh; });
  if(okPin){ onDone(true, ''); }
  else { onDone(false, 'Code parental incorrect.'); }
};
function pkey(){ return 'revi5-progress-' + (getActiveId() || 'invite'); }
function avatarHtml(p, size){
  if(p && p.photo && String(p.photo).indexOf('emoji:') === 0) return '<span class="avatar av-txt" style="width:' + size + 'px;height:' + size + 'px;line-height:' + size + 'px;font-size:' + Math.round(size*0.55) + 'px">' + esc(p.photo.slice(6)) + '</span>';
  if(p && p.photo) return '<img class="avatar" src="' + p.photo + '" alt="" style="width:' + size + 'px;height:' + size + 'px">';
  var n = p ? esc(p.name.charAt(0).toUpperCase()) : '?';
  return '<span class="avatar av-txt" style="width:' + size + 'px;height:' + size + 'px;font-size:' + Math.round(size*0.45) + 'px;line-height:' + size + 'px">' + n + '</span>';
}
function refreshChip(){
  var chip = document.getElementById('prof-chip');
  if(!chip) return;
  var p = getActiveProfile();
  if(p){ chip.innerHTML = avatarHtml(p, 26) + '<span>' + esc(p.name) + '</span>'; }
  else { chip.innerHTML = '<span class="avatar av-txt" style="width:26px;height:26px;line-height:26px;font-size:16px">+</span><span>Profil</span>'; }
}
/* ---------- points (par profil) ---------- */
function loadScore(){ try { return JSON.parse(localStorage.getItem(pkey())) || {}; } catch(e){ return {}; } }
function saveScore(s){ try { localStorage.setItem(pkey(), JSON.stringify(s)); } catch(e){} }
function addPoint(id, val){
  var s = loadScore();
  if(!s[id]){
    var before = countPoints('');
    s[id] = val || 1; saveScore(s);
    window.revi5SyncPush && setTimeout(window.revi5SyncPush, 400);
    window.levelUpToast(before);
    return true;
  }
  return false;
}
function countPoints(prefix){
  var s = loadScore(), n = 0;
  for(var k in s){ if(k.indexOf(prefix) === 0) n += s[k]; }
  return n;
}
function moduleMax(subj, modId){
  if(window.DATA.generic && window.DATA.generic[modId]){
    var L = window.DATA.generic[modId].lists, t = 0;
    for(var i=0;i<L.length;i++) t += L[i].items.length;
    return t;
  }
  if(modId === 'discours') return 22;
  if(modId === 'conjugaison') return 36;
  return 0;
}
function totalMax(){
  var t = 0, Ms = window.DATA.modules;
  for(var s in Ms){ var arr = Ms[s]; for(var i=0;i<arr.length;i++) t += moduleMax(s, arr[i].id); }
  return t;
}
function noteGlobale(){
  var pts = countPoints('');
  var total = totalMax();
  var note = Math.min(20, Math.round(pts / total * 20 * 2) / 2);
  return { pts: pts, total: total, note: note, minutes: Math.min(pts, 120) };
}
/* ---------- niveaux d’expérience (style Pokémon) ---------- */
var RANKS = [
  {n:1,  t:'Œuf',        e:'🥚'},
  {n:3,  t:'Jeune',      e:'🌱'},
  {n:4,  t:'Bronze',     e:'🥉'},
  {n:5,  t:'Argent',     e:'🥈'},
  {n:6,  t:'Or',         e:'🥇'},
  {n:7,  t:'Cristal',    e:'💎'},
  {n:8,  t:'Élite',      e:'⭐'},
  {n:9,  t:'Champion',   e:'🏟️'},
  {n:10, t:'Maître',     e:'🏆'},
  {n:11, t:'Légende',    e:'🐉'}
];
function xpForLevel(n){ return Math.ceil(Math.pow(Math.max(0, n - 1), 3) / 3); }
function levelInfo(pts){
  var lvl = 1;
  while (lvl < 12 && pts >= xpForLevel(lvl + 1)) lvl++;
  var rank = RANKS[RANKS.length - 1];
  for (var i = 0; i < RANKS.length; i++){ if (lvl <= RANKS[i].n){ rank = RANKS[i]; break; } }
  var cur = xpForLevel(lvl), next = lvl < 12 ? xpForLevel(lvl + 1) : null;
  var pct = next ? Math.min(100, Math.round((pts - cur) / (next - cur) * 100)) : 100;
  return { level: lvl, rank: rank, xp: pts, cur: cur, next: next, pct: pct };
}
function xpBarHtml(pts){
  var L = levelInfo(pts);
  var label = L.next
    ? 'Niveau ' + L.level + ' — ' + L.xp + ' / ' + L.next + ' XP (encore ' + Math.max(0, L.next - L.xp) + ' XP pour le niveau ' + (L.level + 1) + ')'
    : 'Niveau ' + L.level + ' — NIVEAU MAXIMUM atteint !';
  return '<div class="xpline"><span class="rank">' + L.rank.e + ' Niv. ' + L.level + '</span><span class="rankt">' + L.rank.t + '</span></div>' +
    '<div class="xpbar" title="' + L.xp + ' XP"><span style="width:' + L.pct + '%"></span></div>' +
    '<p class="s" style="margin:.2rem 0 0">' + label + '</p>';
}
window.levelUpToast = function(oldPts){
  var before = levelInfo(oldPts), after = levelInfo(oldPts + 1);
  if (after.level <= before.level) return;
  var d = document.createElement('div');
  d.className = 'lvlup';
  d.innerHTML = '<div>' + after.rank.e + '</div><b>NIVEAU SUPÉRIEUR !</b><br>Tu passes niveau ' + after.level + '<br><span class="rankt">' + after.rank.t + '</span>';
  document.body.appendChild(d);
  setTimeout(function(){ if (d.parentNode) d.parentNode.removeChild(d); }, 4000);
};
/* ---------- easter egg : question bonus doublement comptee, une seule tentative par question ---------- */
var eggOpen = false;
function actionsKey(){ return 'revi5-actions-' + (getActiveId() || 'invite'); }
function eggTriedKey(){ return 'revi5-eggtried-' + (getActiveId() || 'invite'); }
function loadEggTried(){
  try { var v = JSON.parse(localStorage.getItem(eggTriedKey()) || '[]'); return Array.isArray(v) ? v : []; } catch(e){ return []; }
}
function markEggTried(id){
  var t = loadEggTried();
  if (t.indexOf(id) < 0){
    t.push(id);
    try { localStorage.setItem(eggTriedKey(), JSON.stringify(t)); } catch(e){}
  }
}
function eggTried(id){ return loadEggTried().indexOf(id) >= 0; }
window.bumpAction = function(){
  try { localStorage.setItem(actionsKey(), String(parseInt(localStorage.getItem(actionsKey()) || '0', 10) + 1)); } catch(e){}
};
function eggAnyLeft(){
  var pool = window.DATA.eggs || [];
  for (var k = 0; k < pool.length; k++) if (!eggTried('egg.' + k)) return true;
  return false;
}
window.goAdvent = function(){
  var q = document.getElementById('daily-quest');
  if (q && q.scrollIntoView) q.scrollIntoView({behavior:'smooth'});
  else alert('Fenêtre déjà ouverte aujourd’hui — reviens demain à 7h !');
};
window.openEgg = function(){
  if (eggOpen) return;
  if (eggAnyLeft()) window.showEgg();
  else alert('Tous les Easter Eggs ont déjà été joués — une seule tentative par question !');
};
window.showEgg = function(){
  var pool = window.DATA.eggs || [];
  var free = [];
  for (var k = 0; k < pool.length; k++) if (!eggTried('egg.' + k)) free.push(k);
  if (!free.length) return;
  eggOpen = true;
  var i = free[Math.floor(Math.random() * free.length)];
  var it = pool[i];
  var d = document.createElement('div');
  d.className = 'lvlup egg';
  d.id = 'egg-overlay';
  var h = '<div>🥚</div><b>EASTER EGG !</b><br>Question bonus maths — points comptés <u>double</u> !<br><span class="rankt eggq">' + it.q + '</span><br><div class="eggopts">';
  for (var o = 0; o < it.opts.length; o++) h += '<button onclick="eggPick(' + i + ',' + o + ')">' + it.opts[o] + '</button>';
  h += '</div><span class="s eggfb" id="egg-fb"></span>';
  d.innerHTML = h;
  document.body.appendChild(d);
};
window.eggPick = function(i, o){
  var it = window.DATA.eggs[i];
  markEggTried('egg.' + i);
  var fb = $('egg-fb');
  var good = it.a === o;
  if (good) {
    addPoint('egg.' + i, 2);
    fb.innerHTML = 'Bravo ! +2 Révi points (+2 min de jeu)';
  } else {
    fb.innerHTML = 'Raté ! ' + it.e;
  }
  var ov = $('egg-overlay');
  if (ov) {
    var bs = ov.querySelectorAll('button');
    for (var b = 0; b < bs.length; b++) bs[b].disabled = true;
    setTimeout(function(){ if (ov.parentNode) ov.parentNode.removeChild(ov); eggOpen = false; route(); }, 2500);
  } else { eggOpen = false; }
};
/* ---------- certificat d'etudes ---------- */
function countEggs(){
  var s = loadScore(), n = 0;
  for(var k in s){ if(k.indexOf('egg.') === 0) n += 1; }
  return n;
}
/* ---------- Temps de jeu : minutes utilisables, points conserves ---------- */
function usedTimeKey(){ return 'revi5-time-used-' + (getActiveId() || 'invite'); }
function loadUsedMinutes(){ try { return parseInt(localStorage.getItem(usedTimeKey()) || '0', 10) || 0; } catch(e){ return 0; } }
function minutesLeft(){ return Math.max(0, Math.min(countPoints(''), 120) - loadUsedMinutes()); }
window.useMyTime = function(){
  var avail = minutesLeft();
  if (avail <= 0){ alert('Aucune minute à utiliser pour l\'instant : révise d\'abord pour gagner du temps de jeu !'); return; }
  var m;
  if (loadUsedMinutes() <= 0){
    m = Math.min(20, avail);
    if (!confirm('Première utilisation : valider ' + m + ' minutes de jeu ?')) return;
  } else {
    var t = prompt('Temps supplémentaire : combien de minutes utiliser ? (par tranches de 10, il te reste ' + avail + ' min)', '10');
    if (t === null) return;
    m = parseInt(t, 10);
    if (isNaN(m) || m <= 0 || m % 10 !== 0){ alert('Choisis un multiple de 10 minutes.'); return; }
    if (m > avail){ alert('Il ne te reste que ' + avail + ' min.'); return; }
  }
  var code = prompt('Entre le code parent pour valider les ' + m + ' minutes :');
  if (code === null) return;
  var nc = normPin(code); if (nc !== 'R56667'){ alert('Code parent incorrect : temps non validé.'); return; }
  try { localStorage.setItem(usedTimeKey(), String(loadUsedMinutes() + m)); } catch(e){}
  alert('🎉 ' + m + ' minutes de jeu validées ! Amuse-toi bien.');
  renderCertificate();
};
window.boughtPoints = function(lv){
  try { return parseInt(localStorage.getItem('revi5-bought-' + (lv || getLevel())) || '0', 10) || 0; } catch(e){ return 0; }
};
window.rewardMinEur = function(){
  var e = getRewardEnseigne();
  if(e.indexOf('PlayStation') === 0 || e.indexOf('Nintendo') === 0) return 10;
  if(e.indexOf('V-Bucks') === 0) return 8;
  return 5; // Xbox, Steam
};
window.receiveReward = function(){
  var v0 = window.boughtPoints((getActiveProfile()||{}).lvl || getLevel())/100, m0 = window.rewardMinEur();
  if(v0 < m0){ alert('🎁 Il te manque ' + Math.ceil((m0-v0)*100) + ' Révi points.'); return; }
  var p = getActiveProfile();
  var lvl = (p && p.lvl) || getLevel();
  var lvlTxt = {cm2:'CM2','6':'6e','5':'5e','4':'4e','3':'3e'}[lvl] || lvl;
  var ptsX = window.boughtPoints(lvl);
  alert('🎁 Ta récompense : ' + ptsX + ' Révi points → ' + (ptsX / 100).toFixed(2) + ' € de crédit ' + getRewardEnseigne() + ' (achetés) pour le niveau ' + lvlTxt + '.');
};
function renderCertificate(){
  var p = getActiveProfile();
  var g = noteGlobale();
  var L = levelInfo(g.pts);
  var eg = countEggs();
  var name = p ? p.name : 'Invité';
  var h = '<h1>Certificat d’Études</h1>' +
    '<section class="cert">' +
      '<div class="cert-head"><span class="cert-seal">🎓</span><div><b>ACADÉMIE RÉVI</b><br><span class="s">Certificat de réussite — ' + frenchDate(todayStr()) + '</span></div></div>' +
      '<p class="cert-deco">✦ ✦ ✦</p>' +
      '<h2 class="cert-name">' + esc(name) + '</h2>' +
      '<p class="cert-sub">a suivi avec succès le programme de révisions de l’Académie, et il est honoré de ce certificat.</p>' +
      '<div class="cert-stats">' +
        '<div class="cstat"><b>' + g.pts + '</b><span>Révi points</span></div>' +
        '<div class="cstat"><b>' + L.rank.e + ' ' + L.rank.t + '</b><span>Niveau ' + L.level + '</span></div>' +
        '<div class="cstat"><b>' + minutesLeft() + ' min</b><span>Temps de jeu dispo</span></div>' +
        '<div class="cstat"><b>' + eg + ' 🥚</b><span>Easter Eggs trouvés</span></div>' +
        (getActiveId() && getActiveId() !== 'invite'
          ? '<div class="cstat"><b>' + (g.pts / 10).toFixed(2) + ' €</b><span>Convertibles en crédit <b id="cert-monnaie">…</b></span></div>'
          : '') +
      '</div>' +
      '<div class="cert-actions" style="text-align:center; margin:.8rem 0"><button class="btn" onclick="useMyTime()" style="width:100%">🎮 Utiliser mon temps (' + minutesLeft() + ' min)</button>' +
      '<button class="btn" onclick="receiveReward()" style="width:100%; margin-top:.5rem">' + '🎁 Recevoir ma récompense</button></div>' +
      '<p class="cert-sign">Signature de l’Académie — <i>Révi</i></p>' +
    '</section>';
  document.getElementById('app').innerHTML = h;
  // monnaie de récompense automatique, liée au compte connecté (pas dispo en mode invité)
  var cm = $('cert-monnaie');
  if(cm && getActiveProfile()){
    var pid = getActiveId();
    fetch(API_BASE + '/api/auth/profiles', { credentials: 'include' })
      .then(function(r){ if(!r.ok) throw 0; return r.json(); })
      .then(function(j){
        var pr = (j.profiles || []).filter(function(p){ return p.id === pid; })[0];
        cm.textContent = (pr && pr.reward) || getRewardEnseigne();
      })
      .catch(function(){ cm.textContent = getRewardEnseigne(); });
  }
}
/* ---------- Révi Créatif : photo du cours -> page personnelle ---------- */
function creaText(s){ s = String(s || ''); s = s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'"); return esc(s); }
function creaSan(str){ return String(str || '').replace(/<\s*script[\s\S]*?<\s*\/\s*script\s*>/gi, '').replace(/<\s*\/?\s*script[^>]*>/gi, '').replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '').replace(/javascript:/gi, ''); }
function creaNormalize(lists){
  var out = [];
  for(var li=0; li<lists.length; li++){
    var L = lists[li];
    if(!L || !L.items || !L.items.length) continue;
    var items = [];
    if(L.type === 'fill'){
      for(var k=0; k<L.items.length; k++){
        var it = L.items[k];
        var src = creaText(it.s || it.q || '').replace(/\{\s*\}/g, '{...}');
        var marks = src.match(/\{[^}]*\}/g) || [];
        if(!marks.length) continue;
        var ans = it.a;
        if(typeof ans === 'string') ans = [ans];
        if(!Array.isArray(ans) || !ans.length) continue;
        while(ans.length < marks.length) ans.push(ans[ans.length - 1]);
        items.push({ s: src, a: ans, e: creaText(it.e) });
      }
    } else if(L.type === 'choice'){
      for(var c=0; c<L.items.length; c++){
        var ct = L.items[c];
        if(!ct.q || !ct.opts || !ct.opts.length) continue;
        var ai = ct.a;
        if(typeof ai === 'string') ai = parseInt(ai, 10);
        if(typeof ai !== 'number' || ai < 0 || ai >= ct.opts.length) ai = 0;
        var optE = [];
        for(var oe=0; oe<ct.opts.length; oe++) optE.push(creaText(ct.opts[oe]));
        items.push({ q: creaText(ct.q), opts: optE, a: ai, e: creaText(ct.e) });
      }
    } else if(L.type === 'transform'){
      for(var t=0; t<L.items.length; t++){
        var tt = L.items[t];
        if(!tt.q || (!tt.a && !tt.alts)) continue;
        items.push({ q: creaText(tt.q), a: creaSan(tt.a || ''), alts: (tt.alts || []).map(creaSan), hint: creaText(tt.hint) });
      }
    }
    if(items.length) out.push({ type: L.type, title: creaText(L.title || 'Exercice'), items: items });
  }
  return out;
}
function creativData(){ try { return JSON.parse(localStorage.getItem(creaModsKey()) || '[]'); } catch(e){ return []; } }
function creativSave(list){ try { localStorage.setItem(creaModsKey(), JSON.stringify(list)); } catch(e){ alert('Stockage plein : supprime une ancienne révi.'); } }
// SÉCURITÉ : plus aucune clé API côté client. La clé Mistral reste sur le serveur
// (backend), le navigateur appelle uniquement le proxy /api/creatif/analyser.
window.creaKeyForget = function(){
  try { localStorage.removeItem('revi5-api-key'); } catch(e){} // purge de l'ancienne clé S1
  renderCreatif();
};
// Base API : en local le front (8080) et le backend (3000) sont séparés ; sur GitHub Pages le backend est sur Render ; même domaine sinon
var API_BASE = (location.port === '8080') ? location.protocol + '//' + location.hostname + ':3000'
  : (location.hostname.indexOf('.github.io') !== -1) ? 'https://revi5-secu-backend.onrender.com'
  : '';
window.creaPhotoChange = function(input){
  var fs = input.files && input.files.length ? Array.prototype.slice.call(input.files, 0, 5) : [];
  if(!fs.length) return;
  window.__creaImgs = [];
  var pv = $('crea-previews'); if(pv) pv.innerHTML = '';
  fs.forEach(function(f){
    var rd = new FileReader();
    rd.onload = function(){
      var img = new Image();
      img.onload = function(){
        var max = 1100, sc = Math.min(1, max / Math.max(img.width, img.height));
        var cv = document.createElement('canvas');
        cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        window.__creaImgs.push(cv.toDataURL('image/jpeg', 0.8));
        if(pv){ var im = document.createElement('img'); im.className = 'crea-preview'; im.style.width = '100px'; im.src = window.__creaImgs[window.__creaImgs.length - 1]; pv.appendChild(im); }
      };
      img.src = String(rd.result);
    };
    rd.readAsDataURL(f);
  });
};
window.analyzeCreatif = function(){
  // SÉCURITÉ : appel au proxy serveur (clé API jamais côté client), cookie JWT via credentials
  var nb = window.__creaImgs ? window.__creaImgs.length : 0;
  if(!nb){ $('crea-status').className = 'fb bad show'; $('crea-status').innerHTML = 'Prends d’abord une (des) photo(s) de ton cours.'; return; }
  var st = $('crea-status');
  st.className = 'fb info show'; st.innerHTML = '<img src="logo-robot.svg?v=2" alt="Révi" style="width:18px;height:18px;border-radius:50%;vertical-align:-3px"> Révi compose ta fiche (' + nb + ' photo' + (nb > 1 ? 's' : '') + ')…';
  var profId = getActiveId() || '';
  if(!profId || profId === 'invite'){ st.className = 'fb bad show'; st.innerHTML = '❌ Aucun profil actif sur cet appareil — connecte-toi à ton compte (page Profil), puis réessaie.'; return; }
  if(window.freeBlock('mr', st)) return;
  Promise.all(window.__creaImgs.map(function(d){ return fetch(d).then(function(r){ return r.blob(); }); })).then(function(blobs){
    var fd = new FormData();
    blobs.forEach(function(b, i){ fd.append('photos', b, 'cours-' + i + '.jpg'); });
    fd.append('profileId', profId);
    return fetch(API_BASE + '/api/creatif/analyser', { method: 'POST', credentials: 'include', body: fd });
  }).then(function(r){
    if(r.status === 401){ st.className = 'fb bad show'; st.innerHTML = '❌ Connecte-toi d’abord (compte requis pour Révi Créatif).'; throw new Error('auth'); }
    if(r.status === 429){ return r.json().then(function(j){ st.className = 'fb bad show'; st.innerHTML = '❌ ' + (j.error || 'Limite atteinte'); throw new Error('rate'); }); }
    if(!r.ok){ return r.json().catch(function(){ return {}; }).then(function(j){ st.className = 'fb bad show'; st.innerHTML = '❌ ' + (j.error || 'Erreur serveur'); throw new Error(j.error || 'http ' + r.status); }); }
    return r.json(); // JSON déjà sanitisé côté serveur
  }).then(function(data){
    data.lists = creaNormalize(data.lists || []);
    if(!data.lists.length) throw new Error('pas d’exercices générés');
    var list = creativData();
    list.push({ id: 'crea' + Date.now(), title: creaText(data.titre || 'Mon cours'), desc: creaText(data.desc || 'Fiche et exercices créés depuis une photo'), ic: '📸', fiche: (data.fiche || []).map(creaSan), lists: data.lists });
    window.freeBump('mr');
    creativSave(list);
    st.className = 'fb ok show'; st.innerHTML = '✅ Fiche et exercices créés.';
    location.hash = '#/mesrevis';
    location.reload();
  }).catch(function(e){
    if(e && (e.message === 'auth' || e.message === 'rate')) return;
    st.className = 'fb bad show';
    st.innerHTML = 'Échec de l’analyse : ' + String(e.message || e) + '. Réessaie.';
  });
};
window.deleteCreativ = function(id){
  if(!confirm('Supprimer cette révi personnelle ?')) return;
  var list = creativData().filter(function(m){ return m.id !== id; });
  creativSave(list);
  renderCreatif();
};
function renderCreatif(){
  try { localStorage.removeItem('revi5-api-key'); } catch(e){} // purge de l'ancienne clé côté client
  var mods = creativData();
  var h = '<h1>📸 Révi Créatif</h1>' +
    '<section class="exo"><h2>Photographie ton cours</h2>' +
    '<p class="s">Prends en photo une page de cours ou d’exercice : une fiche de révision et des exercices sur mesure sont créés automatiquement, dans la matière « Mes Révis ».</p>' +
        '<label class="btn">📷 Prendre des photos (1 à 5)<input type="file" accept="image/*" capture="environment" multiple style="display:none" onchange="creaPhotoChange(this)"></label>' +
    '<div id="crea-previews" style="display:flex;gap:.4rem;flex-wrap:wrap;margin-top:.6rem"></div>' +
    '<div class="row" style="margin-top:.6rem"><button class="btn" onclick="analyzeCreatif()">✨ Créer mes révisions</button></div>' +
    '<div class="fb" id="crea-status"></div></section>';
  if(mods.length){
    h += '<section class="exo"><h2>Mes révis créées</h2>';
    for(var i=0;i<mods.length;i++){
      h += '<div class="prof-line"><span class="avatar av-txt" style="background:#ec4899;color:#fff">📸</span><div style="flex:1"><b>' + esc(mods[i].title) + '</b><br><span class="s">' + esc(mods[i].desc || '') + '</span></div>' +
        '<a class="btn sec" style="text-decoration:none" href="#/mesrevis/' + mods[i].id + '">Ouvrir</a> ' +
        '<button class="btn sec" onclick="deleteCreativ(\'' + mods[i].id + '\')">🗑</button></div>';
    }
    h += '</section>';
  }
  document.getElementById('app').innerHTML = h;
}
/* ---------- confidentialite ---------- */
function renderPrivacy(){
  var h = '<h1>Confidentialité</h1>' +
    '<section class="exo"><h2>Ce que Révi collecte</h2>' +
    '<p><b>Sans compte</b> : tout reste dans le stockage local de <b>ton propre appareil</b> (localStorage du navigateur) — profil, avatar, scores, Révi points, réglages. Rien ne quitte l\'appareil.</p>' +
    '<p><b>Avec un compte</b> : l\'email du parent, le profil enfant (prénom, classe, matières), la progression sauvegardée, tes lectures et révisions créées, et tes achats sont enregistrés sur nos serveurs — uniquement pour la sauvegarde cloud et la gestion des paiements. Un email = un enfant.</p>' +
    '<p>Aucune publicité, aucun traceur, aucune revente de données.</p></section>' +
    '<section class="exo"><h2>Qui peut voir mes données ?</h2>' +
    '<p>Sans compte : seul cet appareil. Avec compte : toi, depuis n\'importe lequel de tes appareils connectés, et les sous-traitants strictement nécessaires :</p>' +
    '<p>· <b>Stripe</b> traite les paiements (abonnement Premium, Révi points). Aucun numéro de carte ne transite par nos serveurs.</p>' +
    '<p>· <b>Mistral AI</b> analyse les photos envoyées depuis Révi Créatif et la Lecture adaptée. Les contenus ne sont pas conservés.</p>' +
    '<p>· L\'hébergeur (Render) journalise les adresses IP des visites, en qualité d\'hébergeur.</p></section>' +
    '<section class="exo"><h2>Combien de temps sont-elles conservées ?</h2>' +
    '<p>Les données de l\'appareil vivent autant que l\'app est installée. Les données du compte sont conservées tant que le compte existe, puis définitivement effacées à sa suppression.</p></section>' +
    '<section class="exo"><h2>Réinitialiser mes données</h2>' +
    '<p>Le bouton ci-dessous efface immédiatement profils, progression, points et réglages de <b>cet appareil</b> (y compris la session). Pour effacer les données du compte côté serveur, supprime le compte : la suppression est définitive.</p>' +
    '<p class="fb bad show">⚠️ Attention paiements : effacer tes données ou supprimer ton compte entraîne la perte de tes achats (abonnement Premium en cours, solde de Révi points), <b>sans remboursement</b> et sans transfert vers un autre compte.</p>' +
    '<button class="btn" onclick="wipeData()">Tout effacer</button></section>';
  document.getElementById('app').innerHTML = h;
}
window.wipeData = function(){
  if(!confirm('Effacer toutes tes données Révi sur cet appareil ? ⚠️ Tes achats (Premium, Révi points) ne seront plus visibles et ne sont pas remboursables. Action irréversible.')) return;
  try {
    var kill = [];
    for(var i=0;i<localStorage.length;i++){ var k = localStorage.key(i); if(k.indexOf('revi5-') === 0) kill.push(k); }
    for(var j=0;j<kill.length;j++) localStorage.removeItem(kill[j]);
  } catch(e){}
  location.hash = '#/';
  location.reload();
};
/* ---------- vues ---------- */
function renderAdvent(){
  var levels = [['cm2','CM2'],['6','6e'],['5','5e'],['4','4e'],['3','3e']];
  var now = new Date();
  var inDec = (now.getMonth() === 11);
  var day = Math.min(24, Math.max(1, now.getDate()));
  var open = inDec && now.getHours() >= 7;
  var h = '<h1>🎁 Calendrier de l’Avent</h1>' +
    '<p class="s">Une question par jour et par niveau (ouverture à 7h en décembre). +2 Révi points bonus par bonne réponse.</p>';
  for(var li=0; li<levels.length; li++){
    var lv = levels[li][0], name = levels[li][1];
    var items = (window.DATAVENT && window.DATAVENT[lv]) || [];
    var it = items[(day-1) % Math.max(1, items.length)];
    if(!it){ continue; }
    var dateStr = '2026-12-' + String(day).padStart(2,'0');
    var played = false, okYet = false;
    try { var lg = JSON.parse(localStorage.getItem('revi5-advent-' + (getActiveId()||'invite')) || '{}'); var e = lg[dateStr]; played = !!e; okYet = !!(e && e.ok); } catch(e){}
    var aw = inDec ? day : 0;
    h += '<section class="exo quest"' + (li===0?' id="daily-quest"':'') + '><h2><span class="qnew">' + (aw ? 'AVENT !' : 'HORS DÉCEMBRE') + '</span>' +
      'Calendrier de l’Avent — fenêtre n°' + day + ' — ' + frenchDate(dateStr) + ' — niveau ' + name + ' — ' + esc(it.mod) + '</h2>' +
      '<p class="q">' + esc(it.q) + '</p><div class="choice">';
    for(var o=0;o<it.opts.length;o++){
      h += '<button' + (played?' disabled':'') + ' onclick="adventPick(\'' + lv + '\',' + day + ',' + o + ')">' + esc(it.opts[o]) + '</button>';
    }
    h += '</div><div class="' + (played ? 'fb ' + (okYet?'ok':'bad') + ' show' : 'fb') + '" id="adv-fb-' + lv + '">' +
      (played ? (okYet ? '✅ Fenêtre réussie — +2 Révi points bonus.' : 'Fenêtre jouée — réponse figée.') : '') + '</div>' +
      '<p class="s">Niveau ' + name + ' — aujourd’hui : ' + frenchDate(todayStr()) + '. Nouvelle fenêtre chaque matin à 7h.</p></section>';
  }
  app().innerHTML = h;
}
window.adventPick = function(lv, day, o){
  var it = window.DATAVENT[lv][day-1]; if(!it) return;
  var dateStr = '2026-12-' + String(day).padStart(2,'0');
  var ok = (o === it.a);
  var fb = $('adv-fb-' + lv);
  if(fb){ fb.className = 'fb ' + (ok?'ok':'bad') + ' show'; fb.innerHTML = ok ? '✅ Bravo ! +2 Révi points bonus.' : '❌ Raté — la bonne réponse était : ' + esc(it.opts[it.a]) + '.'; }
  try { var lg = JSON.parse(localStorage.getItem('revi5-advent-' + (getActiveId()||'invite')) || '{}'); lg[dateStr] = {i:day-1, ok: ok?1:0, mod:it.mod}; localStorage.setItem('revi5-advent-' + (getActiveId()||'invite'), JSON.stringify(lg)); } catch(e){}
  if(ok){
    try {
      var k = 'bonus' + lv + '.' + dateStr;
      var sc = loadScore();
      if(!sc[k]){ sc[k] = 1; saveScore(sc); }
    } catch(e){}
    setTimeout(renderAdvent, 900);
  }
};
function renderProfiles(){
  var h = '<h1>Connexion</h1>';
  var act = getActiveProfile();
  var list = loadProfiles();
  var connected = !!act; // sections paiement visibles seulement si un profil est actif
  if(!act && (!list.length || window.__fullLogout)){
    app().innerHTML = '<h1>Bienvenue sur Révi</h1>' +
      '<section class="exo auth-box">' +
      '<p class="s" style="text-align:center">Ta progression, tes Révi points et tes lectures, sauvegardés dans le cloud.</p>' +
      '<button class="btn auth-apple" onclick="obAuthMsg()"><svg class="auth-ic" viewBox="0 0 384 512" aria-hidden="true"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.7-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.1q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-52.1-131.4c26.1-32.4 23.8-61.9 23-71.9-23 1.4-49.5 15.7-64.6 33.3-16.5 18.6-26.3 41.7-24.2 67.7 24.8 1.9 47.5-10.8 65.8-29.1z"/></svg> Continuer avec Apple</button>' +
      '<button class="btn auth-google" onclick="obAuthMsg()"><svg class="auth-ic-g" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-.79-.85-1.65-1.07-2.59C9.29 25.07 9.2 24 9.2 24s.09-1.07.26-2c.22-.94.59-1.8 1.07-2.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.97 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg> Continuer avec Google</button>' +
      '<button class="btn sec" onclick="startOnboarding()">Créer un compte avec un email</button>' +
      '<div style="display:' + (window.__authMore === false ? 'block' : 'none') + ';margin-top:.8rem">' +
      '<p class="s" style="text-align:center"><b>Déjà un compte ?</b></p>' +
      '<p><input type="email" id="acct-email" placeholder="Email du parent" style="width:100%"></p>' +
      '<p><input type="password" id="acct-pass" placeholder="Mot de passe" style="width:100%"></p>' +
      '<p><button class="btn" onclick="acctLogin()" style="width:100%">Se connecter</button></p>' +
      '<p style="text-align:center"><button class="linklike" onclick="window.__authMore=true;renderProfiles()">← Retour</button></p>' +
      '<p id="acct-status" class="fb"></p></div>' +
      '<p style="text-align:center;margin-top:.8rem"><button class="linklike" onclick="window.__authMore=false;renderProfiles()">Déjà un compte ? Se connecter</button></p>' +
      '<p class="s" style="text-align:center;margin-top:.8rem">En créant un compte, j\'accepte la <a class="footer-link" style="color:#111" href="#/confidentialite">politique de confidentialité</a>. Le compte utilise l\'email d\'un parent.</p>' +
      '<p class="s" style="text-align:center;margin-top:.9rem">Réviser Malin, réviser partout.</p>' +
      '<div style="display:flex;flex-direction:column;align-items:center;gap:.4rem;margin-top:.4rem">' +
      '<a class="btn sec" style="text-decoration:none;width:100%;color:#111;text-align:center" href="faq.html">FAQ</a>' +
      '<a class="btn sec" style="text-decoration:none;width:100%;color:#111;text-align:center" href="about.html">Qui sommes-nous ?</a>' +
      '<a class="btn sec" style="text-decoration:none;width:100%;color:#111;text-align:center" href="#/confidentialite">Confidentialité</a></div>' + '</section>';
    return;
  }
  if(act){
    var g = { pts: countPoints(''), total: totalMax() };
    h += '<section class="exo prof-card"><h2>Profil actif</h2>' +
      '<div class="prof-line">' + avatarHtml(act, 56) +
      '<div><b>' + esc(act.name) + '</b><br><span class="s">Code attribué : <b>' + esc(act.code) + '</b></span><br>' +
      '<span class="s">Classe : <b>' + ({cm2:'CM2','6':'6e','5':'5e','4':'4e','3':'3e',daron:'Daron'}[(act.lvl||getLevel())]||(act.lvl||getLevel())) + '</b></span><br>' +
      (act.moy ? '<span class="s">Moyenne : <b>' + act.moy + '/20</b> → cible <b>' + (act.goal || act.moy) + '/20</b></span><br>' : '') +
      '<span class="s">' + g.pts + ' / ' + g.total + ' points</span><br><span class="s">' + (function(){ var L = levelInfo(g.pts); return L.rank.e + ' Niveau ' + L.level + ' — ' + L.rank.t; })() + '</span>' +
      (act.fav && act.fav.length ? '<br><span class="s">Matières préférées : ' + obSubjNames(act.fav) + '</span>' : '') +
      (act.weak && act.weak.length ? '<br><span class="s">À travailler : ' + obSubjNames(act.weak) + '</span>' : '') +
      '</div></div>' +
      '<div class="row"><a class="btn" style="text-decoration:none" href="#/">Continuer</a>' +
      '</div></section>';
  }
  if(!act && list.length){
    h += '<section class="exo"><h2>Profils existants</h2>';
    for(var pi=0; pi<list.length; pi++){
      h += '<div class="prof-line">' + avatarHtml(list[pi], 40) + '<div style="flex:1"><b>' + esc(list[pi].name) + '</b></div>' +
        '<button class="btn sec" data-pid="' + list[pi].id + '" onclick="selectProfile(this.dataset.pid)">Se connecter</button></div>';
    }
    h += '</section>';
  }
  if(!connected){
    h += '<p style="text-align:center; margin:.8rem 0 .3rem"><button class="btn" onclick="startOnboarding()" style="width:100%">Créer un compte (email)</button></p>';
  }
  // Pas de compte de paiement : uniquement l'abonnement et les Révi points (si profil actif)
  if(connected){
  h += '<section class="exo" id="premium-box"><h2>⭐ Révi Premium</h2>' +
    '<p class="s">290 fiches de cours et d\'exercices, du CM2 à la 3e, autant de Révi Créatifs et de Lectures adaptées que tu veux.</p>' +
    '<p class="fb info show" id="premium-status">Vérification du statut…</p>' +
    '<div class="row" style="flex-wrap:wrap;gap:.4rem">' +
    '<button class="btn" id="premium-buy-monthly" onclick="buyPremium(\'monthly\')">Mensuel — 4,99 €/mois</button>' +
    '<button class="btn" id="premium-buy-yearly" onclick="buyPremium(\'yearly\')">Annuel — 39,99 €/an (soit 3,33 €/mois)</button>' +
    '<button class="btn" id="premium-buy-family" onclick="buyPremium(\'family\')">Famille — 59,99 €/an · 3 profils</button>' +
    '</div><p class="s">7 jours d\'essai offerts à l\'inscription, sans carte bancaire. Résiliable à tout moment.</p></section>';
  h += '<section class="exo" id="rewards-box"><h2>🎁 Révi points → crédit gaming</h2>' +
    '<div class="row" style="flex-wrap:wrap;gap:.4rem">' +
    '<select id="rw-enseigne"><option value="PlayStation">PlayStation</option><option value="Nintendo eShop">Nintendo eShop</option><option value="Xbox">Xbox</option><option value="V-Bucks">V-Bucks</option><option value="Steam">Steam</option></select>' +
    '<select id="rw-amount"><option value="5">5 €</option><option value="8">8 €</option><option value="10">10 €</option><option value="20">20 €</option></select>' +
    '' +
    '<button class="btn" onclick="buyPoints()">Acheter</button></div>' +
    (window.boughtPoints((act && act.lvl) || getLevel()) > 0
      ? '<p class="fb ok show" style="text-align:left">✅ Déjà achetés : <b id="rw-bought">' + window.boughtPoints((act && act.lvl) || getLevel()) + ' Révi points</b> pour <b>' + esc(getRewardEnseigne()) + '</b></p>'
      : '') + '</section>';
  }
  // Compte parent (backend) — le code parental est SAISI par le parent, jamais écrit en dur dans le code
  if(window.__acctOK){
    h += '<section class="exo" id="acct-box"><h2>👤 Ton compte</h2>' +
    '<p class="fb ok show">✅ Connecté.</p>' +
    '<button class="btn sec" onclick="acctLogout()">Se déconnecter</button></section>';
  } else {
  h += '<section class="exo" id="acct-box"><h2>👤 Ton compte</h2>' +
    '<p class="fb info show" id="acct-status"></p>' +
    '<p class="s">Déjà un compte ? Connecte-toi : ton profil et ta progression reviennent automatiquement.</p>' +
    '<div class="row" style="flex-wrap:wrap;gap:.4rem">' +
    '<input id="acct-email" type="email" placeholder="Email du parent" style="flex:1;min-width:170px">' +
    '<input id="acct-pass" type="password" placeholder="Mot de passe" style="flex:1;min-width:170px">' +
    '</div>' +
    '<div class="row" style="margin-top:.5rem">' +
    '<button class="btn sec" onclick="acctLogin()">Se connecter</button>' +
    '<button class="btn sec" onclick="acctLogout()">Se déconnecter</button>' +
    '</div>' +
    '<p class="s" id="acct-stats"></p></section>';
  }
  h += '<section class="exo" id="share-box"><h2>🔗 Partager Révi</h2>' +
  '<button class="btn sec" onclick="toggleShare()">Afficher le QR code</button>' +
  '<div id="share-qr" style="display:none;text-align:center;margin-top:.6rem">' +
  '<img src="assets/qr-revi.svg?v=2" alt="Créer un compte Révi" style="width:220px;height:220px;background:#fff;border-radius:var(--radius)">' +
  '<p class="s">Scanne le code pour créer un compte Révi</p></div></section>' +
  '<p class="s" style="text-align:center;margin-top:.9rem">Réviser Malin, réviser partout.</p>' +
      '<div style="display:flex;flex-direction:column;align-items:center;gap:.4rem;margin-top:.4rem">' +
      '<a class="btn sec" style="text-decoration:none;width:100%;color:#111;text-align:center" href="faq.html">FAQ</a>' +
      '<a class="btn sec" style="text-decoration:none;width:100%;color:#111;text-align:center" href="about.html">Qui sommes-nous ?</a>' +
      '<a class="btn sec" style="text-decoration:none;width:100%;color:#111;text-align:center" href="#/confidentialite">Confidentialité</a></div>';
  app().innerHTML = h;
  window.newCaptcha();
  window.loadStats();
  // détecte une session compte existante (cookie JWT) pour afficher les sections paiement
  var prevAcct = window.__acctOK;
  window.revi5Refresh().then(function(){
    return fetch(API_BASE + '/api/auth/profiles', { credentials: 'include' });
  })
    .then(function(r){ if(!r.ok) throw 0; return r.json(); })
    .then(function(){
      window.__acctOK = true;
      window.syncProfilesFromCloud();
      window.loadPremium(); // APRÈS le refresh : cookie frais, le statut Premium se vérifie toujours
      if((window.location.hash === '#/profil' || !location.hash) && !prevAcct) renderProfiles();
    })
    .catch(function(){ window.__acctOK = false; });
  if(window.__acctOK){ window.loadPremium(); }
  var ra = $('rw-amount'), re = $('rw-enseigne');
}
/* ---- Limites compte gratuit : 3 quizz/jour, 1 Mes Révi/jour, 1 éval/jour — Premium sans limite ---- */
window.freeMax = { quizz: 3, mr: 1, eval: 1 };
window.isPremiumUser = function(){ return true; }; /* Bêta : accès complet pour tous */
window.freeCount = function(kind){
  try {
    var k = 'revi5-free-' + kind + '-' + (getActiveId() || 'x') + '-' + todayStr();
    return parseInt(localStorage.getItem(k) || '0', 10) || 0;
  } catch(e){ return 0; }
};
window.freeBump = function(kind){
  try {
    var k = 'revi5-free-' + kind + '-' + (getActiveId() || 'x') + '-' + todayStr();
    localStorage.setItem(k, String((parseInt(localStorage.getItem(k) || '0', 10) || 0) + 1));
  } catch(e){}
};
window.freeBlock = function(kind, msgEl){
  if(window.isPremiumUser()) return false;
  if(window.freeCount(kind) < window.freeMax[kind]) return false;
  if(msgEl){
    var lbl = kind === 'quizz' ? ' quizz' : kind === 'mr' ? ' Mes Révi' : ' éval';
    msgEl.className = 'fb bad show';
    msgEl.innerHTML = '🚫 Limite gratuite atteinte : ' + window.freeMax[kind] + lbl + ' par jour. Reviens demain ou passe à <a href="#/profil" style="text-decoration:underline">Révi Premium</a> pour réviser sans limite.';
  }
  return true;
};
window.toggleShare = function(){
  var d = document.getElementById('share-qr');
  if(!d) return;
  d.style.display = (d.style.display === 'none') ? 'block' : 'none';
};
window.loadWallet = function(){
  fetch(API_BASE + '/api/payment/wallet', { credentials: 'include' })
    .then(function(r){ if(!r.ok) throw 0; return r.json(); })
    .then(function(w){
      var p = $('wallet-pts'), e = $('wallet-eur');
      if(p) p.textContent = w.points; if(e) e.textContent = w.eur.toFixed(2);
    })
    .catch(function(){ var p = $('wallet-pts'); if(p) p.textContent = '—'; });
};
// Compteurs serveur (comptes créés / connexions) — remplace l'ancien compteur externe Abacus
window.loadStats = function(){
  var el = $('acct-stats'); if(!el) return;
  fetch(API_BASE + '/api/auth/stats', { credentials: 'include' })
    .then(function(r){ if(!r.ok) throw 0; return r.json(); })
    .then(function(s){
      el.textContent = '📊 ' + s.accounts_total + ' compte(s) créé(s) · ' + s.logins_total + ' connexion(s) — aujourd’hui : ' + s.accounts_today + ' compte(s), ' + s.logins_today + ' connexion(s).';
    })
    .catch(function(){ el.textContent = ''; });
};
window.getRewardEnseigne = function(){ try { return localStorage.getItem('revi5-reward-enseigne') || 'PlayStation'; } catch(e){ return 'PlayStation'; } };
window.setRewardEnseigne = function(e){ try { localStorage.setItem('revi5-reward-enseigne', e); } catch(err){} };
window.buyPoints = function(){
  var eur = parseInt(($('rw-amount')||{}).value || '10', 10);
  var ens = String((($('rw-enseigne')||{}).value || ''));
  var niv = String(((getActiveProfile()||{}).lvl) || getLevel());
  try { localStorage.setItem('revi5-reward-enseigne', ens.split(' (')[0]); } catch(e) {}
  // enregistre la monnaie choisie sur le profil du compte connecté
  var pid = getActiveId();
  if(pid && pid !== 'invite'){
    fetch(API_BASE + '/api/auth/profile/reward', { method: 'PUT', credentials: 'include', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profileId: pid, enseigne: ens.split(' (')[0] }) }).catch(function(){});
  }
  try { localStorage.setItem('revi5-pending', JSON.stringify({ niveau: niv, points: eur * 100, enseigne: ens.split(' (')[0] })); } catch(e) {}
  // Garde-fou achat : code parental demandé (vérifié aussi côté serveur)
  var pc = (($('acct-parent') && $('acct-parent').value) || prompt('Code parental requis pour tout achat :') || '').trim();
  if(!pc){ return; }
  /* Renouvelle la session (cookie access 15 min) avant l'achat : evite le 401 "Non authentifie" */
  window.revi5Refresh().then(function(){
  fetch(API_BASE + '/api/payment/checkout', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'points', amountEur: eur, enseigne: ens, niveau: niv, parentCode: pc }) })
    .then(function(r){ return r.json(); })
    .then(function(j){ if(j.url) location.href = j.url; else alert(j.error || 'Erreur Stripe'); })
    .catch(function(){ alert('Erreur réseau — réessaie.'); });
  });
};
// ---- Compte backend (login / register) ----
// Renouvelle la session (cookie access 15 min) via le refreshToken stocké
window.revi5Refresh = function(){
  var rt = localStorage.getItem('revi5-refresh');
  if(!rt) return Promise.resolve(false);
  return fetch(API_BASE + '/api/auth/refresh', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refreshToken: rt }) })
    .then(function(r){ return r.ok; })
    .catch(function(){ return false; });
};
setInterval(window.revi5Refresh, 10 * 60 * 1000); // renouvellement toutes les 10 min (cookie access 15 min)
document.addEventListener('visibilitychange', function(){ try { if(document.visibilityState === 'visible') window.revi5Refresh(); } catch(e){} }); // iOS : le timer est gele en arriere-plan, on renouvelle a la reprise
window.acctLogin = function(){
  window.__lvlAtLogin = getLevel();
  window.__fullLogout = false;
  var st = $('acct-status'); st.className = 'fb info show'; st.innerHTML = '<img src="logo-robot.svg?v=2" alt="Révi" style="width:18px;height:18px;border-radius:50%;vertical-align:-3px"> Révi ouvre ta session…';
  fetch(API_BASE + '/api/auth/login', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: $('acct-email').value, password: $('acct-pass').value }) })
    .then(function(r){ return r.json().then(function(j){ return { ok: r.ok, j: j }; }); })
    .then(function(o){
      if(!o.ok) throw new Error(o.j.error || 'Erreur');
      if(o.j.refreshToken) localStorage.setItem('revi5-refresh', o.j.refreshToken);
      window.__acctOK = true;
      st.className = 'fb ok show'; st.innerHTML = '✅ Connecté — ' + (o.j.profiles || []).length + ' profil(s).';
      window.syncProfilesFromCloud();
      var sp = (o.j.profiles || [])[0];
      var lp = loadProfiles();
      var deja = false;
      for(var q=0;q<lp.length;q++){ if(sp && lp[q].name.toLowerCase() === String(sp.name).toLowerCase()) deja = true; }
      if(sp && sp.name && !deja){
        var np = { id: String(sp.id || Date.now()), name: String(sp.name), photo: '', code: String(sp.code || genCode()), fav: [], weak: [], lvl: (sp.lvl || getLevel() || 'cm2'), created: Date.now() };
        lp.push(np); saveProfiles(lp);
        try { localStorage.setItem(LEVEL_KEY, np.lvl); } catch(e){}
        if(!getActiveProfile()) setActive(np.id);
        if(np.lvl && np.lvl !== (window.__lvlAtLogin || getLevel())){ location.reload(); return; }
      }
      window.setBg();
      renderProfiles();
    })
    .catch(function(e){ st.className = 'fb bad show'; st.innerHTML = '❌ ' + e.message; });
};
window.acctLogout = function(){
  var _rt = null;
  try { _rt = localStorage.getItem('revi5-refresh'); localStorage.removeItem('revi5-refresh'); } catch(e){}
  window.__acctOK = false;
  window.__fullLogout = true;
  setActive('');
  try { localStorage.removeItem(PROFILES_KEY); } catch(e){}
  try { localStorage.removeItem(LEVEL_KEY); } catch(e){}
  window.refreshDrawer && window.refreshDrawer();
  window.setBg && window.setBg();
  refreshChip();
  location.hash = '#/profil'; route();
  fetch(API_BASE + '/api/auth/logout', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refreshToken: _rt || '' }) }).catch(function(){});
};
window.acctRegister = function(){
  var st = $('acct-status'); st.className = 'fb info show'; st.innerHTML = '<img src="logo-robot.svg?v=2" alt="Révi" style="width:18px;height:18px;border-radius:50%;vertical-align:-3px"> Révi crée ton compte…';
  var p = getActiveProfile();
  var pc = ($('acct-parent') && $('acct-parent').value) || '';
  if(!pc){ st.className = 'fb bad show'; st.innerHTML = '❌ Saisis le code parental pour créer le compte.'; return; }
  fetch(API_BASE + '/api/auth/register', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: $('acct-email').value, password: $('acct-pass').value, parentCode: pc, profileName: p ? p.name : 'Élève' }) })
    .then(function(r){ return r.json().then(function(j){ return { ok: r.ok, j: j }; }); })
    .then(function(o){
      if(!o.ok) throw new Error(o.j.error || 'Erreur');
      if(o.j.refreshToken) localStorage.setItem('revi5-refresh', o.j.refreshToken);
      window.__acctOK = true;
      st.className = 'fb ok show'; st.innerHTML = '✅ Compte créé et connecté.';
      renderProfiles();
    })
    .catch(function(e){ st.className = 'fb bad show'; st.innerHTML = '❌ ' + e.message; });
};
// ---- Premium (Stripe) ----
window.loadPremium = function(){
  var el = $('premium-status'); if(!el) return;
  fetch(API_BASE + '/api/payment/status', { credentials: 'include' })
    .then(function(r){ if(!r.ok) throw new Error('http ' + r.status); return r.json(); })
    .then(function(j){
      j.premium = true; j.trial = false; /* Bêta : accès complet */
      el.className = 'fb ' + (j.premium ? 'ok' : 'info') + ' show';
      el.innerHTML = j.premium
        ? (j.trial
            ? '🎁 Essai Premium gratuit : ' + j.trial_days + ' jour' + (j.trial_days > 1 ? 's' : '') + ' restant' + (j.trial_days > 1 ? 's' : '') + ' — sans carte bancaire, rien à annuler. Pour continuer après : 4,99 €/mois ou 39,99 €/an.'
            : '✅ Abonnement actif' + (j.expires_at ? ' (jusqu’au ' + new Date(j.expires_at).toLocaleDateString('fr-FR') + ')' : '') + ' — Révi Créatif et Lecture adaptée sans limites.')
        : 'Compte gratuit — 3 analyses IA par semaine.';
      window.__premium = !!j.premium;
      ['monthly','yearly','family'].forEach(function(k){
        var bb = document.getElementById('premium-buy-' + k);
        if (bb) bb.style.display = (j.premium && !j.trial) ? 'none' : '';
      });
    })
    .catch(function(){ el.className = 'fb bad show'; el.innerHTML = 'Connecte-toi à ton compte pour voir ton statut Premium.'; });
};
window.buyPremium = function(plan){
  plan = plan || 'monthly';
  window.revi5Refresh().then(function(){
  fetch(API_BASE + '/api/payment/checkout', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ plan: plan }) })
    .then(function(r){ return r.json(); })
    .then(function(j){ if(j.url) location.href = j.url; else alert(j.error || 'Erreur Stripe'); })
    .catch(function(){ alert('Erreur réseau — réessaie.'); });
  });
};
// Retour de Stripe Checkout
(function(){
  var p = new URLSearchParams(location.search).get('payment');
  if(p === 'success'){
    try {
      var pend = JSON.parse(localStorage.getItem('revi5-pending') || 'null');
      if(pend && pend.points){
        var k = 'revi5-bought-' + pend.niveau;
        localStorage.setItem(k, String((parseInt(localStorage.getItem(k) || '0', 10) || 0) + pend.points));
        if(pend.enseigne) localStorage.setItem('revi5-reward-enseigne', pend.enseigne);
        localStorage.removeItem('revi5-pending');
        setTimeout(function(){ alert('🎉 ' + pend.points + ' Révi points crédités !'); }, 300);
      } else {
        setTimeout(function(){ alert('🎉 Merci pour ton abonnement Premium !'); }, 300);
      }
    } catch(e){}
    history.replaceState(null, '', location.pathname + location.hash);
  }
  if(p === 'cancel'){ setTimeout(function(){ alert('Paiement annulé — aucun prélèvement.'); }, 300); history.replaceState(null, '', location.pathname + location.hash); }
})();
var capA = 0, capB = 0;
window.newCaptcha = function(){
  capA = 2 + Math.floor(Math.random()*8);
  capB = 2 + Math.floor(Math.random()*8);
  var q = $('pf-cap-q');
  if(q) q.innerHTML = 'Vérification « je suis un humain » : combien font <b>' + capA + ' + ' + capB + '</b> ?';
};
window.previewPhoto = function(input){
  if(!input.files || !input.files[0]) return;
  resizeImage(input.files[0], function(dataUrl){
    window._pfPhoto = dataUrl;
    $('pf-preview').innerHTML = '<img class="avatar" src="' + dataUrl + '" alt="" style="width:56px;height:56px">';
  });
};
function resizeImage(file, cb){
  var fr = new FileReader();
  fr.onload = function(){
    var img = new Image();
    img.onload = function(){
      var c = document.createElement('canvas');
      c.width = 160; c.height = 160;
      var ctx = c.getContext('2d');
      var s = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - s)/2, (img.height - s)/2, s, s, 0, 0, 160, 160);
      cb(c.toDataURL('image/jpeg', 0.8));
    };
    img.src = fr.result;
  };
  fr.readAsDataURL(file);
}
/* ---------- onboarding création de profil ---------- */
var OB = { step: 1, name: '', fav: [], weak: ['', ''], lvl: 'cm2' };
window.startOnboarding = function(){
  window.__fullLogout = false;
  OB = { step: 1, name: '', gender: '', moy: 12, goal: 0, fav: [], weak: ['', ''], lvl: OB.lvl || getLevel() || 'cm2' };
  window._pfPhoto = '';
  renderOnboarding();
};
function obSubjNames(ids){
  var FULL = { francais:'Français', fr:'Français', maths:'Mathématiques', histgeo:'Histoire-géo', hg:'Histoire-géo', svt:'SVT', pc:'Physique-chimie', anglais:'Anglais', ang:'Anglais', espagnol:'Espagnol', esp:'Espagnol', all:'Allemand', lat:'Latin' };
  var S = window.DATA.subjects, out = [];
  for(var i=0;i<ids.length;i++){
    if(!ids[i]) continue;
    var nm = FULL[ids[i]] || ids[i];
    for(var j=0;j<S.length;j++){ if(S[j].id === ids[i] && FULL[ids[i]] === undefined){ nm = S[j].name; break; } }
    if(out.indexOf(nm) === -1) out.push(nm);
  }
  return out.length ? out.join(', ') : '—';
}
function obDots(){
  var pct = Math.round(Math.max(0, Math.min(9, OB.step)) / 9 * 100);
  return '<div style="width:100%;max-width:420px;margin:.4rem auto;height:8px;border-radius:4px;background:#e2e8f0;overflow:hidden">' +
    '<div style="width:' + pct + '%;height:100%;border-radius:4px;background:linear-gradient(90deg,var(--primary),#7A00FF);transition:width .3s ease"></div></div>';
}
function obFullSubjectOptions(sel){
  var S = [['francais','Français'],['maths','Mathématiques'],['histgeo','Histoire-géo'],['svt','SVT'],['pc','Physique-chimie'],['anglais','Anglais'],['espagnol','Espagnol'],['all','Allemand'],['lat','Latin']];
  var h = '';
  for(var i=0;i<S.length;i++){ h += '<option value="' + S[i][0] + '"' + (sel === S[i][0] ? ' selected' : '') + '>' + S[i][1] + '</option>'; }
  return h;
}
function obSubjectOptions(sel, lvl){
  var DS = {cm2: window.DATACM2, '6': window.DATA6, '5': window.DATA, '4': window.DATA4, '3': window.DATA3};
  var D = DS[lvl || getLevel()] || window.DATA;
  var S = (D && D.subjects) || window.DATA.subjects;
  var h = '<option value="">— Choisir —</option>';
  for(var i=0;i<S.length;i++){
    if(!S[i].ready) continue;
    h += '<option value="' + S[i].id + '"' + (S[i].id === sel ? ' selected' : '') + '>' + esc(S[i].name) + '</option>';
  }
  return h;
}
function obMascot(){
  var OBQ = {1:'Comment t\'appelles-tu ?', 2:'Tu t\'identifies comment ?', 3:'En quelle classe es-tu ?', 4:'C\'est quoi ta moyenne actuelle ?', 5:'Et ta moyenne cible ?', 6:'Tes 2 matières préférées ?', 7:'Les 2 matières à améliorer ?', 8:'Ton compte parent', 9:'Dernière étape !'};
  return '<div class="ob-mascot"><img src="logo-robot.svg?v=2" alt="Révi"><div class="ob-bubble">' + (OBQ[OB.step] || '') + '</div></div>';
}
function renderOnboarding(){
  window.scrollTo(0,0);
  var h = '<div class="ob-wrap">' + obDots() + obMascot() + '<div class="ob-body">';
  if(OB.step > 1 && OB.step < 9) h += '<button class="btn sec ob-back" onclick="obBack()">← Retour</button>';
  if(OB.step === 1){
    h += '<div class="prof-line" style="align-items:flex-start"><div id="pf-preview">' +
      '<span class="avatar av-txt" style="width:56px;height:56px;line-height:56px;font-size:24px">?</span></div>' +
      '<div style="flex:1"><input type="text" id="pf-name" placeholder="Ton prénom ou pseudo" style="width:100%">' +
      '<p class="s" style="margin:.6rem 0 .2rem">Choisis ton avatar :</p>' +
      '<div id="pf-avatars" style="display:grid;grid-template-columns:repeat(4,1fr);gap:.45rem;margin:.2rem 0 .5rem">' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🐶" onclick="pickAvatar(this)">🐶</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🐱" onclick="pickAvatar(this)">🐱</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🦊" onclick="pickAvatar(this)">🦊</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🐼" onclick="pickAvatar(this)">🐼</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🦁" onclick="pickAvatar(this)">🦁</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🐯" onclick="pickAvatar(this)">🐯</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🐨" onclick="pickAvatar(this)">🐨</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🐸" onclick="pickAvatar(this)">🐸</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🦉" onclick="pickAvatar(this)">🦉</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🐙" onclick="pickAvatar(this)">🐙</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🦄" onclick="pickAvatar(this)">🦄</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🦋" onclick="pickAvatar(this)">🦋</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🐢" onclick="pickAvatar(this)">🐢</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="🤖" onclick="pickAvatar(this)">🤖</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="👻" onclick="pickAvatar(this)">👻</button>' +
      '<button type="button" class="btn sec" style="padding:.35rem 0;font-size:1.3rem;line-height:1;text-align:center" data-e="⚽" onclick="pickAvatar(this)">⚽</button>' +
      '</div>' +
      '<p class="s" id="pf-cap-q"></p>' +
      '<input type="text" id="pf-cap-in" inputmode="numeric" placeholder="Ta réponse" style="width:100%"></div></div>' +
      '<p id="pf-msg" class="fb"></p>' +
      '<button class="btn ob-go" onclick="obNext()">Continuer</button>';
  } else if(OB.step === 2){
    var G = [['f','Féminin','☀️'],['m','Masculin','🌙'],['nb','Non-binaire','❤️'],['x','Préfère ne pas le dire','✖']];
    for(var gi=0; gi<G.length; gi++){
      var sel = OB.gender === G[gi][0];
      h += '<button class="btn' + (sel ? '' : ' sec') + ' ob-opt"' + (sel ? ' style="outline:3px solid var(--primary)"' : '') + ' onclick="obGender(\'' + G[gi][0] + '\')">' + G[gi][2] + ' ' + G[gi][1] + (sel ? ' ✅' : '') + '</button>';
    }
    h += '<p id="pf-msg" class="fb"></p>' +
      '<button class="btn ob-go" onclick="obNext()">Continuer</button>';
  } else if(OB.step === 3){
    var LV = [['3','3e'],['4','4e'],['5','5e'],['6','6e'],['cm2','CM2']];
    var bLeft = Math.max(0, Math.ceil((new Date('2027-06-25') - new Date()) / 86400000));
    for(var li=0; li<LV.length; li++){
      var lvBadge = (LV[li][0] === '3') ? ' <span class="badge on">🎯 Brevet — J-' + bLeft + '</span>' : '';
      h += '<button class="btn' + (OB.lvl === LV[li][0] ? '' : ' sec') + ' ob-opt"' + (OB.lvl === LV[li][0] ? ' style="outline:3px solid var(--primary)"' : '') + ' onclick="obLvl(\'' + LV[li][0] + '\')">' + LV[li][1] + lvBadge + '</button>';
    }
    h += '<p id="pf-msg" class="fb"></p>';
  } else if(OB.step === 4){
    h += '<select id="ob-moy" class="ob-field" style="width:100%">' + obMoyOptions(OB.moy || 12) + '</select>' +
      '<p id="pf-msg" class="fb"></p>' +
      '<button class="btn ob-go" onclick="obNext()">Continuer</button>';
  } else if(OB.step === 5){
    h += '<select id="ob-goal" class="ob-field" style="width:100%" onchange="obGoalUpd()">' + obMoyOptions(OB.goal || ((OB.moy || 12) + 2), OB.moy || 12) + '</select>' +
      '<div id="ob-goal-recap" class="fb info show"></div>' +
      '<p id="pf-msg" class="fb"></p>' +
      '<button class="btn ob-go" onclick="obNext()">Continuer</button>';
  } else if(OB.step === 6){
    h += '<div class="ob-grid">' + obSubjGrid(OB.fav || [], 'Fav') + '</div>';
    h += '<p id="pf-msg" class="fb"></p>' +
      '<button class="btn ob-go" onclick="obNext()">Continuer</button>';
  } else if(OB.step === 7){
    h += '<div class="ob-grid">' + obSubjGrid(OB.weak || [], 'Weak') + '</div>';
    h += '<div id="ob-plan" class="fb info show"></div>' +
      '<p id="pf-msg" class="fb"></p>' +
      '<button class="btn ob-go" onclick="obNext()">Continuer</button>';
  } else if(OB.step === 8){
    h += '<input type="email" id="ob-email" class="ob-field" placeholder="Email du parent" style="width:100%">' +
      '<input type="password" id="ob-pass" class="ob-field" placeholder="Mot de passe (8 caractères min.)" style="width:100%">' +
      '<input type="password" id="ob-parent" class="ob-field" placeholder="Code parental (R5-6667)" style="width:100%">' +
      '<p class="s">Un email = un enfant. Le compte parent sauvegarde la progression et gère les achats.</p>' +
      '<p id="pf-msg" class="fb"></p>' +
      '<button class="btn ob-go" onclick="obFinish()">Créer mon compte</button>';
  } else {
    h += '<div class="ob-sell">✅ Compte créé ! Pendant la bêta, tout Révi est <b>débloqué</b> : quizz, Révi Créatif, Lecture adaptée, sans limite.</div>' +
      '<div class="ob-sell">🎁 20 Révi points offerts pour démarrer.</div>' +
      '<button class="btn ob-go" onclick="obDoneFree()">Commencer à réviser</button>';
  }
  h += '</div></div>';
  app().innerHTML = h;
  if(OB.step === 1) window.newCaptcha();
  if(OB.step === 5) window.obGoalUpd();
  if(OB.step === 7) window.obPlanUpd();
}
window.obNext = function(){
  var msg = $('pf-msg');
  if(OB.step === 1){
    var name = ($('pf-name').value || '').trim();
    if(!name){ msg.className = 'fb bad show'; msg.innerHTML = 'Choisis un nom.'; return; }
    var cap = parseInt($('pf-cap-in').value, 10);
    if(cap !== capA + capB){
      msg.className = 'fb bad show';
      msg.innerHTML = 'Vérification humaine ratée. Nouvelle question.';
      $('pf-cap-in').value = '';
      window.newCaptcha();
      return;
    }
    var l = loadProfiles();
    for(var i=0;i<l.length;i++){
      if(l[i].name.toLowerCase() === name.toLowerCase()){
        msg.className = 'fb bad show'; msg.innerHTML = 'Ce nom existe déjà.'; return;
      }
    }
    OB.name = name;
  } else if(OB.step === 4){
    OB.moy = parseInt(($('ob-moy')||{}).value || '12', 10);
  } else if(OB.step === 5){
    OB.goal = parseInt(($('ob-goal')||{}).value || '0', 10);
    if(OB.goal < (OB.moy || 12)){ msg.className = 'fb bad show'; msg.innerHTML = 'Ta cible doit être au moins égale à ta moyenne actuelle.'; return; }
  } else if(OB.step === 6){
    var uniq6 = {}, n6 = 0;
    for(var f=0; f<OB.fav.length; f++){ if(OB.fav[f] && !uniq6[OB.fav[f]]){ uniq6[OB.fav[f]] = 1; n6++; } }
    if(n6 === 0){ msg.className = 'fb bad show'; msg.innerHTML = 'Choisis au moins une matière préférée.'; return; }
  } else if(OB.step === 7){
    var w7 = (OB.weak || []).filter(function(x){ return x; });
    if(!w7.length){ msg.className = 'fb bad show'; msg.innerHTML = 'Choisis au moins une matière à améliorer.'; return; }
  }
  OB.step++;
  renderOnboarding();
};
window.obBack = function(){ if(OB.step > 1) OB.step--; renderOnboarding(); };
window.obGender = function(g){ OB.gender = g; renderOnboarding(); };
window.obLvl = function(l){ OB.lvl = l; OB.step = 4; renderOnboarding(); };
window.obDoneFree = function(){ location.hash = '#/'; route(); };
function obMoyOptions(sel, min){
  var h = '';
  for(var v=(min || 5); v<=20; v++) h += '<option value="' + v + '"' + (v === sel ? ' selected' : '') + '>' + v + ' / 20</option>';
  return h;
}
var OB_ICONS = {francais:'✍️', maths:'🧮', histgeo:'🏛️', svt:'🧬', pc:'⚗️', anglais:'🇬🇧', espagnol:'🇪🇸', all:'🇩🇪', lat:'📜'};
function obSubjGrid(sel, kind){
  var S = [['francais','Français'],['maths','Mathématiques'],['histgeo','Histoire-géo'],['svt','SVT'],['pc','Physique-chimie'],['anglais','Anglais'],['espagnol','Espagnol'],['all','Allemand'],['lat','Latin']];
  var h = '';
  for(var i=0;i<S.length;i++){
    var on = sel.indexOf(S[i][0]) !== -1;
    h += '<button class="ob-cell' + (on ? ' on' : '') + '" onclick="obSubjToggle(\'' + kind + '\',\'' + S[i][0] + '\')"><span class="ob-ic">' + (OB_ICONS[S[i][0]] || '📘') + '</span><span>' + S[i][1] + '</span></button>';
  }
  return h;
}
window.obSubjToggle = function(kind, id){
  var arr = (kind === 'Fav') ? OB.fav : OB.weak;
  var idx = arr.indexOf(id);
  if(idx === -1){ arr.push(id); if(arr.length > 2) arr.shift(); }
  else arr.splice(idx, 1);
  renderOnboarding();
};
window.obAuthMsg = function(){
  alert('La connexion Apple / Google arrive bientôt. En attendant, utilise « Autres méthodes » : crée ton compte avec l\'email d\'un parent.');
};
function evalsKey(){ return 'revi5-evals-' + (getActiveId() || 'x'); }
function loadEvals(){ try { return JSON.parse(localStorage.getItem(evalsKey()) || '[]'); } catch(e){ return []; } }
function saveEvals(l){ try { localStorage.setItem(evalsKey(), JSON.stringify(l)); } catch(e){} }
function isoLocal(ts){ var d = new Date(ts); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function evalSessions(dv){
  /* Derniere revision la veille du jour J : les sessions s'etalent sur J-1 au plus tard. */
  var today = new Date(); today.setHours(0,0,0,0);
  var exam = new Date(dv + 'T00:00:00');
  if(isNaN(exam.getTime())) return [];
  var days = Math.round((exam - today) / 86400000); /* jours restants avant l'eval */
  if(days < 1) return []; /* eval aujourd'hui ou passee : aucun retro-planning */
  var n = Math.min(7, days), out = [];
  for(var i=0;i<n;i++){
    var off = (n === 1) ? (days - 1) : Math.round(i * (days - 1) / (n - 1)); /* de 0 (aujourd'hui) a days-1 (la veille) */
    var dd = isoLocal(today.getTime() + off * 86400000);
    var diff = n === 1 ? 10 : Math.round(2 + 8 * i / (n - 1));
    out.push({ d: dd, diff: Math.max(2, Math.min(10, diff)), done: false });
  }
  return out;
}
function evalUpcoming(){ var l = loadEvals(), up = []; for(var i=0;i<l.length;i++){ if(new Date(l[i].date + 'T23:59:59') >= new Date()) up.push(l[i]); } return up; }
function renderEval(){
  var h = '<h1>Mes évals</h1>' +
    '<p style="margin:.3rem 0"><a class="btn" href="#/eval/new" style="display:inline-block;text-decoration:none;width:100%">➕ Créer une éval</a></p>';
  var plans = evalUpcoming();
  if(!plans.length) h += '<section class="exo"><p class="s" style="text-align:center">Aucune éval pour l\'instant. Crée ta première éval !</p></section>';
  for(var p=0;p<plans.length;p++){
    var done = 0;
    for(var s=0;s<plans[p].sessions.length;s++){ if(plans[p].sessions[s].done) done++; }
    var badge = (done >= plans[p].sessions.length) ? 'Terminée ✅' : (done + '/' + plans[p].sessions.length + ' étapes');
    h += '<a class="mod" href="#/eval/view/' + plans[p].id + '" style="text-decoration:none">' +
      '<span class="ic" style="background:#f59e0b">📚</span><span><span class="mt">' + esc(plans[p].title) + '</span><br><span class="md">' + esc(subjName(plans[p].subj)) + ' · ' + plans[p].date + '</span></span>' +
      '<span style="margin-left:auto;align-self:center;background:#f59e0b;color:#fff;border-radius:999px;padding:.2rem .6rem;font-size:.8rem;white-space:nowrap">' + badge + '</span></a>';
  }
  app().innerHTML = h;
}
function renderEvalNew(){
  window.EV = window.EV || {};
  var h = '<a class="back" href="#/eval">← Mes évals</a><h1>Créer une éval</h1>' +
    '<section class="exo"><h2>📅 Nouvelle éval</h2>';
  if(!window.EV.date){
    h += '<p class="s" style="text-align:center">Étape 1/3 — C\'est pour quand ?</p>' +
      '<p style="text-align:center"><input type="date" id="ev-date" class="ob-field" style="width:50%" onchange="evalPreview()"></p>' +
      '<div id="ev-preview"></div>' +
      '<p id="ev-msg" class="fb"></p>' +
      '<button class="btn ob-go" onclick="evalDateNext()">Continuer</button>';
  } else {
    h += '<p class="s" style="text-align:center">Étape 2/3 — Éval le <b>' + esc(window.EV.date) + '</b>. Dans quelle matière ?</p><div class="ob-grid">';
    var S = window.DATA.subjects;
    for(var i=0;i<S.length;i++){
      if(!S[i].ready) continue;
      h += '<a class="ob-cell" href="#/eval/' + S[i].id + '"><span class="ob-ic">' + (OB_ICONS[S[i].id] || '📘') + '</span><span>' + esc(S[i].name) + '</span></a>';
    }
    h += '</div>' +
      '<p style="text-align:center"><button class="linklike" onclick="window.EV = {}; renderEvalNew();">← Changer la date</button></p>';
  }
  h += '</section>';
  app().innerHTML = h;
  if(!window.EV.date){ var d = $('ev-date'); if(d) d.min = isoLocal(Date.now()); }
}
function renderEvalView(id){
  var l = loadEvals(), pl = null;
  for(var i=0;i<l.length;i++){ if(String(l[i].id) === String(id)) pl = l[i]; }
  if(!pl){ renderEval(); return; }
  var done = 0, nextS = -1;
  for(var s=0;s<pl.sessions.length;s++){ if(pl.sessions[s].done) done++; else if(nextS < 0) nextS = s; }
  var h = '<a class="back" href="#/eval">← Mes évals</a><h1>' + esc(pl.title) + '</h1>' +
    '<div class="pbar"><span style="width:' + (pl.sessions.length ? Math.round(done / pl.sessions.length * 100) : 0) + '%"></span></div>' +
    '<p class="s">' + done + ' / ' + pl.sessions.length + ' étapes faites</p>';
  var STPT = ['📚 Découverte du cours', '✏️ Première révision', '🧠 Entraînement', '💪 Consolidation', '🚀 Approfondissement', '🎮 Mise en situation', '📝 Épreuve blanche', '🏁 Dernière révision'];
  h += '<div style="border-left:3px dashed #cbd5e1;margin:.6rem 0 .6rem 22px;padding-left:20px">';
  for(var s2=0; s2<pl.sessions.length; s2++){
    var ss = pl.sessions[s2];
    var cur = (s2 === nextS);
    var circle = ss.done ? '✅' : (cur ? '🎯' : '🔒');
    var op = (ss.done || cur) ? '' : 'opacity:.5;';
    h += '<div style="display:flex;align-items:center;gap:.8rem;margin:.7rem 0;' + op + '">' +
      '<span style="width:44px;height:44px;border-radius:50%;background:' + (ss.done ? '#dcfce7' : (cur ? '#dbeafe' : '#f3f4f6')) + ';display:inline-flex;align-items:center;justify-content:center;font-size:1.25rem;flex:0 0 44px">' + circle + '</span>' +
      '<div style="flex:1"><b>Étape ' + (s2 + 1) + ' — ' + STPT[Math.min(s2, STPT.length - 1)] + '</b><br><span class="s" style="font-size:.85rem">' + (ss.done ? 'Réussie ✨' : (cur ? 'À faire maintenant' : '🔒 Termine l\'étape ' + s2 + ' d\'abord')) + '</span></div>' +
      (cur ? '<button class="btn" style="flex:0 0 auto;white-space:nowrap;font-size:.9rem;padding:.5rem .9rem" onclick="evalSession(' + pl.id + ',' + s2 + ')">' + (s2 === 0 ? 'Commence ici' : 'Passer à cette étape') + '</button>' : '') +
      '</div>';
  }
  h += '</div>';
  if(nextS < 0) h += '<p class="fb ok show">✅ Éval terminée !</p>';
  h += '<p style="text-align:center"><button class="linklike" onclick="evalDel(' + pl.id + ')">Supprimer cette éval</button></p>';
  app().innerHTML = h;
}
function renderEvalSubj(sid){
  var M = window.DATA.modules && window.DATA.modules[sid];
  var h = '<a class="back" href="#/eval">← Changer la matière</a><h1>Préparer une éval</h1><p class="s" style="text-align:center">Étape 3/3 — Éval le <b>' + esc((window.EV && window.EV.date) || '…') + '</b> : choisis le thème :</p>';
  if(M && M.length){
    for(var i=0;i<M.length;i++){
      h += '<a class="mod" href="#/eval/' + sid + '/' + M[i].id + '"><span class="ic" style="background:' + M[i].color + '">' + M[i].ic + '</span><span><span class="mt">' + M[i].title + '</span><br><span class="md">' + M[i].desc + '</span></span></a>';
    }
  } else { h += '<p class="s" style="text-align:center">Aucun sujet disponible dans cette matière pour l\'instant.</p>'; }
  app().innerHTML = h;
}
/* ---- Quizz libre : matiere + difficulte 0-10, questions piochees dans les cours ---- */
window.QZ = { subj: '', diff: 5 };
function subjName(id){ var S = window.DATA.subjects; for(var i=0;i<S.length;i++){ if(S[i].id === id) return S[i].name; } return id; }
function renderQuizzMaker(){
  var h = '<a class="back" href="#/">← Accueil</a><h1 class="banner">Faire un quizz</h1>';
  h += '<section class="exo"><h2>Choisis ta matière</h2><div class="ob-grid">';
  var S = window.DATA.subjects, any = false;
  for(var i=0;i<S.length;i++){
    if(!S[i].ready) continue; any = true;
    var on = window.QZ.subj === S[i].id;
    h += '<button class="ob-cell' + (on ? ' on' : '') + '" onclick="qzSubj(\'' + S[i].id + '\')"><span class="ob-ic">' + (OB_ICONS[S[i].id] || '📘') + '</span><span>' + esc(S[i].name) + '</span></button>';
  }
  h += '</div>';
  if(!any) h += '<p class="s">Aucune matière disponible pour ton niveau.</p>';
  if(window.QZ.subj){
    var M = window.DATA.modules[window.QZ.subj] || [];
    h += '<h2>Sujet du cours</h2><div class="ob-grid">';
    h += '<button class="ob-cell' + (window.QZ.topic ? '' : ' on') + '" onclick="qzTopic(-1)">📚 Tout le programme</button>';
    for(var mi=0; mi<M.length; mi++){ h += '<button class="ob-cell' + (window.QZ.topic === M[mi].title ? ' on' : '') + '" onclick="qzTopic(' + mi + ')">' + esc(M[mi].title) + '</button>'; }
    h += '</div>';
  }
  h += '<h2>Difficulté : <b id="qz-diff-val">' + window.QZ.diff + '</b>/10</h2>' +
    '<input type="range" id="qz-diff" min="0" max="10" value="' + window.QZ.diff + '" style="width:100%" oninput="qzDiff(this.value)">' +
    '<p class="s" id="qz-diff-desc"></p>' +
    '<p id="qz-msg" class="fb"></p>' +
    '<button class="btn ob-go" id="qz-go" onclick="qzStart()">Lancer le quizz</button></section>';
  app().innerHTML = h;
  qzDiff(window.QZ.diff);
}
window.qzSubj = function(id){ window.QZ.subj = id; renderQuizzMaker(); };
window.qzTopic = function(i){
  if(i < 0){ window.QZ.topic = ''; }
  else { var M = window.DATA.modules[window.QZ.subj] || []; window.QZ.topic = (M[i] || {}).title || ''; }
  renderQuizzMaker();
};
window.qzDiff = function(v){
  window.QZ.diff = parseInt(v, 10) || 0;
  var el = $('qz-diff-val'); if(el) el.textContent = window.QZ.diff;
  var d = $('qz-diff-desc');
  if(d){
    var t = ['Très facile — 5 questions courtes', 'Facile — 6 questions', 'Moyen — 7 questions', 'Costaud — 8 questions', 'Difficile — 9 questions', 'Expert — 10 questions'];
    var q = window.QZ.diff <= 2 ? 0 : (window.QZ.diff <= 4 ? 1 : (window.QZ.diff <= 6 ? 2 : (window.QZ.diff <= 7 ? 3 : (window.QZ.diff <= 8 ? 4 : 5))));
    d.textContent = t[q] + ' créées sur mesure par Révi, sur le sujet choisi.';
  }
};
function qzPool(subj){
  var pool = [];
  var mods = window.DATA.modules[subj] || [];
  for(var m=0;m<mods.length;m++){
    var g = window.DATA.generic[mods[m].id]; if(!g) continue;
    for(var l=0;l<g.lists.length;l++){
      if(g.lists[l].type !== 'choice') continue;
      for(var q=0;q<g.lists[l].items.length;q++){
        var it = g.lists[l].items[q];
        if(it.q && it.opts && it.opts.length) pool.push(it);
      }
    }
  }
  return pool;
}
window.qzStart = function(){
  var msg = $('qz-msg');
  if(window.freeBlock('quizz', msg)) return;
  if(!window.QZ.subj){ msg.className = 'fb bad show'; msg.innerHTML = 'Choisis une matière.'; return; }
  if(!window.QZ.topic) window.QZ.topic = '';
  var n = 5 + Math.round(window.QZ.diff / 2);
  var lv = (getActiveProfile() || {}).lvl || getLevel();
  msg.className = 'fb info show'; msg.innerHTML = '<img src="logo-robot.svg?v=2" alt="Révi" style="width:18px;height:18px;border-radius:50%;vertical-align:-3px"> Révi compose…';
  var go = $('qz-go');
  if(go){ go.disabled = true; go.style.opacity = '0.5'; go.textContent = 'Révi compose…'; }
  fetch(API_BASE + '/api/quizz/generate', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ level: lv, subject: window.QZ.subj, topic: window.QZ.topic, difficulty: window.QZ.diff, count: n }) })
    .then(function(r){ return r.json().then(function(j){ return { ok: r.ok, j: j }; }); })
    .then(function(o){
      if(!o.ok || !o.j.items || o.j.items.length < 3) throw new Error(o.j.error || 'Génération impossible');
      window.freeBump('quizz'); window.QZ.items = o.j.items; window.QZ.answers = {}; renderQuizzRun();
    })
    .catch(function(){
      if(go){ go.disabled = false; go.style.opacity = ''; go.textContent = 'Lancer le quizz'; }
      var pool = qzPool(window.QZ.subj);
      if(pool.length < 3){ msg.className = 'fb bad show'; msg.innerHTML = 'Pas assez de questions dans cette matière pour l\'instant.'; return; }
      var rnd = Date.now() >>> 0, picked = [], guard = 0;
      while(picked.length < Math.min(n, pool.length) && guard < 2000){
        guard++;
        rnd = (1103515245 * rnd + 12345) >>> 0;
        var c = pool[rnd % pool.length], dup = false;
        for(var d=0;d<picked.length;d++){ if(picked[d].q === c.q) dup = true; }
        if(!dup) picked.push(c);
      }
      window.freeBump('quizz'); window.QZ.items = picked; window.QZ.answers = {}; renderQuizzRun();
    });
};
function renderQuizzRun(){
  var items = window.QZ.items || [];
  var h = '<button class="btn" style="width:100%" onclick="quizzNext()">Retour</button>';
  window.quizzNext = function(){ location.hash = '#/quizz'; route(); };
  h += '<section class="exo"><p class="s">Difficulté ' + window.QZ.diff + '/10 — ' + items.length + ' questions. Première bonne réponse du jour dans cette matière : +2 Révi points.</p></section>';
  for(var i=0;i<items.length;i++){
    var it = items[i];
    h += '<section class="exo"><p class="q">' + (i+1) + '. ' + esc(it.q) + '</p><div class="choice" id="qz-choice-' + i + '">';
    for(var o=0;o<it.opts.length;o++){
      h += '<button onclick="qzPick(' + i + ',' + o + ')">' + esc(it.opts[o]) + '</button>';
    }
    h += '</div><div class="fb" id="qz-fb-' + i + '"></div></section>';
  }
  h += '<section class="exo" id="qz-score"></section>';
  app().innerHTML = h;
  window.scrollTo(0,0);
}
window.qzPick = function(i, o){
  window.bumpAction();
  var items = window.QZ.items || [], it = items[i];
  if(!it || (window.QZ.answers || {})[i] !== undefined) return;
  window.QZ.answers = window.QZ.answers || {};
  window.QZ.answers[i] = o;
  var wrap = $('qz-choice-' + i), buttons = wrap.querySelectorAll('button');
  for(var b=0;b<buttons.length;b++){ buttons[b].className = (b === it.a) ? 'good' : ''; buttons[b].disabled = true; }
  if(o !== it.a){ buttons[o].className += ' badpick'; }
  var fb = $('qz-fb-' + i);
  fb.className = 'fb ' + (o === it.a ? 'ok' : 'bad');
  fb.innerHTML = (o === it.a ? 'Bravo ! ' : 'Raté — ') + (it.e || '');
  if(o === it.a){
    var isNew = addPoint('quizz' + window.QZ.subj + '.' + todayStr(), 2);
    fb.innerHTML += isNew ? ' +2 Révi points !' : ' Points déjà gagnés aujourd\'hui dans cette matière.';
  }
  var ok = 0, done = 0;
  for(var k=0;k<items.length;k++){
    if(window.QZ.answers[k] !== undefined){ done++; if(window.QZ.answers[k] === items[k].a) ok++; }
  }
  var sc = $('qz-score');
  var wasEval = !!window.QZ.pendingEval;
  sc.innerHTML = '<h2>' + ok + ' / ' + done + ' bonnes réponses</h2>' +
    (done === items.length
      ? '<p>Quizz terminé !</p>' + (wasEval
          ? '<button class="btn" onclick="location.hash = \'#/eval\';">Menu</button>'
          : '<button class="btn" onclick="quizzNext()">Nouveau quizz</button>')
      : '<p class="s">Continue, il reste ' + (items.length - done) + ' question(s).</p>');
  if(done === items.length && wasEval){
    var pe = window.QZ.pendingEval; window.QZ.pendingEval = null;
    var el = loadEvals();
    for(var pei=0;pei<el.length;pei++){ if(String(el[pei].id) === String(pe.id) && el[pei].sessions[pe.idx]){ el[pei].sessions[pe.idx].done = true; break; } }
    saveEvals(el);
    sc.innerHTML += '<p class="fb ok show">✅ Étape de ton éval validée !</p>';
  }
};
function renderEvalPlan(sid, modId){
  var M = window.DATA.modules[sid] || [], m = null;
  for(var i=0;i<M.length;i++){ if(M[i].id === modId) m = M[i]; }
  if(!m){ renderEvalSubj(sid); return; }
  var h = '<a class="back" href="#/eval/' + sid + '">← Changer de sujet</a><h1>Éval : ' + esc(m.title) + '</h1>' +
    '<section class="exo">' +
    ((window.EV && window.EV.date)
      ? '<p class="s">Éval le <b>' + esc(window.EV.date) + '</b></p>' + '<input type="hidden" id="ev-date" value="' + esc(window.EV.date) + '">'
      : '<p class="s">C\'est pour quand ?</p>' + '<p><input type="date" id="ev-date" class="ob-field" style="width:100%" onchange="evalPreview()"></p>') +
    '<p class="s">Rétro-planning enregistré : la difficulté monte à chaque session jusqu\'au jour J.</p>' +
    '<div id="ev-preview"></div>' +
    '<p class="s">Photo du cours : <a class="footer-link" href="#/creatif">📷 Révi Créatif</a> génère une fiche et des exercices depuis ta photo.</p>' +
    '<p id="ev-msg" class="fb"></p>' +
    '<button class="btn ob-go" onclick="evalSave(\'' + sid + '\',\'' + modId + '\')">Enregistrer l\'éval</button></section>';
  app().innerHTML = h;
  var d = $('ev-date');
  if(!window.EV || !window.EV.date){ d.value = isoLocal(Date.now() + 7 * 86400000); }
  d.min = isoLocal(Date.now());
  evalPreview();
}
window.evalDateNext = function(){
  var dv = (($('ev-date') || {}).value || '');
  var msg = $('ev-msg');
  if(!dv){ if(msg){ msg.className = 'fb bad show'; msg.innerHTML = 'Choisis une date.'; } return; }
  window.EV = { date: dv };
  renderEvalNew();
};
window.evalPreview = function(){
  var el = $('ev-preview'); if(!el) return;
  var dv = (($('ev-date') || {}).value || '');
  var sess = evalSessions(dv);
  var h = '';
  var emo = ['🌱','🌿','⭐','🚀','🔥','💪','🏆'];
  for(var i=0;i<sess.length;i++){
    var stars = '';
    for(var s=0;s<sess[i].diff;s++){ stars += '⭐'; }
    h += '<div style="display:flex;align-items:center;gap:.6rem;background:linear-gradient(90deg,#fffbeb,#fff);border:2px solid #f59e0b;border-radius:14px;padding:.5rem .8rem;margin:.35rem 0">' +
      '<span style="font-size:1.7rem">' + emo[Math.min(i, emo.length - 1)] + '</span>' +
      '<div><b>' + sess[i].d + '</b><br><span style="font-size:.85rem">Quizz ' + stars + ' (' + sess[i].diff + '/10)</span></div></div>';
  }
  if(sess.length) h += '<div style="text-align:center;font-size:1.15rem;margin:.5rem 0">🎯 Jour J : ' + dv + ' — tu seras prêt(e) ! 🎉</div>';
  el.innerHTML = h || '<p class="s">Choisis une date après aujourd\'hui.</p>';
};
window.evalSave = function(sid, modId){
  var msg = $('ev-msg');
  var dv = (($('ev-date') || {}).value || '');
  var sess = evalSessions(dv);
  if(!sess.length){ msg.className = 'fb bad show'; msg.innerHTML = 'Choisis une date après aujourd\'hui.'; return; }
  if(window.freeBlock('eval', msg)) return;
  var M = window.DATA.modules[sid] || [], m = null;
  for(var i=0;i<M.length;i++){ if(M[i].id === modId) m = M[i]; }
  var l = loadEvals();
  l.push({ id: Date.now(), subj: sid, mod: modId, title: m ? m.title : modId, date: dv, sessions: sess, created: Date.now() });
  window.freeBump('eval');
  saveEvals(l);
  window.EV = {};
  if(location.hash !== '#/eval'){ location.hash = '#/eval'; } else { renderEval(); }
};
window.evalSession = function(pid, idx){
  var l = loadEvals(), pl = null;
  for(var i=0;i<l.length;i++){ if(String(l[i].id) === String(pid)) pl = l[i]; }
  if(!pl) return;
  var ss = pl.sessions[idx]; if(!ss) return;
  // matière + thème + difficulté enregistrés à la création : quizz lancé directement, sans repasser par la sélection
  window.QZ.subj = pl.subj; window.QZ.diff = ss.diff; window.QZ.topic = pl.title || '';
  window.QZ.pendingEval = { id: pl.id, idx: idx };
  window.QZ.answers = {};
  window.scrollTo(0,0);
  app().innerHTML = '<h1>Faire un quizz</h1><section class="exo"><p class="fb info show"><img src="logo-robot.svg?v=2" alt="Révi" style="width:18px;height:18px;border-radius:50%;vertical-align:-3px"> Révi compose…</p></section>';
  var n = 5 + Math.round(window.QZ.diff / 2);
  var lv = (getActiveProfile() || {}).lvl || getLevel();
  fetch(API_BASE + '/api/quizz/generate', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ level: lv, subject: window.QZ.subj, topic: window.QZ.topic, difficulty: window.QZ.diff, count: n }) })
    .then(function(r){ return r.json().then(function(j){ return { ok: r.ok, j: j }; }); })
    .then(function(o){
      if(!o.ok || !o.j.items || o.j.items.length < 3) throw new Error(o.j.error || 'Génération impossible');
      window.QZ.items = o.j.items; renderQuizzRun();
    })
    .catch(function(){
      var pool = qzPool(window.QZ.subj);
      if(pool.length < 3){ window.QZ.pendingEval = null; renderEvalView(pl.id); return; }
      var rnd = Date.now() >>> 0, picked = [], guard = 0;
      while(picked.length < Math.min(n, pool.length) && guard < 2000){
        guard++;
        rnd = (1103515245 * rnd + 12345) >>> 0;
        var c = pool[rnd % pool.length], dup = false;
        for(var d=0;d<picked.length;d++){ if(picked[d].q === c.q) dup = true; }
        if(!dup) picked.push(c);
      }
      window.QZ.items = picked; renderQuizzRun();
    });
};
window.evalDel = function(pid){
  var l = loadEvals(), out = [];
  for(var i=0;i<l.length;i++){ if(l[i].id !== pid) out.push(l[i]); }
  saveEvals(out);
  renderEval();
};
window.obGoalUpd = function(){
  var moy = OB.moy || 12, goal = parseInt(($('ob-goal')||{}).value || moy, 10);
  var gap = goal - moy, el = $('ob-goal-recap'); if(!el) return;
  var dur = gap <= 0 ? 'l\'objectif est de tenir ce niveau' : (gap <= 1 ? 'comptons 6 à 8 semaines' : (gap <= 2 ? 'comptons un trimestre' : (gap <= 4 ? 'comptons un semestre' : 'comptons l\'année scolaire')));
  el.innerHTML = '📈 De <b>' + moy + '</b> à <b>' + goal + '</b> : +' + gap + ' point' + (gap > 1 ? 's' : '') + '. Pour y arriver, ' + dur + ' avec le quizz du jour (5 min chaque jour) et 1 module par semaine dans tes matières à améliorer.';
};
window.obPlanUpd = function(){
  var el = $('ob-plan'); if(!el) return;
  var w = (OB.weak || []).filter(function(x){ return x; });
  var moy = OB.moy || 12, goal = OB.goal || (moy + 2);
  el.innerHTML = '🎯 De <b>' + moy + '</b> à <b>' + goal + '/20</b> : quizz du jour chaque jour + 1 module par semaine en <b>' + (w.length ? obSubjNames(w) : 'tes matières à améliorer') + '</b>.';
};
window.obFinish = function(){
  var msg = $('pf-msg');
  var email = (($('ob-email')||{}).value || '').trim();
  var pass = ($('ob-pass')||{}).value || '';
  var pc = ($('ob-parent')||{}).value || '';
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ msg.className = 'fb bad show'; msg.innerHTML = 'Email invalide.'; return; }
  if(pass.length < 8){ msg.className = 'fb bad show'; msg.innerHTML = 'Mot de passe : 8 caractères minimum.'; return; }
  if(!pc){ msg.className = 'fb bad show'; msg.innerHTML = 'Saisis le code parental.'; return; }
  msg.className = 'fb info show'; msg.innerHTML = '<img src="logo-robot.svg?v=2" alt="Révi" style="width:18px;height:18px;border-radius:50%;vertical-align:-3px"> Révi crée ton compte…';
  fetch(API_BASE + '/api/auth/register', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: email, password: pass, parentCode: pc, profileName: OB.name }) })
    .then(function(r){ return r.json().then(function(j){ return { ok: r.ok, j: j }; }); })
    .then(function(o){
      if(!o.ok) throw new Error(o.j.error || 'Erreur');
      if(o.j.refreshToken) localStorage.setItem('revi5-refresh', o.j.refreshToken);
      window.__acctOK = true;
      var sp = (o.j.profiles || [])[0];
      var pid = o.j.profileId ? String(o.j.profileId) : ((sp && sp.id) ? String(sp.id) : String(Date.now()) + Math.floor(Math.random()*999));
      var l = loadProfiles();
      var p = { id: pid, name: OB.name, photo: window._pfPhoto || '', code: (o.j.profileCode) ? String(o.j.profileCode) : ((sp && sp.code) ? String(sp.code) : genCode()), fav: OB.fav, weak: OB.weak, gender: OB.gender || '', moy: OB.moy || 0, goal: OB.goal || 0, lvl: OB.lvl || 'cm2', created: Date.now() };
      l.push(p); saveProfiles(l); setActive(p.id);
    try { var s0 = loadScore(); if(s0['beta-start'] === undefined){ s0['beta-start'] = 20; saveScore(s0); } } catch(e){} /* Bêta : 20 points offerts */
      window.setBg();
      try { localStorage.setItem(LEVEL_KEY, p.lvl); } catch(e){}
      try { /* Bêta : applique immédiatement le niveau choisi (le swap window.DATA ne se fait qu'au chargement sinon -> profil 5e bloqué en CM2) */
        var lvx = p.lvl || '5';
        if(window.DATA5 === undefined) window.DATA5 = window.DATA;
        if(lvx === '4' && window.DATA4){ window.DATA = window.DATA4; }
        else if(lvx === '6' && window.DATA6){ window.DATA = window.DATA6; }
        else if(lvx === '3' && window.DATA3){ window.DATA = window.DATA3; }
        else if(lvx === 'daron' && window.DATAD){ window.DATA = window.DATAD; }
        else if(lvx === 'cm2' && window.DATACM2){ window.DATA = window.DATACM2; }
        else { window.DATA = window.DATA5; }
      } catch(e){}
      window.refreshDrawer && window.refreshDrawer();
      window._pfPhoto = '';
      OB.step = 9;
      renderOnboarding();
    })
    .catch(function(e){ msg.className = 'fb bad show'; msg.innerHTML = '❌ ' + e.message; });
};
window.deleteProfile = function(id){
  askPin(function(ok, err){
    if(!ok){ alert(err || 'Annulé.'); return; }
    reallyDeleteProfile(id);
  });
};
function reallyDeleteProfile(id){
  var l = loadProfiles();
  var out = [];
  for(var i=0;i<l.length;i++){ if(String(l[i].id) !== String(id)) out.push(l[i]); }
  saveProfiles(out);
  try {
    localStorage.removeItem('revi5-progress-' + id);
    localStorage.removeItem('revi5-actions-' + id);
    localStorage.removeItem('revi5-custom-mods-v1-' + id);
    localStorage.removeItem('revi5-photo-' + id);
  } catch(e){}
  if(getActiveId() === id) setActive('');
  refreshChip();
  route();
};
window.selectProfile = function(id){
  var _oldLvl = getLevel();
  setActive(id);
  window.refreshDrawer && window.refreshDrawer();
  window.setBg && window.setBg();
  var l = loadProfiles(); for(var i=0;i<l.length;i++){ if(l[i].id===id && l[i].lvl){ try{ localStorage.setItem(LEVEL_KEY, l[i].lvl); }catch(e){} break; } }
  if(getLevel() !== _oldLvl){ location.reload(); return; }
  location.hash = '#/'; route();
};
window.logoutProfile = function(){
  setActive('');
  window.refreshDrawer && window.refreshDrawer();
  window.setBg && window.setBg();
  refreshChip();
  route();
};
function adventNow(){ return new Date(Date.now() + 3600000 - 7 * 3600000); }
function todayStr(){
  var d = adventNow();
  return d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth()+1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2);
}
var MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
window.frenchDate = function(str){
  var p = String(str).split('-');
  return parseInt(p[2], 10) + ' ' + MOIS[parseInt(p[1], 10) - 1];
};
window.adventWindow = function(){
  var d = adventNow();
  var m = d.getUTCMonth() + 1, day = d.getUTCDate();
  return (m === 12 && day >= 1 && day <= 24) ? day : 0;
};
window.dailyItemsFor = function(lv){
  lv = lv || getLevel();
  if(window.DATAVENT && window.DATAVENT[lv] && window.DATAVENT[lv].length) return window.DATAVENT[lv];
  return (window.DATA && window.DATA.daily && window.DATA.daily.items) || [];
};
window.dailyIndex = function(){
  var items = window.dailyItemsFor(getLevel());
  return Math.floor((Date.now() + 3600000 - 7 * 3600000) / 86400000) % Math.max(1, items.length);
};
window.adventLog = function(dateStr, idx, ok){
  try {
    var k = 'revi5-advent-' + (getActiveId() || 'invite');
    var log = {};
    try { log = JSON.parse(localStorage.getItem(k) || '{}'); } catch(e){}
    log[dateStr] = { i: idx, ok: ok ? 1 : 0, mod: (window.dailyItemsFor(getLevel())[idx] || {}).mod || '' };
    localStorage.setItem(k, JSON.stringify(log));
  } catch(e){}
};
window.adventDone = function(){
  try { return JSON.parse(localStorage.getItem('revi5-advent-' + (getActiveId() || 'invite')) || '{}'); } catch(e){ return {}; }
};
var MEDALS = [
  { n:'Œuf', ic:'\u{1F95A}', c:'#9ca3af', at:0 },
  { n:'Jeune', ic:'\u{1F331}', c:'#16a34a', at:1 },
  { n:'Bronze', ic:'\u{1F949}', c:'#b45309', at:9 },
  { n:'Argent', ic:'\u{1F948}', c:'#64748b', at:22 },
  { n:'Or', ic:'\u{1F947}', c:'#d97706', at:42 },
  { n:'Cristal', ic:'\u{1F48E}', c:'#0891b2', at:72 },
  { n:'Élite', ic:'\u{2B50}', c:'#7c3aed', at:115 },
  { n:'Champion', ic:'\u{1F3DF}', c:'#2563eb', at:171 },
  { n:'Maître', ic:'\u{1F3C6}', c:'#dc2626', at:243 },
  { n:'Légende', ic:'\u{1F409}', c:'#0f172a', at:444 }
];
function badgesHtml(pts){
  var cur = 0;
  for(var i=0;i<MEDALS.length;i++){ if(pts >= MEDALS[i].at) cur = i; }
  var h = '';
  for(var j=0;j<MEDALS.length;j++){
    var t = MEDALS[j], got = pts >= t.at;
    h += '<span class="medal' + (got ? ' got' : '') + (j === cur ? ' cur' : '') + '" style="--mc:' + t.c + '">' + t.ic + ' ' + t.n + '</span>';
  }
  var nx = MEDALS[cur + 1];
  h += '<span class="medal-next">' + (nx ? nx.ic + ' Prochaine : ' + nx.n + ' à ' + nx.at + ' Révi points' : '\u{1F409} Légende atteinte !') + '</span>';
  return h;
}
window.dailyPick = function(o){
  window.bumpAction();
  var it = window.dailyItemsFor(getLevel())[window.dailyIndex()];
  var wrap = $('daily-choice');
  var buttons = wrap.querySelectorAll('button');
  var good = it.a === o;
  for(var b=0;b<buttons.length;b++){ buttons[b].className = b === it.a ? 'good' : ''; }
  if(!good){ buttons[o].className += ' badpick'; }
  window.adventLog(todayStr(), window.dailyIndex(), good);
  var fb = $('daily-fb');
  fb.className = 'fb ' + (good ? 'ok' : 'bad');
  if(good){
    var isNew = addPoint('bonus' + getLevel() + '.' + todayStr(), 2);
    fb.innerHTML = isNew ? 'Bravo, fenêtre ouverte : +2 Révi points bonus ! Nouvelle fenêtre demain matin à 7h.' : 'Bonus déjà gagné aujourd’hui.';
  } else {
    for(var w=0;w<buttons.length;w++){ buttons[w].disabled = true; }
    fb.innerHTML = 'Raté, réponse figée — aucun point pour cette fenêtre. ' + it.e + ' Reviens demain à 7h !';
  }
  setTimeout(function(){ route(); }, 3500);
};
/* ---------- Mes Révis : page dédiée (plus une matière sur l'accueil) ---------- */
function renderMesRevis(){
  var h = '<h1 class="banner" style="--bc:#ec4899">MES RÉVIS 📸</h1>';
  var mods = window.DATA.modules.mesrevis || [];
  if(!mods.length){
    h += '<section class="exo"><p>Aucune révi créée pour l’instant. Prends une page de cours en photo depuis <a href="#/creatif">Révi Créatif</a> : Révi génère la fiche et les exercices automatiquement.</p></section>';
  } else {
    for(var i=0;i<mods.length;i++){
      var m = mods[i];
      h += '<a class="mod" href="#/mesrevis/' + m.id + '">' +
        '<span class="ic" style="background:#ec4899">📸</span>' +
        '<span><span class="mt">' + creaText(m.title) + '</span><br><span class="md">' + creaText(m.desc) + '</span></span></a>';
    }
  }
  app().innerHTML = h;
}
/* ---------- Mon quizz du jour : personnalisé avec les matières du profil ---------- */
window.mqDone = function(){ return !!loadScore()['monquizz' + getLevel() + '.' + todayStr()]; };
function mqPool(){
  var p = getActiveProfile(); if(!p) return [];
  var prefs = (p.fav || []).concat(p.weak || []);
  var seen = {}, subjs = [];
  for(var i=0;i<prefs.length;i++){ if(prefs[i] && !seen[prefs[i]]){ seen[prefs[i]] = 1; subjs.push(prefs[i]); } }
  var pool = [];
  for(var s=0;s<subjs.length;s++){
    var mods = window.DATA.modules[subjs[s]] || [];
    for(var m=0;m<mods.length;m++){
      var g = window.DATA.generic[mods[m].id]; if(!g) continue;
      for(var l=0;l<g.lists.length;l++){
        if(g.lists[l].type !== 'choice') continue;
        for(var q=0;q<g.lists[l].items.length;q++){
          var it = g.lists[l].items[q];
          if(it.q && it.opts && it.opts.length) pool.push({ it: it, weak: (p.weak || []).indexOf(subjs[s]) >= 0 });
        }
      }
    }
  }
  return pool;
}
function mqItems(){
  var pool = mqPool(); if(pool.length < 3) return [];
  var rnd = 5381, ds = todayStr() + getLevel();
  for(var i=0;i<ds.length;i++){ rnd = ((rnd << 5) + rnd + ds.charCodeAt(i)) >>> 0; }
  var weak = [], others = [];
  for(var w=0;w<pool.length;w++){ (pool[w].weak ? weak : others).push(pool[w]); }
  var out = [], guard = 0, n = Math.min(5, pool.length);
  while(out.length < n && guard < 600){
    guard++;
    var useWeak = weak.length && (out.length % 2 === 0);
    var src = useWeak ? weak : (others.length ? others : weak);
    rnd = (1103515245 * rnd + 12345) >>> 0;
    var c = src[rnd % src.length], dup = false;
    for(var d=0;d<out.length;d++){ if(out[d].it.q === c.it.q) dup = true; }
    if(!dup) out.push(c);
  }
  return out;
}
function renderMonQuizz(){
  var items = mqItems();
  var h = '<h1 class="banner">Mon quizz du jour</h1>';
  if(!items.length){
    h += '<section class="exo"><p>Il faut un profil avec des matières choisies pour avoir un quizz personnalisé. Va sur <a href="#/profil">Connexion</a> !</p></section>';
    app().innerHTML = h; return;
  }
  h += '<section class="exo"><p class="s">Questions piochées dans tes matières préférées et celles à travailler. Première bonne réponse du jour : +2 Révi points.</p></section>';
  for(var i=0;i<items.length;i++){
    var it = items[i].it;
    h += '<section class="exo"><p class="q">' + (i+1) + '. ' + esc(it.q) + '</p><div class="choice" id="mq-choice-' + i + '">';
    for(var o=0;o<it.opts.length;o++){
      h += '<button' + (window.mqDone() ? ' disabled' : '') + ' onclick="mqPick(' + i + ',' + o + ')">' + esc(it.opts[o]) + '</button>';
    }
    h += '</div><div class="fb" id="mq-fb-' + i + '"></div></section>';
  }
  app().innerHTML = h;
}
window.mqPick = function(i, o){
  window.bumpAction();
  var items = mqItems(), it = items[i] && items[i].it;
  if(!it) return;
  var wrap = $('mq-choice-' + i), buttons = wrap.querySelectorAll('button');
  for(var b=0;b<buttons.length;b++){ buttons[b].className = (b === it.a) ? 'good' : ''; buttons[b].disabled = true; }
  if(o !== it.a){ buttons[o].className += ' badpick'; }
  var fb = $('mq-fb-' + i);
  fb.className = 'fb ' + (o === it.a ? 'ok' : 'bad');
  fb.innerHTML = (o === it.a ? 'Bravo ! ' : 'Raté — ') + (it.e || '');
  if(o === it.a){
    var isNew = addPoint('monquizz' + getLevel() + '.' + todayStr(), 2);
    fb.innerHTML += isNew ? ' +2 Révi points !' : ' Points déjà gagnés aujourd’hui.';
  }
};
function home(){
  var g = noteGlobale();
  var pct = Math.round(g.pts / g.total * 100);
  var p = getActiveProfile();
  var h = '<section class="hero"><span class="hero-tag">PRÉQUELL — NOUVELLES QUÊTES</span><h1>Bienvenue sur Révi</h1>' +
    '<p>Ta nouvelle appli de révisions !!<br>Choisis ta classe ici <svg viewBox=\"0 0 24 24\" width=\"20\" height=\"20\" aria-hidden=\"true\" style=\"vertical-align:middle\"><circle cx=\"5\" cy=\"5\" r=\"2.2\" fill=\"#fff\"/><circle cx=\"5\" cy=\"12\" r=\"2.2\" fill=\"#fff\"/><circle cx=\"5\" cy=\"19\" r=\"2.2\" fill=\"#fff\"/><path d=\"M10.5 5h10M10.5 12h10M10.5 19h10\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg><br>1 bonne réponse = 1 min de temps de jeu gagné.</p></section>';
  var _am = getActiveProfile();
  if(_am){
    h += '<section class="exo menu-today"><h2>On fait quoi aujourd\'hui, ' + esc(_am.name) + ' ?</h2>' +
      '<div class="ob-grid">' +
      '<a class="ob-cell" href="#/quizz"><span class="ob-ic">🎮</span><span>Faire un quizz</span></a>' +
      '<a class="ob-cell" href="#/mesrevis"><span class="ob-ic">📸</span><span>Mes Révis</span></a>' +
      '<a class="ob-cell" href="#/eval"><span class="ob-ic">📅</span><span>Préparer une éval</span></a>' +
      '</div></section>';
  var _evs = evalUpcoming();
  if(_evs.length){
    var _dmin = null;
    for(var _e=0;_e<_evs.length;_e++){ var _dd = Math.ceil((new Date(_evs[_e].date + 'T23:59:59') - new Date()) / 86400000); if(_dmin === null || _dd < _dmin) _dmin = _dd; }
    h += '<p style="text-align:center;margin:.4rem 0"><a class="btn sec" href="#/eval" style="display:inline-block;text-decoration:none;width:100%">📅 ' + _evs.length + ' éval' + (_evs.length > 1 ? 's' : '') + ' à venir — prochaine dans ' + _dmin + ' jour' + (_dmin > 1 ? 's' : '') + '</a></p>';
  }
  }
  var _pq = getActiveProfile();
  if(_pq && (((_pq.fav || []).filter(Boolean).length) || ((_pq.weak || []).filter(Boolean).length))){
    h += '<p style="text-align:center; margin:.6rem 0"><a class="btn sec" href="#/monquizz" style="display:inline-block; text-decoration:none; width:100%; background:#fff; border:1.5px solid var(--primary); color:#1e1e1e">🎯 Mon quizz du jour — tes matières' + (window.mqDone() ? ' (déjà gagné aujourd’hui)' : '') + '</a></p>';
  }
  h += '<section class="exo"><h2>Ma progression</h2>' +
    '<div class="pbar"><span style="width:' + pct + '%"></span></div>' +
    (function(){ var L = levelInfo(g.pts); return '<p class="score"><b>Niveau ' + L.level + ' — ' + L.rank.t + '</b> · ' + g.pts + ' / ' + g.total + ' Révi points</p>'; })() +
    '<p style="text-align:center; margin:.3rem 0 0"><a class="footer-link" href="#/certificat">🎓 Certificat d\'Études — tous les détails</a></p></section>';
  var _now = new Date();
  var _adLog = window.adventDone ? window.adventDone() : null;
  var _advPlayed = !!loadScore()['bonus' + getLevel() + '.' + todayStr()] || (!!_adLog && !!_adLog[todayStr()]);
  var _dItems = window.dailyItemsFor(getLevel());
  var advOk = _dItems.length && ((_now.getHours() * 60 + _now.getMinutes()) >= 420) && !_advPlayed;
  h += '<div class="home-banner">';
  if (advOk) h += '<span class="adv-banner">🎁 Calendrier de l’Avent — fenêtre du jour <a href="#/" onclick="goAdvent(); return false">Y accéder</a></span>';
  if (eggAnyLeft()) h += '<span class="egg-banner">🐣 Easter Egg — question bonus surprise, points comptés double ! <a href="#/" onclick="openEgg(); return false">Tenter 🎯</a></span>';
  h += '</div>';
  if(_dItems.length){
    var dIt = _dItems[window.dailyIndex()];
    var dLog0 = window.adventDone();
    var dTried = dLog0 && dLog0[todayStr()];
    var dAlready = !!loadScore()['bonus' + getLevel() + '.' + todayStr()] || !!dTried;
    var aw = window.adventWindow();
    var dLog = window.adventDone();
    var dDone = 0; for(var dkk in dLog){ if(dLog[dkk].ok) dDone++; }
    if(!dAlready) h += '<section class="exo quest" id="daily-quest"><h2><span class="qnew">' + (aw ? 'AVENT !' : 'NOUVELLE QUÊTE !') + '</span>' + (aw ? 'Calendrier de l’Avent — fenêtre n°' + aw : 'Exercice du jour') + ' — ' + frenchDate(todayStr()) + ' — ' + dIt.mod + '</h2>' +
      '<p class="q">' + dIt.q + '</p><div class="choice" id="daily-choice">';
    for(var dq=0; dq<dIt.opts.length; dq++){
      h += '<button' + (dAlready ? ' disabled' : '') + ' onclick="dailyPick(' + dq + ')">' + dIt.opts[dq] + '</button>';
    }
    h += '</div><div class="' + (dAlready ? 'fb info show' : 'fb') + '" id="daily-fb">' + (dAlready ? (dTried && !dTried.ok ? 'Fenêtre jouée aujourd’hui — réponse figée, aucun point. Reviens demain à 7h !' : 'Fenêtre déjà ouverte aujourd’hui — reviens demain à 7h !') : '') + '</div>' +
      '<p style="font-size:.8rem; color:var(--muted)">Aujourd’hui : ' + frenchDate(todayStr()) + '. Nouvelle fenêtre chaque matin à 7h. Réponse juste : +2 Révi points bonus. Quêtes réussies : ' + dDone + '.</p></section>';
  }
  if(getLevel() === '3'){
    var bvLeft = Math.max(0, Math.ceil((new Date('2027-06-25') - new Date()) / 86400000));
    h += '<section class="exo quest"><h2><span class="qnew">BREVET 2027</span>Objectif brevet des collèges — J-' + bvLeft + '</h2>' +
      '<p class="s">Fiches, quiz et IA : tout est là pour viser la mention. Date indicative (juin 2027), à caler sur le calendrier officiel.</p></section>';
  }
  h += '<div class="grid">';
  var S = window.DATA.subjects;
  for(var i=0;i<S.length;i++){
    var s = S[i];
    h += '<a class="card" href="#/' + s.id + '">' +
      '<span class="bar" style="background:' + s.color + '"></span>' +
      '<span class="t">' + s.name + '</span>' +
      '<span class="s">' + (s.ready ? '<span class="badge on">' + window.DATA.modules[s.id].length + ' modules</span>' : '<span class="badge off">Bientôt</span>') + '</span></a>';
  }
  h += '</div>';
  app().innerHTML = h;
  // met à jour la monnaie du bandeau avec celle enregistrée sur le compte connecté
  var hm = $('home-monnaie');
  if(hm && getActiveProfile()){
    var pid0 = getActiveId();
    fetch(API_BASE + '/api/auth/profiles', { credentials: 'include' })
      .then(function(r){ if(!r.ok) throw 0; return r.json(); })
      .then(function(j){
        var pr = (j.profiles || []).filter(function(p){ return p.id === pid0; })[0];
        if(pr && pr.reward) hm.textContent = pr.reward;
      })
      .catch(function(){});
  }
}
function subject(id){
  var S = window.DATA.subjects, subj = null;
  for(var i=0;i<S.length;i++){ if(S[i].id===id) subj=S[i]; }
  if(!subj){ home(); return; }
  var h = '<h1 class="banner" style="--bc:' + subj.color + '">' + subj.name.toUpperCase() + '</h1>';
  if(subj.ready && window.DATA.modules[id]){
    var M = window.DATA.modules[id];
    for(var j=0;j<M.length;j++){
      var m = M[j];
      var mx = moduleMax(id, m.id), got = 0;
      if(window.DATA.generic && window.DATA.generic[m.id]){
        var L = window.DATA.generic[m.id].lists;
        for(var li=0; li<L.length; li++){ for(var ii=0; ii<L[li].items.length; ii++){ if(loadScore()[genKey(id, m.id, li, ii)]) got++; } }
      }
      var frPts = 0;
      if(id === 'francais'){
        if(m.id === 'discours') frPts = countPoints('fr.discours.');
        else if(m.id === 'conjugaison') frPts = countPoints('fr.conj.') + countPoints('fr.trainer.');
      }
      if(!got && frPts) got = frPts;
      else if(frPts && got) got = got + frPts;
      var tot = mx || 1;
      var lab = got + '/' + tot + (got >= tot && tot > 1 ? ' — tout est fait !' : (got > 0 && got < tot ? '' : ''));
      h += '<a class="mod" href="#/' + id + '/' + m.id + '">' +
        '<span class="ic" style="background:' + m.color + '">' + m.ic + '</span>' +
        '<span><span class="mt">' + m.title + '</span><br><span class="md">' + m.desc + '</span></span>' +
        '<span class="mod-prog' + (got >= tot && mx > 1 ? ' done' : (got > 0 ? ' half' : '')) + '">' + lab + '</span></a>';
    }
  } else {
    h += '<div class="soon"><p><b>' + subj.name + '</b></p><p>Les modules de cette matière arrivent bientôt.</p></div>';
  }
  app().innerHTML = h;
}
var currentModule = null;
function modulePage(subj, modId){
  var M = window.DATA.modules[subj], m = null;
  for(var i=0;i<M.length;i++){ if(M[i].id===modId) m=M[i]; }
  if(!m){ home(); return; }
  currentModule = m;
  var max = moduleMax(subj, modId);
  var pts = countPoints('g.' + subj + '.' + modId + '.');
  if(subj === 'francais'){
    if(modId === 'discours') pts += countPoints('fr.discours.');
    else pts += countPoints('fr.conj.') + countPoints('fr.trainer.');
  }
  var h = '<a class="back" href="#/' + subj + '">← ' + m.title + '</a>' +
    '<h1 class="banner" style="--bc:' + m.color + '">' + m.title.toUpperCase() + '</h1>' +
    '<p class="score">' + pts + ' / ' + max + ' Révi points gagnés dans ce module</p>' +
    '<div class="tabs"><button id="tab-cours" class="act" onclick="showTab(\'cours\')">Cours</button>' +
    '<button id="tab-exos" onclick="showTab(\'exos\')">Exercices</button></div>' +
    '<div id="view-cours"></div><div id="view-exos" style="display:none"></div>';
  app().innerHTML = h;
  $('view-cours').innerHTML = '<section class="lesson">' +
    window.DATA.fiches[modId].join('') +
    '<details class="big"><summary>📖 Cours détaillé</summary><div>' +
    window.DATA.lessons[modId].join('') +
    '</div></details></section>';
  renderExos(subj, modId);
  if(window.__eval){ window.__eval = false; window.showTab('exos'); }
}
window.showTab = function(t){
  $('tab-cours').className = t==='cours' ? 'act' : '';
  $('tab-exos').className = t==='exos' ? 'act' : '';
  $('view-cours').style.display = t==='cours' ? 'block' : 'none';
  $('view-exos').style.display = t==='exos' ? 'block' : 'none';
};
function exoCard(title, inner){
  return '<section class="exo"><h2>' + title + '</h2>' + inner + '</section>';
}
function transformExo(key, title){
  var list = window.DATA.exos.discours[key];
  var h = '<p class="score" id="sc-' + key + '">0 / ' + list.length + ' réussies</p>';
  for(var i=0;i<list.length;i++){
    var it = list[i];
    h += '<div class="exo" style="box-shadow:none; border:1.5px solid #e2e8f0; margin:.5rem 0">' +
      '<p class="q">' + (i+1) + '. ' + it.q + '</p>' +
      '<div class="row"><input type="text" id="' + key + '-in-' + i + '" placeholder="Écris la phrase transformée">' +
      '<button class="btn" id="' + key + '-btn-' + i + '" onclick="checkTransform(\'' + key + '\',' + i + ')">Vérifier</button></div>' +
      '<div class="fb" id="' + key + '-fb-' + i + '"></div>' +
      '<p style="margin:.4rem 0 0"><button class="btn sec" onclick="revealTransform(\'' + key + '\',' + i + ')">Indice + correction</button></p></div>';
  }
  return exoCard(title, h);
}
window.checkTransform = function(key, i){
  window.bumpAction();
  var it = window.DATA.exos.discours[key][i];
  var v = $(key + '-in-' + i).value;
  var fb = $(key + '-fb-' + i);
  var ok = match(v, it);
  fb.className = 'fb ' + (ok ? 'ok' : 'bad');
  if(ok){
    var isNew = addPoint('fr.discours.' + key + '.' + i);
    fb.innerHTML = 'Bravo, c’est exactement ça !' + (isNew ? ' +1 Révi point (+1 min de jeu)' : '');
  } else if(norm(v)){
    fb.innerHTML = 'Raté, réponse figée. Vérifie : mots de liaison, pronoms, temps, indicateurs de temps et de lieu.';
  } else {
    fb.innerHTML = 'Écris la phrase transformée puis valide.';
    updateScore(key); return;
  }
  var inpT = $(key + '-in-' + i), btnT = $(key + '-btn-' + i);
  if(inpT) inpT.readOnly = true;
  if(btnT) btnT.disabled = true;
  updateScore(key);
};
window.revealTransform = function(key, i){
  var it = window.DATA.exos.discours[key][i];
  var fb = $(key + '-fb-' + i);
  fb.className = 'fb info';
  fb.innerHTML = '<b>Indice :</b> ' + it.hint + '<br><b>Correction :</b> ' + it.a;
  updateScore(key);
};
function typeExo(){
  var list = window.DATA.exos.discours.type;
  var h = '<p class="score" id="sc-type">0 / ' + list.length + ' réussies</p>' +
    '<p style="font-size:.85rem; color:var(--muted)">Direct, discours direct, le discours direct… toutes les façons de le dire sont acceptées.</p>';
  for(var i=0;i<list.length;i++){
    var it = list[i];
    h += '<div class="exo" style="box-shadow:none; border:1.5px solid #e2e8f0; margin:.5rem 0">' +
      '<p class="q">' + (i+1) + '. ' + it.s + '</p>' +
      '<div class="row"><input type="text" id="type-in-' + i + '" placeholder="direct ou indirect ?">' +
      '<button class="btn" id="type-btn-' + i + '" onclick="checkType(' + i + ')">Vérifier</button></div>' +
      '<div class="fb" id="type-fb-' + i + '"></div></div>';
  }
  return exoCard('Exercice 3 : direct ou indirect ?', h);
}
window.checkType = function(i){
  window.bumpAction();
  var it = window.DATA.exos.discours.type[i];
  var v = $('type-in-' + i).value;
  var fb = $('type-fb-' + i);
  var ok = match(v, it);
  fb.className = 'fb ' + (ok ? 'ok' : 'bad');
  if(ok){
    var isNew = addPoint('fr.discours.type.' + i);
    fb.innerHTML = 'Parfait ! ' + it.e + (isNew ? ' +1 Révi point (+1 min de jeu)' : '');
  } else if(norm(v)){
    fb.innerHTML = 'Raté, réponse figée. Réponse : <b>' + it.a + '</b><br><i>' + it.e + '</i>';
  } else {
    fb.innerHTML = 'Écris « direct » ou « indirect » puis valide.';
    updateScore('type'); return;
  }
  var inpC = $('type-in-' + i), btnC = $('type-btn-' + i);
  if(inpC) inpC.readOnly = true;
  if(btnC) btnC.disabled = true;
  updateScore('type');
};
function updateScore(key){
  var list = window.DATA.exos.discours[key], done = 0;
  for(var i=0;i<list.length;i++){
    var fb = $(key + '-fb-' + i);
    if(fb && fb.className.indexOf('ok') >= 0) done++;
  }
  $('sc-' + key).innerHTML = done + ' / ' + list.length + ' réussies' + (done===list.length ? ' — parfait !' : '');
}
function renderExos(subj, modId){
  if(window.DATA.generic && window.DATA.generic[modId]){ renderGenericExos(subj, modId); return; }
  var v = $('view-exos'), h = '';
  if(modId === 'discours'){
    h += transformExo('ddi', 'Exercice 1 : du discours direct au discours indirect');
    h += transformExo('idd', 'Exercice 2 : du discours indirect au discours direct');
    h += typeExo();
  }
  if(modId === 'conjugaison'){
    h += choiceExo();
    h += fillExo();
    h += trainerExo();
  }
  v.innerHTML = h;
  if(modId === 'conjugaison'){
    window.buildTrainer();
    var L = window.DATA.exos.conjugaison.fill;
    for(var z=0;z<L.length;z++){
      var hd = $('fill-inputs-' + z);
      var it = L[z];
      var segs = it.s.split(/\{[^}]*\}/);
      var marks = it.s.match(/\{[^}]*\}/g);
      var hh = '';
      for(var y=0;y<marks.length;y++){
        hh += '<div class="trainer-row"><span style="flex:1; font-size:.95rem">' + segs[y].trim() + '</span></div><div class="trainer-row"><span class="pn" style="width:auto">' + (marks[y].length > 2 ? '(' + marks[y].replace(/[{}]/g,'') + ')' : '') + '</span><input type="text" class="f-in" placeholder="verbe conjugué"></div>';
      }
      hh += '<div class="trainer-row"><span style="flex:1; font-size:.95rem">' + segs[segs.length-1].trim() + '</span></div>';
      hd.innerHTML = hh;
    }
  }
}
function choiceExo(){
  var list = window.DATA.exos.conjugaison.choix;
  var h = '<p class="score" id="sc-choix">0 / ' + list.length + ' réussies</p>';
  for(var i=0;i<list.length;i++){
    h += '<div class="exo" style="box-shadow:none; border:1.5px solid #e2e8f0; margin:.5rem 0">' +
      '<p class="q">' + (i+1) + '. ' + list[i].s + '</p>' +
      '<div class="choice"><button onclick="pickChoice(' + i + ',\'imparfait\')">Imparfait</button>' +
      '<button onclick="pickChoice(' + i + ',\'passé simple\')">Passé simple</button></div>' +
      '<div class="expl" id="expl-' + i + '"></div></div>';
  }
  return exoCard('Exercice 1 : imparfait ou passé simple ?', h);
}
window.pickChoice = function(i, t){
  var it = window.DATA.exos.conjugaison.choix[i];
  var exo = $('expl-' + i).parentNode;
  var buttons = exo.querySelectorAll('.choice button');
  var good = it.t === t;
  buttons[0].className = it.t === 'imparfait' ? 'good' : '';
  buttons[1].className = it.t === 'passé simple' ? 'good' : '';
  if(!good){ buttons[t==='imparfait'?0:1].className += ' badpick'; }
  var ex = $('expl-' + i);
  ex.className = 'expl show';
  var gained = '';
  if(good){
    var isNew = addPoint('fr.conj.choix.' + i);
    gained = isNew ? ' +1 Révi point (+1 min de jeu)' : '';
  }
  ex.innerHTML = (good ? '<b>Correct !</b> ' : '<b>Raté.</b> ') + it.e + gained;
  var done = 0, all = window.DATA.exos.conjugaison.choix;
  for(var k=0;k<all.length;k++){
    var e = $('expl-' + k);
    if(e && e.className.indexOf('show')>=0 && e.innerHTML.indexOf('Correct')>=0) done++;
  }
  $('sc-choix').innerHTML = done + ' / ' + all.length + ' réussies' + (done===all.length ? ' — parfait !' : '');
};
function fillExo(){
  var list = window.DATA.exos.conjugaison.fill;
  var h = '<p class="score" id="sc-fill">0 / ' + list.length + ' phrases réussies</p>' +
    '<p style="font-size:.85rem; color:var(--muted)">Conjugue le verbe entre parenthèses au temps qui convient (imparfait ou passé simple).</p>';
  for(var i=0;i<list.length;i++){
    var it = list[i];
    h += '<div class="exo" style="box-shadow:none; border:1.5px solid #e2e8f0; margin:.5rem 0">' +
      '<p class="q">' + (i+1) + '. ' + it.s.replace(/\{([^}]*)\}/g, function(m, g){ return g ? '… (<i>' + g + '</i>)' : '…'; }) + '</p>' +
      '<div id="fill-inputs-' + i + '"></div>' +
      '<div class="row" style="margin-top:.5rem"><button class="btn" id="fill-btn-' + i + '" onclick="checkFill(' + i + ')">Vérifier</button></div>' +
      '<div class="fb" id="fill-fb-' + i + '"></div></div>';
  }
  return exoCard('Exercice 2 : conjugue au bon temps', h);
}
window.checkFill = function(i){
  window.bumpAction();
  var it = window.DATA.exos.conjugaison.fill[i];
  var holder = $('fill-inputs-' + i);
  var inputs = holder.querySelectorAll('.f-in');
  var allOk = true, details = '';
  for(var n=0;n<inputs.length;n++){
    var ok = norm(inputs[n].value) === norm(it.a[n]);
    inputs[n].style.borderColor = ok ? 'var(--ok)' : 'var(--bad)';
    if(!ok){ details += '<br>Réponse ' + (n+1) + ' : <b>' + it.a[n] + '</b>'; allOk = false; }
  }
  var fb = $('fill-fb-' + i);
  fb.className = 'fb ' + (allOk ? 'ok' : 'bad');
  if(allOk){
    var isNew = addPoint('fr.conj.fill.' + i);
    var btnOk = $('fill-btn-' + i);
    if(btnOk) btnOk.disabled = true;
    for(var q2=0;q2<inputs.length;q2++){ inputs[q2].readOnly = true; }
    fb.innerHTML = 'Parfait ! ' + it.e + (isNew ? ' +1 Révi point (+1 min de jeu)' : '');
  } else {
    var anyVal = false;
    for(var z=0;z<inputs.length;z++){ if(norm(inputs[z].value)) anyVal = true; }
    if(anyVal){
      var btnF = $('fill-btn-' + i);
      if(btnF) btnF.disabled = true;
      for(var y=0;y<inputs.length;y++){ inputs[y].readOnly = true; }
      fb.innerHTML = 'Raté, réponse figée.' + details + '<br><i>' + it.e + '</i>';
    } else {
      fb.innerHTML = 'Remplis les champs puis valide.';
    }
  }
  var done = 0, L = window.DATA.exos.conjugaison.fill;
  for(var q=0;q<L.length;q++){
    var f = $('fill-fb-' + q);
    if(f && f.className.indexOf('ok')>=0) done++;
  }
  $('sc-fill').innerHTML = done + ' / ' + L.length + ' phrases réussies' + (done===L.length ? ' — parfait !' : '');
};
function trainerExo(){
  var verbs = Object.keys(window.DATA.exos.conjugaison.verbs['imparfait']);
  var opt = '';
  for(var i=0;i<verbs.length;i++){ opt += '<option>' + verbs[i] + '</option>'; }
  return exoCard('Exercice 3 : entraîneur de conjugaison',
    '<p style="font-size:.85rem; color:var(--muted)">Choisis un verbe et un temps, puis écris les six formes. Un tableau sans faute = 1 point (chaque tableau ne compte qu\u2019une fois).</p>' +
    '<div class="row" style="margin:.4rem 0"><select id="tr-verb">' + opt + '</select>' +
    '<select id="tr-tense"><option>imparfait</option><option>passe simple</option></select>' +
    '<button class="btn" onclick="buildTrainer()">Charger</button></div>' +
    '<div id="tr-grid"></div>' +
    '<div class="row" style="margin-top:.6rem"><button class="btn" onclick="checkTrainer()">Vérifier</button>' +
    '<button class="btn sec" onclick="showTrainerAnswers()">Voir le tableau</button></div>' +
    '<div class="fb" id="tr-fb"></div>');
}
window.buildTrainer = function(){
  var g = $('tr-grid'); if(!g) return;
  var h = '';
  for(var i=0;i<6;i++){
    h += '<div class="trainer-row"><span class="pn">' + PRONOUNS[i] + '</span>' +
      '<input type="text" class="tr-in" data-i="' + i + '" autocapitalize="off"></div>';
  }
  g.innerHTML = h;
  $('tr-fb').className = 'fb';
};
window.checkTrainer = function(){
  var verb = $('tr-verb').value, tense = $('tr-tense').value;
  var forms = window.DATA.exos.conjugaison.verbs[tense][verb];
  var inputs = document.querySelectorAll('.tr-in');
  var ok = 0;
  for(var i=0;i<6;i++){
    var good = norm(inputs[i].value) === norm(forms[i]);
    inputs[i].style.borderColor = good ? 'var(--ok)' : 'var(--bad)';
    if(good) ok++;
  }
  var fb = $('tr-fb');
  if(ok===6){
    var isNew = addPoint('fr.trainer.' + tense + '.' + verb);
    fb.className = 'fb ok';
    fb.innerHTML = 'Sans faute, bravo !' + (isNew ? ' +1 Révi point (+1 min de jeu)' : ' (point déjà gagné sur ce tableau)');
  } else {
    fb.className = 'fb bad';
    fb.innerHTML = ok + ' / 6 formes correctes. Les encadrées en rouge sont à revoir.';
  }
};
window.showTrainerAnswers = function(){
  var verb = $('tr-verb').value, tense = $('tr-tense').value;
  var forms = window.DATA.exos.conjugaison.verbs[tense][verb];
  var fb = $('tr-fb');
  fb.className = 'fb info';
  var h = tense.charAt(0).toUpperCase() + tense.slice(1) + ' du verbe <b>' + verb + '</b> :<br>';
  for(var i=0;i<6;i++){ h += PRONOUNS[i] + ' <b>' + forms[i] + '</b><br>'; }
  fb.innerHTML = h;
};
function renderGenericExos(subj, modId){
  var lists = window.DATA.generic[modId].lists;
  var _RANK = { choice: 0, fill: 1, transform: 2 };
  var order = [];
  for(var oi=0; oi<lists.length; oi++) order.push({ li: oi, L: lists[oi] });
  order.sort(function(x, y){ return (_RANK[x.L.type] !== undefined ? _RANK[x.L.type] : 3) - (_RANK[y.L.type] !== undefined ? _RANK[y.L.type] : 3); });
  var v = $('view-exos'), h = '';
  for(var d=0; d<order.length; d++){
    var li = order[d].li, L = order[d].L;
    h += exoCard(L.title, '<p class="score" id="gsc-' + li + '">0 / ' + L.items.length + ' réussies</p>' + genItems(subj, modId, li, L));
  }
  v.innerHTML = h;
  for(var f=0; f<lists.length; f++){
    if(lists[f].type === 'fill') genBuildFillInputs(modId, f);
  }
  var sc = loadScore();
  for(var a=0; a<lists.length; a++){
    for(var b=0; b<lists[a].items.length; b++){
      if(sc[genKey(subj, modId, a, b)]) window.genLock(subj, modId, a, b);
    }
  }
}
function genItems(subj, modId, li, L){
  var h = '';
  for(var i=0;i<L.items.length;i++){
    var it = L.items[i];
    h += '<div class="exo" style="box-shadow:none; border:1.5px solid #e2e8f0; margin:.5rem 0">';
    if(L.type === 'transform'){
      h += '<p class="q">' + (i+1) + '. ' + it.q + '</p>' +
        '<div class="row"><input type="text" id="gin-' + li + '-' + i + '" placeholder="Ta réponse">' +
        '<button class="btn" id="gbtn-' + li + '-' + i + '" onclick="checkGenTransform(\'' + subj + '\',\'' + modId + '\',' + li + ',' + i + ')">Vérifier</button></div>' +
        '<div class="fb" id="gfb-' + li + '-' + i + '"></div>';
    } else if(L.type === 'choice'){
      h += '<p class="q">' + (i+1) + '. ' + it.q + '</p><div class="choice" id="gch-' + li + '-' + i + '">';
      for(var o=0;o<it.opts.length;o++){
        h += '<button onclick="checkGenChoice(\'' + subj + '\',\'' + modId + '\',' + li + ',' + i + ',' + o + ')">' + it.opts[o] + '</button>';
      }
      h += '</div><div class="expl" id="gex-' + li + '-' + i + '"></div>';
    } else {
      h += '<p class="q">' + (i+1) + '. ' + it.s.replace(/\{([^}]*)\}/g, function(m, g){ return g ? '… (<i>' + g + '</i>)' : '…'; }) + '</p>' +
        '<div id="gin-' + li + '-' + i + '"></div>' +
        '<div class="row" style="margin-top:.5rem"><button class="btn" id="gbtn-' + li + '-' + i + '" onclick="checkGenFill(\'' + subj + '\',\'' + modId + '\',' + li + ',' + i + ')">Vérifier</button></div>' +
        '<div class="fb" id="gfb-' + li + '-' + i + '"></div>';
    }
    h += '</div>';
  }
  return h;
}
function genBuildFillInputs(modId, li){
  var L = window.DATA.generic[modId].lists[li];
  for(var i=0;i<L.items.length;i++){
    var it = L.items[i];
    var holder = $('gin-' + li + '-' + i);
    if(!holder || holder.hasChildNodes()) continue;
    var segs = it.s.split(/\{[^}]*\}/);
    var marks = it.s.match(/\{[^}]*\}/g);
    var hh = '';
    for(var y=0;y<marks.length;y++){
      hh += '<div class="trainer-row"><span style="flex:1; font-size:.95rem">' + segs[y].trim() + '</span></div>' +
        '<div class="trainer-row"><span class="pn" style="width:auto">' + (marks[y].length > 2 ? '(' + marks[y].replace(/[{}]/g,'') + ')' : '') + '</span>' +
        '<input type="text" class="gf-in" placeholder="ta réponse"></div>';
    }
    hh += '<div class="trainer-row"><span style="flex:1; font-size:.95rem">' + segs[segs.length-1].trim() + '</span></div>';
    holder.innerHTML = hh;
  }
}
function genKey(subj, modId, li, i){ return 'g.' + subj + '.' + modId + '.' + li + '.' + i; }
window.genLock = function(subj, modId, li, i){
  var it = window.DATA.generic[modId].lists[li].items[i];
  var btn = $('gbtn-' + li + '-' + i);
  if(btn) btn.disabled = true;
  var inp = $('gin-' + li + '-' + i);
  if(inp){
    var ins = inp.tagName === 'INPUT' ? [inp] : (inp.querySelectorAll ? inp.querySelectorAll('.gf-in') : []);
    for(var k=0;k<ins.length;k++){ ins[k].readOnly = true; ins[k].style.borderColor = 'var(--ok)'; }
  }
  var ch = $('gch-' + li + '-' + i);
  if(ch){
    var bs = ch.querySelectorAll('button');
    for(var b=0;b<bs.length;b++){ bs[b].disabled = true; if(b === it.a) bs[b].className = 'good'; }
    var ex = $('gex-' + li + '-' + i);
    if(ex && ex.className.indexOf('show') < 0){ ex.className = 'expl show'; ex.innerHTML = '<b>Réussie !</b> ' + it.e; }
  }
  var fb = $('gfb-' + li + '-' + i);
  if(fb && fb.className.indexOf('ok') < 0){ fb.className = 'fb ok show'; fb.innerHTML = 'Question verrouillée — déjà réussie. ' + (it.e || ''); }
  genUpdateScore(modId, li);
};
window.checkGenTransform = function(subj, modId, li, i){
  window.bumpAction();
  var it = window.DATA.generic[modId].lists[li].items[i];
  var v = $('gin-' + li + '-' + i).value;
  var fb = $('gfb-' + li + '-' + i);
  var ok = match(v, it);
  fb.className = 'fb ' + (ok ? 'ok' : 'bad');
  if(ok){
    var isNew = addPoint(genKey(subj, modId, li, i));
    window.genLock(subj, modId, li, i);
    fb.innerHTML = 'Bravo !' + (isNew ? ' +1 Révi point (+1 min de jeu)' : '') + (it.e ? ' ' + it.e : '');
  } else if(norm(v)){
    window.genFail(subj, modId, li, i);
    fb.innerHTML = 'Raté, réponse figée.' + (it.hint ? ' <i>Indice : ' + it.hint + '</i>' : '');
  } else {
    fb.innerHTML = 'Écris ta réponse puis valide.';
  }
  genUpdateScore(modId, li);
};
window.checkGenChoice = function(subj, modId, li, i, o){
  window.bumpAction();
  var it = window.DATA.generic[modId].lists[li].items[i];
  var ex = $('gex-' + li + '-' + i);
  var buttons = ex.parentNode.querySelectorAll('.choice button');
  var good = it.a === o;
  for(var b=0;b<buttons.length;b++){
    buttons[b].className = b === it.a ? 'good' : '';
  }
  if(!good){ buttons[o].className += ' badpick'; }
  ex.className = 'expl show';
  var gained = '';
  if(good){
    var isNew = addPoint(genKey(subj, modId, li, i));
    window.genLock(subj, modId, li, i);
    gained = isNew ? ' +1 Révi point (+1 min de jeu)' : '';
  } else {
    window.genFail(subj, modId, li, i);
  }
  ex.innerHTML = (good ? '<b>Correct !</b> ' : '<b>Raté, réponse figée.</b> ') + it.e + gained;
  genUpdateScore(modId, li);
};
window.genFail = function(subj, modId, li, i){
  var it = window.DATA.generic[modId].lists[li].items[i];
  var btn = $('gbtn-' + li + '-' + i);
  if(btn) btn.disabled = true;
  var inp = $('gin-' + li + '-' + i);
  if(inp){
    var ins = inp.tagName === 'INPUT' ? [inp] : (inp.querySelectorAll ? inp.querySelectorAll('.gf-in') : []);
    for(var k=0;k<ins.length;k++){ ins[k].readOnly = true; }
  }
  var ch = $('gch-' + li + '-' + i);
  if(ch){
    var bs = ch.querySelectorAll('button');
    for(var b=0;b<bs.length;b++){ bs[b].disabled = true; }
  }
  var fb = $('gfb-' + li + '-' + i);
  if(fb && fb.className.indexOf('ok') < 0){ fb.className = 'fb bad show'; }
  var ex = $('gex-' + li + '-' + i);
  if(ex && ex.className.indexOf('show') < 0){ ex.className = 'expl show'; }
  ex = ex || fb;
  if(ex && ex.innerHTML.indexOf('Correct') < 0){ ex.innerHTML = '<b>Raté, réponse figée.</b> ' + it.e; }
};
window.checkGenFill = function(subj, modId, li, i){
  window.bumpAction();
  var it = window.DATA.generic[modId].lists[li].items[i];
  var holder = $('gin-' + li + '-' + i);
  var inputs = holder.querySelectorAll('.gf-in');
  var allOk = true, details = '';
  for(var n=0;n<inputs.length;n++){
    var acc = it.a[n];
    if(inputs.length === 1) acc = it.a;
    if(!Array.isArray(acc)) acc = [acc];
    var ok = false;
    for(var v=0;v<acc.length;v++){ if(looseEq(inputs[n].value, acc[v])){ ok = true; break; } }
    inputs[n].style.borderColor = ok ? 'var(--ok)' : 'var(--bad)';
    if(!ok){ details += '<br>Réponse : <b>' + (Array.isArray(it.a[n]) ? it.a[n] : it.a[0]) + '</b>'; allOk = false; }
  }
  var fb = $('gfb-' + li + '-' + i);
  fb.className = 'fb ' + (allOk ? 'ok' : 'bad');
  if(allOk){
    var isNew = addPoint(genKey(subj, modId, li, i));
    window.genLock(subj, modId, li, i);
    fb.innerHTML = 'Parfait ! ' + it.e + (isNew ? ' +1 Révi point (+1 min de jeu)' : '');
  } else {
    var anyVal = false;
    for(var z=0;z<inputs.length;z++){ if(norm(inputs[z].value)) anyVal = true; }
    if(anyVal){
      window.genFail(subj, modId, li, i);
      fb.innerHTML = 'Raté, réponse figée.' + details + '<br><i>' + it.e + '</i>';
    } else {
      fb.innerHTML = 'Remplis les champs puis valide.';
    }
  }
  genUpdateScore(modId, li);
};
function genUpdateScore(modId, li){
  var L = window.DATA.generic[modId].lists[li];
  var done = 0;
  for(var i=0;i<L.items.length;i++){
    var fb = $('gfb-' + li + '-' + i);
    var ex = $('gex-' + li + '-' + i);
    if((fb && fb.className.indexOf('ok') >= 0) || (ex && ex.className.indexOf('show') >= 0 && ex.innerHTML.indexOf('Correct') >= 0)) done++;
  }
  $('gsc-' + li).innerHTML = done + ' / ' + L.items.length + ' réussies' + (done === L.items.length ? ' — parfait !' : '');
}
window.revi5Track = function(tool){
  if(!window.__acctOK) return;
  try {
    fetch(API_BASE + '/api/auth/stats/event', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: tool, profileId: getActiveId() || null }) }).catch(function(){});
  } catch(e){}
};
function route(){
  window.scrollTo(0,0);
  var h = location.hash.replace(/^#\/?/, '');
  var parts = h.split('/');
  refreshChip();
  var _trk = { quizz: 'quizz', monquizz: 'quizz', eval: 'eval', mesrevis: 'mesrevis', creatif: 'creatif', lecture: 'lecture' };
  if(_trk[parts[0]]) window.revi5Track(_trk[parts[0]]);
  if(parts[0] === 'confidentialite'){ renderPrivacy(); return; }
  if(parts[0] === 'certificat'){ renderCertificate(); return; }
  if(parts[0] === 'creatif'){
    if(!getActiveProfile()){ home(); return; }
    renderCreatif(); return;
  }
  if(parts[0] === 'profil'){ renderProfiles(); return; }
  if(parts[0] === 'lecture'){
    if(!getActiveProfile()){ renderProfiles(); return; }
    renderLecture(); return;
  }
  if(parts[0] === 'quizz'){
    if(!getActiveId()){ renderProfiles(); return; }
    renderQuizzMaker(); return;
  }
  if(parts[0] === 'eval'){
    if(!getActiveId()){ renderProfiles(); return; }
    if(parts[1] === 'new'){ renderEvalNew(); return; }
    if(parts[1] === 'view'){ renderEvalView(parts[2]); return; }
    if(parts.length > 2){ renderEvalPlan(parts[1], parts[2]); return; }
    if(parts.length > 1){ renderEvalSubj(parts[1]); return; }
    renderEval(); return;
  }
  if(parts[0] === 'avent'){ renderAdvent(); return; }
  if(parts[0] === 'monquizz'){
    if(!getActiveProfile()){ renderProfiles(); return; }
    renderMonQuizz(); return;
  }
  if(parts[0] === 'mesrevis'){
    if(!getActiveId()){ renderProfiles(); return; }
    if(!window.DATA.modules.mesrevis) window.DATA.modules.mesrevis = [];
    if(parts.length === 1){ renderMesRevis(); return; }
    modulePage('mesrevis', parts[1]); return;
  }
  if(!getActiveId()){
    renderProfiles();
    if(!getActiveId()){ return; }
  }
  if(!parts[0]) { if(getActiveId()){ home(); return; } renderProfiles(); return; }
  if(parts.length === 1){ subject(parts[0]); return; }
  modulePage(parts[0], parts[1]);
}
window.addEventListener('hashchange', route);
window.lvlDrawerClose = function(){
  var dr = document.getElementById('lvl-drawer');
  if(dr) dr.classList.remove('open');
};
document.addEventListener('click', function(ev){
  var dr = document.getElementById('lvl-drawer');
  if(dr && dr.classList.contains('open') && !dr.contains(ev.target)) dr.classList.remove('open');
}, true);
route();
try {
  var _lvl = getLevel();
  var _ls = document.getElementById('lvl-drawer');
  if(_ls){
    var _bs = _ls.querySelectorAll('button');
    for(var _i=0; _i<_bs.length; _i++){
      var _b = _bs[_i];
      if(!_b.getAttribute('data-lvl')) continue;
      _b.className = (_b.getAttribute('data-lvl') === _lvl) ? 'on' : '';
      var _actP = getActiveProfile();
      if(_b.getAttribute('data-lvl') === 'daron'){ _b.style.display = (_lvl === 'daron') ? '' : 'none'; }
      else if(_actP && _actP.lvl && getActiveId() !== 'invite'){ _b.style.display = (_b.getAttribute('data-lvl') === _actP.lvl) ? '' : 'none'; }
    }
  }
  var _sub = document.querySelector('.brand-sub');
  if(_sub){ _sub.textContent = (_lvl === '4') ? 'Révisions 4e' : (_lvl === '6') ? 'Révisions 6e' : (_lvl === '3') ? 'Révisions 3e' : (_lvl === 'daron' ? 'Mode Daron' : (_lvl === 'cm2' ? 'CM2' : 'Révisions 5e')); }
  document.title = (_lvl === 'daron') ? 'Révi — Mode Daron' : 'Saison 1 — Révi';
  document.body.className = (document.body.className || '').replace(' daron', '') + (_lvl === 'daron' ? ' daron' : '');
  var _creaBtn = document.getElementById('bar-crea');
  if(_creaBtn && !getActiveProfile()){ _creaBtn.classList.add('crea-guest'); }
  if(_lvl !== 'daron'){
    var _brand = document.querySelector('.brand');
    if(_brand){
      var _taps = 0, _tt = null;
      _brand.addEventListener('click', function(){
        _taps++;
        clearTimeout(_tt);
        _tt = setTimeout(function(){ _taps = 0; }, 1200);
        if(_taps >= 5){
          _taps = 0;
          var _c = prompt('Code parental requis pour ouvrir le Mode Daron :');
          if(_c && normPin(_c) === 'R56677'){ setLevel('daron'); }
        }
      });
    }
  }
} catch(e){}
/* ---- Sortie du Mode Daron : retour au programme du profil actif ---- */
window.daronExit = function(){
  var p = getActiveProfile();
  setLevel((p && p.lvl) || 'cm2');
};
setInterval(function(){
  try {
    if(getLevel() !== 'daron') return;
    var ap = document.getElementById('app');
    if(!ap || document.getElementById('daron-exit')) return;
    ap.insertAdjacentHTML('beforeend', '<p id="daron-exit" style="text-align:center;margin:1.2rem 0"><button class="btn sec" onclick="daronExit()">🚪 Sortie des Darons</button></p>');
  } catch(e){}
}, 900);

/* ---------- auto-refresh : toujours la derniere version ---------- */
try {
  if (window.fetch && sessionStorage.getItem('revi5-checked') !== R5_VERSION){
    window.fetch('js/app.js?_v=' + Date.now(), { cache: 'no-store' })
      .then(function(r){ return r.text(); })
      .then(function(txt){
        var m = txt.match(/var R5_VERSION = '([^']+)'/);
        var dist = m && m[1];
        if (dist && dist !== R5_VERSION && sessionStorage.getItem('revi5-checked') !== dist){
          sessionStorage.setItem('revi5-checked', dist);
          if (window.caches && caches.keys){
            caches.keys().then(function(ks){
              var ps = [];
              for (var ci = 0; ci < ks.length; ci++){ ps.push(caches.delete(ks[ci])); }
              return Promise.all(ps);
            }).then(function(){ location.reload(); }, function(){ location.reload(); });
          } else { location.reload(); }
        } else {
          sessionStorage.setItem('revi5-checked', R5_VERSION);
        }
      })
      .catch(function(){});
  }
} catch(e){}

// renderProfiles est une declaration locale de l'IIFE : l'exposer sur window pour les onclick inline
window.renderProfiles = renderProfiles;
/* ---- Menu deroulant : dynamique selon le profil actif ---- */
window.refreshDrawer = function(){
  var dyn = document.getElementById('drawer-dyn'); if(!dyn) return;
  var h = '';
  var p = getActiveProfile();
  var lvl = getLevel();
  var names = {cm2:'CM2','6':'6e','5':'5e','4':'4e','3':'3e',daron:'Daron'};
  if(p || lvl === 'daron'){
    h += '<button class="on" data-lvl="' + lvl + '" style="pointer-events:none">' + (names[lvl] || lvl) + '</button>';
    if(p){
      h += '<a href="#/lecture" onclick="lvlDrawerClose()"><img src="assets/logo-lecture.svg?v=1" alt="" style="width:22px;height:22px;border-radius:7px;vertical-align:-5px;margin-right:.35rem">Lecture adaptée</a>';
      h += '<a href="#/mesrevis" onclick="lvlDrawerClose()">📸 Mes Révis</a>';
      h += '<button class="btn sec" style="width:100%;margin-top:.4rem" onclick="toggleQuiet();refreshDrawer()">' + (isQuiet() ? '🌙 Révi Calm : ON' : '🌙 Révi Calm : OFF') + '</button>';
    }
  }
  dyn.innerHTML = h;
};
window.refreshDrawer();
})();

/* ===== Bêta : avatars emoji + mode DysPlay (lecture adaptée dyslexie) ===== */
(function(){
  window.pickAvatar = function(btn){
    var e = btn.getAttribute('data-e');
    window._pfPhoto = 'emoji:' + e;
    var pv = document.getElementById('pf-preview');
    if(pv) pv.innerHTML = '<span class="avatar av-txt" style="width:56px;height:56px;line-height:56px;font-size:32px">' + e + '</span>';
    var g = document.getElementById('pf-avatars');
    if(g){ for(var i=0;i<g.children.length;i++) g.children[i].style.outline = ''; }
    btn.style.outline = '3px solid var(--primary)';
  };
  /* ---- DysPlay ---- */
  var DYS_KEY = 'revi5-dys-v1';
  var VERBS = [
    { v: 'justifier', ic: '💬', def: 'Expliquer pourquoi, avec les infos du texte ou du cours.', ex: 'Justifie que le triangle ABC est rectangle.' },
    { v: 'comparer', ic: '⚖️', def: 'Dire ce qui est pareil et ce qui est différent.', ex: 'Compare les volcans rouges et les volcans gris.' },
    { v: 'déduire', ic: '🧠', def: 'Trouver la réponse à partir d\u2019indices ou de calculs.', ex: 'Déduis la masse de la solution.' },
    { v: 'citer', ic: '📌', def: 'Donner des exemples précis pris dans le texte.', ex: 'Cite deux changements d\u2019état.' },
    { v: 'décrire', ic: '📝', def: 'Dire avec ses mots ce qui se passe ou comment c\u2019est fait.', ex: 'Décris le graphique : titre, axes, palier.' },
    { v: 'expliquer', ic: '🗣️', def: 'Faire comprendre le comment et le pourquoi.', ex: 'Explique pourquoi il y a un palier.' },
    { v: 'montrer', ic: '👀', def: 'Prouver avec un exemple ou un calcul.', ex: 'Montre que la masse se conserve.' },
    { v: 'relever', ic: '🔍', def: 'Chercher et recopier des éléments du texte.', ex: 'Releve la température de fusion de l\u2019éthanol.' },
    { v: 'classer', ic: '🗂️', def: 'Ranger dans des groupes qui vont ensemble.', ex: 'Classe : solide, liquide ou gaz.' },
    { v: 'associer', ic: '🔗', def: 'Relier chaque chose à celle qui va avec.', ex: 'Associe chaque test à son résultat.' },
    { v: 'compléter', ic: '✏️', def: 'Remplir les trous avec les mots qui manquent.', ex: 'Complète la phrase.' },
    { v: 'calculer', ic: '🧮', def: 'Faire les opérations pour trouver un nombre.', ex: 'Calcule la masse de la solution.' },
    { v: 'conclure', ic: '🏁', def: 'Donner la réponse finale en une phrase.', ex: 'Conclus : le gaz est du CO2.' },
    { v: 'souligner', ic: '🖊️', def: 'Passer une ligne sous le mot pour le rendre visible.', ex: 'Souligne les verbes de la consigne.' }
  ];
  function isOn(){ try { return localStorage.getItem(DYS_KEY) === '1'; } catch(e){ return false; } }
  function uniq(a){ var o = {}, r = []; for(var i=0;i<a.length;i++){ var k = a[i].toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g,'').trim(); if(k && k.length > 2 && !o[k]){ o[k] = 1; r.push(a[i].replace(/<[^>]+>/g,'').trim()); } } return r; }
  window.dysPanel = function(lesson){
    var old = document.getElementById('dys-panel');
    if(old){ old.parentNode.removeChild(old); return; }
    var d = document.createElement('div');
    d.id = 'dys-panel'; d.className = 'exo dys-panel';
    var bs = lesson.querySelectorAll('b');
    var kws = uniq([].map.call(bs, function(b){ return b.textContent; })).slice(0, 8);
    var h = '<h2>🔤 DysPlay — Résumé express</h2>';
    if(kws.length){ h += '<p><b>Mots clés de la leçon :</b></p><p>' + kws.map(function(k){ return '<span class="dys-kw">' + k + '</span>'; }).join(' ') + '</p>'; }
    var body = lesson.textContent.toLowerCase();
    var found = [];
    VERBS.forEach(function(vb){
      var stem = vb.v.slice(0, 5);
      if(body.indexOf(stem) !== -1) found.push(vb);
    });
    if(found.length){
      h += '<p style="margin-top:.6rem"><b>Verbes de consigne de cette leçon :</b></p>';
      found.forEach(function(vb){ h += '<p style="margin:.35rem 0">' + vb.ic + ' <b>' + vb.v + '</b> : ' + vb.def + ' <span class="s">Ex. ' + vb.ex + '</span></p>'; });
    } else {
      h += '<p class="s">Aucun verbe de consigne repéré dans cette leçon.</p>';
    }
    d.innerHTML = h;
    lesson.parentNode.insertBefore(d, lesson.nextSibling);
  };
  window.toggleDysplay = function(){
    try { localStorage.setItem(DYS_KEY, isOn() ? '0' : '1'); } catch(e){}
    applyDys(true);
  };
  function applyDys(openPanel){
    var on = isOn();
    document.body.classList.toggle('dys-mode', on);
    var l = document.querySelector('.lesson');
    if(l) l.classList.toggle('dys-lesson', on);
    var b = document.getElementById('dys-fab');
    if(b) b.textContent = on ? '✅ DysPlay' : '🔤 DysPlay';
    var p = document.getElementById('dys-panel');
    if(p && !on) p.parentNode.removeChild(p);
    if(l && on && openPanel && !p) window.dysPanel(l);
  }
  function mountFab(){
    if(document.getElementById('dys-fab')) return;
    var b = document.createElement('button');
    b.id = 'dys-fab'; b.type = 'button';
    b.setAttribute('aria-label', 'Mode DysPlay : lecture adaptée');
    b.onclick = window.toggleDysplay;
    document.body.appendChild(b);
  }
  window.addEventListener('hashchange', function(){ setTimeout(applyDys, 80); });
  mountFab();
  setInterval(function(){ mountFab(); applyDys(); }, 800);
})();
