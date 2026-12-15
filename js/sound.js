/* Révi — moteur audio (Web Audio API, zéro fichier externe) v4
   - Sons : tap, bonne réponse, erreur, victoire.
   - Musique de fond générative, bouton haut-parleur dans la barre du bas.
   - Correction iOS : les sons sont (re)planifiés une fois l'AudioContext réellement running.
   - Détection des réponses : classes 'fb ok' / 'fb bad' + textes Bravo/Raté. */
(function(){
'use strict';
var KEY = 'revi5-sound-v1';
var st = { sfx: true, music: false, musicPref: false };
try { var raw = localStorage.getItem(KEY); if (raw) { var o = JSON.parse(raw); if (o && typeof o.sfx === 'boolean') st = o; } } catch (e) {}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

var ctx = null, master = null, musicGain = null, musicTimer = null, step = 0;

function ac(){
  if (!ctx) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { return null; }
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    musicGain = ctx.createGain();
    musicGain.gain.value = 0;
    musicGain.connect(master);
  }
  if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
  return ctx;
}
/* Exécute fn(ctx) dès que le contexte est running (réessaie après resume). */
function whenRunning(fn, tried){
  var c = ac(); if (!c) return;
  if (c.state === 'running') { fn(c); return; }
  if (tried) return;
  try {
    var p = c.resume();
    if (p && p.then) p.then(function (){ if (c.state === 'running') fn(c); }, function (){});
    else setTimeout(function (){ if (c.state === 'running') fn(c); }, 150);
  } catch (e) {}
}
function tone(c, freq, t0, dur, type, vol, dest, glideTo){
  var o = c.createOscillator(), g = c.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(freq, t0);
  if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol || 0.2, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(dest || master);
  o.start(t0); o.stop(t0 + dur + 0.05);
}
function at(c, delay){ return c.currentTime + (delay || 0); }

/* --- Effets --- */
function tap(){
  if (!st.sfx) return;
  whenRunning(function (c){ tone(c, 660, at(c, 0.005), 0.07, 'triangle', 0.14, null, 880); });
}
function good(){
  if (!st.sfx) return;
  whenRunning(function (c){
    var t = at(c, 0.005);
    tone(c, 523.25, t, 0.12, 'sine', 0.24);
    tone(c, 659.25, t + 0.09, 0.12, 'sine', 0.24);
    tone(c, 783.99, t + 0.18, 0.22, 'sine', 0.26);
  });
}
function bad(){
  if (!st.sfx) return;
  whenRunning(function (c){
    var t = at(c, 0.005);
    tone(c, 196, t, 0.18, 'sawtooth', 0.16, null, 150);
    tone(c, 147, t + 0.14, 0.26, 'sawtooth', 0.14, null, 110);
  });
}
function win(){
  if (!st.sfx) return;
  whenRunning(function (c){
    var t = at(c, 0.005);
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, k){ tone(c, f, t + k * 0.09, 0.25, 'triangle', 0.22); });
  });
}

