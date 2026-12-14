(function(){
var R5_VERSION = '2026-12-11.3';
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
/* ---- Fond d'ecran aleatoire : change a chaque chargement de page / changement de niveau ---- */
window.setBg = function(){
  var pool = window.BG_ALL ? window.BG_ALL() : [];
  if(!pool.length) return;
  var bg = pool[Math.floor(Math.random() * pool.length)];
  try {
    document.body.style.backgroundImage = 'linear-gradient(rgba(244,245,251,.20),rgba(244,245,251,.30)),url("' + bg + '")';
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center center';
    document.body.style.backgroundAttachment = 'fixed';
    document.body.style.backgroundRepeat = 'no-repeat';
  } catch(e){}
};
window.setBg();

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
  st.className = 'fb info show'; st.innerHTML = '⏳ Analyse de ' + nb + ' photo(s) en cours… (via serveur sécurisé)';
  var profId = getActiveId() || '';
  if(!profId || profId === 'invite'){ st.className = 'fb bad show'; st.innerHTML = '❌ Aucun profil actif sur cet appareil — connecte-toi à ton compte (page Profil), puis réessaie.'; return; }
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
    '<p class="fb info show">🔒 L’analyse passe par le serveur sécurisé (aucune clé API dans le navigateur). ' + (window.__premium ? 'Premium : analyses illimitées.' : 'Gratuit : 3 analyses par semaine.') + '</p>' +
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
  if(!act && !list.length){ window.startOnboarding(); return; } // pas de menu ni d'invité : création directe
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
    '<p class="s">290 fiches de cours et d\'exercices, du CM2 à la 3e, Révi Créatif illimité et Lecture adaptée sans limites.</p>' +
    '<p class="fb info show" id="premium-status">Vérification du statut…</p>' +
    '<div class="row"><button class="btn" id="premium-buy" onclick="buyPremium()">Passer Premium — 4,99 €/mois (7 jours d’essai gratuit)</button></div></section>';
  h += '<section class="exo" id="rewards-box"><h2>🎁 Révi points → crédit gaming</h2>' +
    '<div class="row" style="flex-wrap:wrap;gap:.4rem">' +
    '<select id="rw-enseigne"><option value="PlayStation">PlayStation</option><option value="Nintendo eShop">Nintendo eShop</option><option value="Xbox">Xbox</option><option value="V-Bucks">V-Bucks</option><option value="Steam">Steam</option></select>' +
    '<select id="rw-amount"><option value="5">5 €</option><option value="8">8 €</option><option value="10">10 €</option><option value="20">20 €</option></select>' +
    '<select id="rw-niveau">' + [['cm2','CM2'],['6','6e'],['5','5e'],['4','4e'],['3','3e']].map(function(o){ return '<option value="' + o[0] + '"' + ((act && act.lvl === o[0]) ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
    '<button class="btn" onclick="buyPoints()">Acheter</button></div>' +
    '<p class="s" id="rw-recap"></p></section>';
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
      window.loadPremium(); // APRÈS le refresh : cookie frais, le statut Premium se vérifie toujours
      if(!prevAcct && (window.location.hash === '#/profil' || !location.hash)) renderProfiles();
    })
    .catch(function(){ window.__acctOK = false; });
  if(window.__acctOK){ window.loadPremium(); }
  var ra = $('rw-amount'), re = $('rw-enseigne'), rn = $('rw-niveau');
  if(ra) ra.onchange = updateRecap; if(re) re.onchange = updateRecap; if(rn) rn.onchange = updateRecap;
  updateRecap();
}
// ---- Récompenses : achat de Révi points (1 € = 100 pts, commission 20 % affichée) ----
window.updateRecap = function(){
  var el = $('rw-recap'); if(!el) return;
  var eur = parseInt(($('rw-amount')||{}).value || '10', 10);
  var niv = String((($('rw-niveau')||{}).value || '5'));
  var nivTxt = {cm2:'CM2', '6':'6e', '5':'5e', '4':'4e', '3':'3e'}[niv] || niv;
  var total = Math.round(eur * 1.2 * 100) / 100;
  el.innerHTML = '<b>' + total.toFixed(2) + ' € prélevés</b> → <b>' + (eur * 100) + ' Révi points</b> attribués au niveau <b>' + nivTxt + '</b>.';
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
  var niv = String((($('rw-niveau')||{}).value || '5'));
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
  fetch(API_BASE + '/api/payment/checkout', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'points', amountEur: eur, enseigne: ens, niveau: niv, parentCode: pc }) })
    .then(function(r){ return r.json(); })
    .then(function(j){ if(j.url) location.href = j.url; else alert(j.error || 'Erreur Stripe'); })
    .catch(function(){ alert('Erreur réseau — réessaie.'); });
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
window.acctLogin = function(){
  var st = $('acct-status'); st.className = 'fb info show'; st.innerHTML = '⏳ Connexion…';
  fetch(API_BASE + '/api/auth/login', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: $('acct-email').value, password: $('acct-pass').value }) })
    .then(function(r){ return r.json().then(function(j){ return { ok: r.ok, j: j }; }); })
    .then(function(o){
      if(!o.ok) throw new Error(o.j.error || 'Erreur');
      if(o.j.refreshToken) localStorage.setItem('revi5-refresh', o.j.refreshToken);
      window.__acctOK = true;
      st.className = 'fb ok show'; st.innerHTML = '✅ Connecté — ' + (o.j.profiles || []).length + ' profil(s).';
      var sp = (o.j.profiles || [])[0];
      var lp = loadProfiles();
      var deja = false;
      for(var q=0;q<lp.length;q++){ if(sp && lp[q].name.toLowerCase() === String(sp.name).toLowerCase()) deja = true; }
      if(sp && sp.name && !deja){
        var np = { id: String(sp.id || Date.now()), name: String(sp.name), photo: '', code: String(sp.code || genCode()), fav: [], weak: [], lvl: (getLevel() || 'cm2'), created: Date.now() };
        lp.push(np); saveProfiles(lp);
        if(!getActiveProfile()) setActive(np.id);
      }
      renderProfiles();
    })
    .catch(function(e){ st.className = 'fb bad show'; st.innerHTML = '❌ ' + e.message; });
};
window.acctLogout = function(){
  localStorage.removeItem('revi5-refresh');
  fetch(API_BASE + '/api/auth/logout', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: '{}' }).finally(function(){
    window.__acctOK = false; renderProfiles();
  });
};
window.acctRegister = function(){
  var st = $('acct-status'); st.className = 'fb info show'; st.innerHTML = '⏳ Création du compte…';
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
      el.className = 'fb ' + (j.premium ? 'ok' : 'info') + ' show';
      el.innerHTML = j.premium
        ? '✅ Abonnement actif' + (j.expires_at ? ' (jusqu’au ' + new Date(j.expires_at).toLocaleDateString('fr-FR') + ')' : '') + ' — Révi Créatif et Lecture adaptée sans limites.'
        : 'Compte gratuit — 3 analyses IA par semaine.';
      window.__premium = !!j.premium;
      var bb = document.getElementById('premium-buy');
      if (bb) bb.style.display = j.premium ? 'none' : '';
    })
    .catch(function(){ el.className = 'fb bad show'; el.innerHTML = 'Connecte-toi à ton compte pour voir ton statut Premium.'; });
};
window.buyPremium = function(){
  fetch(API_BASE + '/api/payment/checkout', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: '{}' })
    .then(function(r){ return r.json(); })
    .then(function(j){ if(j.url) location.href = j.url; else alert(j.error || 'Erreur Stripe'); })
    .catch(function(){ alert('Erreur réseau — réessaie.'); });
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
        setTimeout(function(){ alert('🎉 Merci pour ton abonnement Premium ! Ton essai de 7 jours démarre.'); }, 300);
      }
    } catch(e){}
    history.replaceState(null, '', location.pathname + location.hash);
  }
  if(p === 'cancel'){ setTimeout(function(){ alert('Paiement annulé — aucun prélèvement.'); }, 300); history.replaceState(null, '', location.pathname + location.hash); }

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
      h += '<a href="#/lecture" onclick="lvlDrawerClose()">📖 Lecture adaptée</a>';
      h += '<a href="#/mesrevis" onclick="lvlDrawerClose()">📸 Mes Révis</a>';
      h += '<button id="bar-zen" title="Révi Boost" onclick="toggleQuiet()">🧘 Révi Boost</button>';
    }
  }
  dyn.innerHTML = h;
};
window.refreshDrawer();
})();