/* --- Musique d'ambiance générative (progression C-Am-F-G, pads + mélodie) --- */
var PROG = [
  { pad: [261.63, 329.63, 392.00], bass: 130.81, mel: [523.25, 587.33, 659.25, 783.99] },   /* Do  */
  { pad: [220.00, 261.63, 329.63], bass: 110.00, mel: [440.00, 523.25, 659.25, 587.33] },   /* La m */
  { pad: [174.61, 220.00, 261.63], bass: 87.31,  mel: [349.23, 523.25, 440.00, 349.23] },   /* Fa  */
  { pad: [196.00, 246.94, 293.66], bass: 98.00,  mel: [392.00, 587.33, 493.88, 392.00] }    /* Sol */
];
function musicStep(){
  if (!st.music) return;
  whenRunning(function (c){
    var bar = Math.floor(step / 8) % PROG.length;
    var ch = PROG[bar];
    var t = at(c, 0.05);
    if (step % 8 === 0) {
      ch.pad.forEach(function (f){ tone(c, f, t, 3.5, 'sine', 0.045, musicGain); });
      tone(c, ch.bass, t, 3.5, 'sine', 0.04, musicGain);
    }
    /* mélodie régulière sur les temps forts, note tenue sur les autres */
    if (step % 2 === 0) {
      var n = ch.mel[(step / 2 | 0) % ch.mel.length];
      tone(c, n, t, 0.75, 'triangle', 0.035, musicGain);
    } else if (Math.random() < 0.35) {
      var n2 = ch.mel[Math.floor(Math.random() * ch.mel.length)] / 2;
      tone(c, n2, t, 0.4, 'sine', 0.025, musicGain);
    }
    step++;
  });
}
var avAudio = null, avFailed = false;
function startMusic(){
  if (avFailed) { genStart(); return; }
  if (!avAudio) {
    avAudio = document.createElement('audio');
    avAudio.src = 'AvengersDoomsdayMusic.mp3';
    avAudio.loop = true;
    avAudio.volume = 0.6;
    avAudio.addEventListener('error', function(){ avFailed = true; if (st.music) genStart(); });
  }
  try { var pr = avAudio.play(); if (pr && pr.catch) pr.catch(function(){}); } catch (e) {}
}
function genStart(){
  var c = ac(); if (!c || musicTimer) return;
  musicGain.gain.cancelScheduledValues(c.currentTime);
  musicGain.gain.setValueAtTime(0.0001, c.currentTime);
  musicGain.gain.exponentialRampToValueAtTime(0.55, c.currentTime + 1.5);
  musicStep();
  musicTimer = setInterval(musicStep, 420);
}
function stopMusic(){
  if (avAudio) { try { avAudio.pause(); } catch (e) {} }
  var c = ac();
  if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
  if (c && musicGain) {
    musicGain.gain.cancelScheduledValues(c.currentTime);
    musicGain.gain.setValueAtTime(musicGain.gain.value, c.currentTime);
    musicGain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.6);
  }
}
function setMusic(on){
  st.music = !!on; save();
  if (st.music) startMusic(); else stopMusic();
  updateToggle();
}
function setSfx(on){ st.sfx = !!on; save(); updateToggle(); }

/* --- Bouton haut-parleur dans la barre du bas (même style que les autres) --- */
var SPK_ON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z" fill="#fff"/><path d="M16 8a5 5 0 0 1 0 8M18.5 5.5a8.5 8.5 0 0 1 0 13" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
var SPK_OFF = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z" fill="#fff" opacity=".55"/><path d="M16 9l6 6M22 9l-6 6" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
function updateToggle(){
  var b = (typeof document.getElementById === 'function') ? document.getElementById('snd-toggle') : null;
  if (b) b.innerHTML = (st.music || st.sfx) ? SPK_ON : SPK_OFF;
}
function ensureToggle(){
  var bar = document.querySelector && document.querySelector('.bottombar');
  var already = (typeof document.getElementById === 'function') && document.getElementById('snd-toggle');
  if (!bar || already) return;
  var b = document.createElement('button');
  b.id = 'snd-toggle';
  b.className = 'lvl-cert';
  b.setAttribute('aria-label', 'Musique');
  b.title = 'Musique de fond';
  b.onclick = function (e){
    e.preventDefault(); e.stopPropagation();
    var on = st.sfx || st.music;
    if (on) {
      st.musicPref = st.music;
      st.music = false; st.sfx = false;
      stopMusic(); save(); updateToggle();
      try { localStorage.setItem('revi5-mute-user', '1'); } catch (e) {}
    } else {
      st.sfx = true; st.music = !!st.musicPref;
      save(); updateToggle();
      if (st.music) startMusic();
      good();
      try { localStorage.removeItem('revi5-mute-user'); } catch (e) {}
    }
  };
  bar.appendChild(b);
  updateToggle();
}

/* --- Détection des réponses --- */
var GOOD_RE = /(bravo|parfait|exact|bien jou|super|gagn|c’est bien)/i;
var BAD_RE = /(raté|presque|oups|incorrect|essaie encore|erreur|faux|réponse attendue)/i;
function classify(text){
  if (BAD_RE.test(text)) return 'bad';
  if (GOOD_RE.test(text)) return 'good';
  return null;
}
function scanNode(node){
  if (node.nodeType === 1 && node.className && node.className.indexOf('lvlup') === 0 && node.className.indexOf('egg') === -1) { win(); return; }
  if (node.nodeType !== 1 && node.nodeType !== 3) return;
  var cls = classify((node.textContent || '').trim().slice(0, 200));
  if (cls === 'good') good();
  else if (cls === 'bad') bad();
}
var obs = null, classObs = null, seen = 0;
function startObserver(){
  if (!window.MutationObserver || obs) return;
  obs = new MutationObserver(function (muts){
    for (var m = 0; m < muts.length; m++) {
      var ad = muts[m].addedNodes;
      for (var k = 0; k < ad.length; k++) {
        var n = ad[k];
        if (n.nodeType === 1 && n.className && n.className.indexOf('fb') > -1 && (n.className.indexOf('ok') > -1 || n.className.indexOf('bad') > -1)) {
          (n.className.indexOf('ok') > -1) ? good() : bad();
        } else scanNode(n);
      }
    }
  });
  obs.observe(document.body, { childList: true, subtree: true });
  /* Changements de className sur éléments existants (fb ok / fb bad) */
  classObs = new MutationObserver(function (muts){
    for (var m = 0; m < muts.length; m++) {
      var t = muts[m].target;
      if (!t || !t.className) continue;
      if (/fb/.test(t.className)) {
        if (t.className.indexOf('ok') > -1) good();
        else if (t.className.indexOf('bad') > -1) bad();
      }
    }
  });
  classObs.observe(document.body, { attributes: true, attributeFilter: ['class'], subtree: true });
}

/* --- Déverrouillage audio (politique navigateurs) --- */
function unlock(){
  whenRunning(function (c){
    try {
      var o = c.createOscillator(), g = c.createGain();
      g.gain.value = 0;
      o.connect(g); g.connect(c.destination);
      o.start(0); o.stop(c.currentTime + 0.03);
    } catch (e) {}
  });
  if (st.music) startMusic();
  document.removeEventListener('touchend', unlock);
  document.removeEventListener('touchstart', unlock);
  document.removeEventListener('click', unlock);
  document.removeEventListener('pointerdown', unlock);
}
['touchend', 'touchstart', 'pointerdown', 'click'].forEach(function (ev){
  document.addEventListener(ev, unlock, { passive: true });
});

/* --- Tap global sur boutons et liens --- */
document.addEventListener('click', function (e){
  var t = e.target;
  while (t && t !== document.body) {
    if (t.tagName === 'BUTTON' || (t.tagName === 'A' && t.getAttribute('href'))) { tap(); break; }
    t = t.parentNode;
  }
}, true);

/* --- API globale --- */
/* Musique dès l'ouverture de la page (sauf si l'utilisateur l'a coupée manuellement).
   Le navigateur impose un premier toucher pour débloquer l'audio : la musique démarre au premier tap. */
function bootMusic(){
  /* Règle : la musique démarre à CHAQUE ouverture de la page. Le drapeau de mute manuel
     est purgé (le bouton haut-parleur reste actif pour couper pendant la session).
     Note navigateur : sans interaction, l'AudioContext est suspendu — la musique devient
     audible au premier toucher (politique autoplay iOS/Chrome), ou immédiatement si l'onglet est déjà actif. */
  try { localStorage.removeItem('revi5-mute-user'); } catch (e) {}
  st.sfx = true;
  st.music = true; st.musicPref = true; save();
  startMusic();
  updateToggle();
}

window.SND = {
  tap: tap, good: good, bad: bad, win: win,
  setMusic: setMusic, setSfx: setSfx,
  isMusic: function (){ return !!st.music; },
  isSfx: function (){ return !!st.sfx; },
  init: function (){ ensureToggle(); startObserver(); bootMusic(); }
};
document.addEventListener('DOMContentLoaded', function (){ SND.init(); });
if (document.readyState === 'complete' || document.readyState === 'interactive') setTimeout(SND.init, 0);
})();
