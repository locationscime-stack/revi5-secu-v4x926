// lecture.js — Page « 📖 Lecture adaptée » (dyslexie)
// Pipeline : photo → OCR (Tesseract on-device) → Mode Lecture (syllabes, TTS, réglages)
// → Mode Fiche (LLM via proxy backend, schéma strict) débloqué après 80 % de lecture.
// Mode Zen : noir et blanc, sans son.
'use strict';

// Helpers locaux (app.js les définit dans une IIFE, ils ne sont pas globaux)
function $(id){ return document.getElementById(id); }
function app(){ return $('app'); }
function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

var LECT = { id: '', img: null, texte: '', niveau: 1, taille: 20, interligne: 1.8, lu: 0, ficheDebloquee: false, fiche: null, tts: null, motEnCours: -1 };

window.renderLecture = function () {
  var h = '<div style="display:flex;align-items:center;gap:.7rem;margin:.4rem 0">' +
    '<img src="assets/logo-lecture.svg?v=1" alt="" style="width:44px;height:44px;border-radius:12px;box-shadow:0 2px 6px rgba(0,0,0,.18)">' +
    '<h1 style="margin:0">Lecture adaptée</h1></div>' +
    '<div class="capsule"><p class="s">📷 Photographie une à cinq pages de cours : le texte est lu adapté à ta lecture (syllabes, audio).</p></div>' +
    '<div class="row">' +
    '<label class="btn sec">📷 Prendre des photos (1 à 5)<input type="file" accept="image/*" capture="environment" multiple style="display:none" onchange="lecturePhoto(this)"></label>' +
    '</div>' +
    '<div id="lect-previews" style="display:flex;gap:.4rem;flex-wrap:wrap"></div>' +
    '<p style="text-align:center; margin:.4rem 0"><button class="btn" id="lect-go" style="display:none" onclick="lectureGo()">📖 Lire mes photos</button></p>' +
    '<div class="fb" id="lect-status"></div>' +
    '<div id="lect-zone"></div>' +
    '<div id="lect-saved"></div>';
  app().innerHTML = h;
  window.setBg && window.setBg();
  renderLectZone();
  lectRenderSaved();
};

function isQuiet() { try { return localStorage.getItem('revi5-quiet-v1') === '1'; } catch (e) { return false; } }
function lectVoice() { try { return localStorage.getItem('revi5-tts-voice') || 'f'; } catch (e) { return 'f'; } }
window.toggleQuiet = function () {
  var aid = null; try { aid = localStorage.getItem('revi5-active-v1') || null; } catch (e) {}
  if (!aid || aid === 'invite') { alert('Crée un profil pour utiliser le Mode Révi Calm (indisponible en mode invité).'); return; }
  var on = !isQuiet();
  try { localStorage.setItem('revi5-quiet-v1', on ? '1' : '0'); } catch (e) {}
  document.body.classList.toggle('quiet', on);
  if (on) { try { localStorage.setItem('revi5-sound-v1', '0'); } catch (e) {} window.muteAll && window.muteAll(); }
  var b = $('bar-zen'); if (b) { b.classList.toggle('on', on); b.title = on ? 'Quitter le mode Zen' : 'Mode Zen'; }
};

window.lecturePhoto = function (input) {
  var fs = input.files && input.files.length ? Array.prototype.slice.call(input.files, 0, 5) : [];
  if (!fs.length) return;
  var st = $('lect-status'); st.className = 'fb info show'; st.innerHTML = '⏳ Préparation de ' + fs.length + ' photo(s)…';
  if (!LECT.imgs) LECT.imgs = [];
  var expected = LECT.imgs.length + fs.length;
  var pv = $('lect-previews');
  fs.forEach(function (f) {
    var rd = new FileReader();
    rd.onload = function () {
      var img = new Image();
      img.onload = function () {
        var max = 1400, sc = Math.min(1, max / Math.max(img.width, img.height));
        var cv = document.createElement('canvas');
        cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        LECT.imgs.push(cv.toDataURL('image/jpeg', 0.8));
        if (pv) { var im = document.createElement('img'); im.className = 'crea-preview'; im.style.width = '100px'; im.src = LECT.imgs[LECT.imgs.length - 1]; pv.appendChild(im); }
        if (LECT.imgs.length >= expected) {
          while (LECT.imgs.length > 5) { LECT.imgs.shift(); if (pv && pv.firstChild) pv.removeChild(pv.firstChild); }
          try { input.value = ''; } catch (e) {}
          st.className = 'fb info show';
          st.innerHTML = '📷 ' + LECT.imgs.length + ' photo(s) prête(s) — tu peux en reprendre ou lancer la lecture.';
          var g = $('lect-go'); if (g) { g.style.display = 'inline-block'; g.innerHTML = '📖 Lire mes ' + LECT.imgs.length + ' photo(s)'; }
        }
      };
      img.src = String(rd.result);
    };
    rd.readAsDataURL(f);
  });
};
window.lectureGo = function () {
  var st = $('lect-status');
  if (!LECT.imgs || !LECT.imgs.length) { st.className = 'fb bad show'; st.innerHTML = 'Prends d\'abord une photo de ton cours.'; return; }
  lectureUpload(st);
};
function lectureUpload(st) {
  st.innerHTML = '⏳ Reconnaissance du texte en cours (' + LECT.imgs.length + ' photo(s), analyse IA)…';
  Promise.all(LECT.imgs.map(function (d) { return fetch(d).then(function (r) { return r.blob(); }); })).then(function (blobs) {
    var fd = new FormData();
    blobs.forEach(function (b, i) { fd.append('photos', b, 'page-' + i + '.jpg'); });
    var profId = ''; try { profId = localStorage.getItem('revi5-active-v1') || '""' || ''; } catch (e) {}
    fd.append('profileId', profId);
    return fetch((window.API_BASE || '') + '/api/lecture/ocr', { method: 'POST', credentials: 'include', body: fd });
  }).then(function (r) {
    if (r.status === 401) throw new Error('Connecte-toi d’abord (compte requis).');
    if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { throw new Error(j.error || 'Erreur serveur'); });
    return r.json();
  }).then(function (d) {
    LECT.imgs = []; var pv0 = $('lect-previews'); if (pv0) pv0.innerHTML = ''; var g0 = $('lect-go'); if (g0) g0.style.display = 'none';
    LECT.texte = String(d.texte || '').trim();
    LECT.lu = 0; LECT.ficheDebloquee = false; LECT.fiche = null;
    LECT.id = 'L' + Date.now().toString(36);
    lectSaveCloud();
    st.className = 'fb ok show';
    st.innerHTML = '✅ Texte extrait (' + LECT.texte.length + ' car.)' +
      (d.avertissements && d.avertissements.length ? ' — ⚠️ ' + esc(d.avertissements.join(' · ')) : '') +
      ' — les zones douteuses sont signalées, jamais corrigées.';
    renderLectZone();
  }).catch(function (e) {
    st.className = 'fb bad show'; st.innerHTML = '❌ Reconnaissance échouée : ' + String(e.message || e);
  });
};
function renderLectZone() {
  var z = $('lect-zone'); if (!z) return;
  if (!LECT.texte) { z.innerHTML = '<section class="exo"><p class="s">Aucune photo pour l’instant.</p></section>'; return; }
  var pct = LECT.texte ? Math.min(100, Math.round(LECT.lu / LECT.texte.length * 100)) : 0;
  var h = '<section class="exo"><h2>Mode Lecture</h2>' +
    '<div class="row" style="flex-wrap:wrap;gap:.4rem">' +
    '<label class="s">Espacement syllabique : <select id="dys-niv" onchange="LECT.niveau=+this.value;renderLectZone()">' +
    '<option value="0"' + (LECT.niveau === 0 ? ' selected' : '') + '>Normal</option>' +
    '<option value="1"' + (LECT.niveau === 1 ? ' selected' : '') + '>Inter-mots renforcé</option>' +
    '<option value="2"' + (LECT.niveau === 2 ? ' selected' : '') + '>Syllabes (pho·to)</option></select></label>' +
    '<label class="s">Taille : <input type="range" min="14" max="28" value="' + LECT.taille + '" oninput="LECT.taille=+this.value;renderLectZone()"></label>' +
    '<label class="s">Interligne : <input type="range" min="15" max="25" value="' + Math.round(LECT.interligne * 10) + '" oninput="LECT.interligne=this.value/10;renderLectZone()"></label>' +
    '<label class="s">🎙️ Voix : <select onchange="localStorage.setItem(\'revi5-tts-voice\',this.value)"><option value="f"' + (lectVoice() === 'f' ? ' selected' : '') + '>Femme</option><option value="h"' + (lectVoice() === 'h' ? ' selected' : '') + '>Homme</option></select></label>' +
    '<button class="btn sec" onclick="lectTts()">🔊 Lire</button><button class="btn sec" onclick="lectStop()">⏹</button>' +
    '</div>' +
    '<div class="pbar"><span style="width:' + pct + '%"></span></div><p class="s">Progression : ' + pct + ' %</p>' +
    '<div id="dys-texte" class="dys-texte" style="font-size:' + LECT.taille + 'px;line-height:' + LECT.interligne + '">' + esc(window.dysText(LECT.texte, LECT.niveau)) + '</div>' +
    '</section>';
  if (pct >= 80 && !LECT.ficheDebloquee) LECT.ficheDebloquee = true;
  h += '<section class="exo"><h2>Mode Fiche</h2>' +
    (LECT.ficheDebloquee
      ? '<button class="btn" onclick="lectFiche()">✨ Générer la fiche depuis ce texte</button><div id="lect-fiche">' + (LECT.fiche ? lectFicheHtml(LECT.fiche) : '') + '</div>'
      : '<p class="s">🔒 Lis le texte jusqu’au bout pour débloquer la fiche.</p>') +
    '</section>';
  z.innerHTML = h;
  // suivi de progression de lecture (scroll)
  var dz = $('dys-texte');
  if (dz) dz.addEventListener('scroll', function () {
    var max = dz.scrollHeight - dz.clientHeight;
    if (max > 0) LECT.lu = Math.max(LECT.lu, Math.round(max > 0 ? (dz.scrollTop / max) * LECT.texte.length : 0));
    else LECT.lu = LECT.texte.length;
  });
}

function lectFicheHtml(f) {
  var h = '';
  if (f.titre) h += '<h3>' + esc(f.titre) + '</h3>';
  if (f.notions && f.notions.length) {
    h += '<ul>'; f.notions.forEach(function (n) { h += '<li><b>' + esc(n.nom || '') + '</b> — ' + esc(n.def || '') + (n.ex ? ' <i>(ex. ' + esc(n.ex) + ')</i>' : '') + '</li>'; }); h += '</ul>';
  }
  if (f.vocabulaire && f.vocabulaire.length) h += '<p class="s"><b>Vocabulaire :</b> ' + f.vocabulaire.map(function (v) { return esc(v); }).join(', ') + '</p>';
  if (f.avertissements && f.avertissements.length) h += '<p class="fb bad show">⚠️ ' + f.avertissements.map(esc).join(' · ') + '</p>';
  return h;
}

window.lectTts = function () {
  if (!LECT.texte) return;
  window.speechSynthesis && speechSynthesis.cancel();
  var vf = lectVoice();
  var v = null;
  try {
    var vs = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
    for (var k = 0; k < vs.length; k++) {
      if (!vs[k] || !vs[k].lang || vs[k].lang.toLowerCase().indexOf('fr') !== 0) continue;
      var n = (vs[k].name || '').toLowerCase();
      var male = /thomas|nicolas|paul|henri|claude|olivier|jean|guillaume|jerome|homme|male/.test(n);
      if ((vf === 'h') === male) { v = vs[k]; break; }
    }
    if (!v) { for (var k2 = 0; k2 < vs.length; k2++) { if (vs[k2] && vs[k2].lang && vs[k2].lang.toLowerCase().indexOf('fr') === 0) { v = vs[k2]; break; } } }
  } catch (e) {}
  var ph = LECT.texte.match(/[^.!?\n]+[.!?]*/g) || [LECT.texte];
  var pos = 0, idx = 0;
  var speakNext = function () {
    if (idx >= ph.length) return;
    var chunk = ph[idx];
    var u = new SpeechSynthesisUtterance(chunk);
    u.lang = 'fr-FR'; u.rate = .95;
    u.pitch = vf === 'h' ? .8 : 1.05;
    if (v) u.voice = v;
    pos += chunk.length; LECT.lu = Math.max(LECT.lu, pos);
    idx++;
    u.onend = speakNext;
    speechSynthesis && speechSynthesis.speak(u);
  };
  speakNext();
  try { speechSynthesis.getVoices && speechSynthesis.getVoices(); } catch (e) {}
};
window.lectStop = function () { window.speechSynthesis && speechSynthesis.cancel(); };

window.lectFiche = function () {
  var el = $('lect-fiche'); if (el) el.innerHTML = '⏳ Génération de la fiche…';
  var profId = ''; try { profId = localStorage.getItem('revi5-active-v1') || '""' || ''; } catch (e) {}
  fetch((window.API_BASE || '') + '/api/lecture/fiche', {
    method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profileId: profId, texte: LECT.texte })
  }).then(function (r) {
    if (r.status === 401) throw new Error('Connecte-toi d’abord (compte requis).');
    if (!r.ok) return r.json().catch(function () { return {}; }).then(function (j) { throw new Error(j.error || 'Erreur serveur'); });
    return r.json();
  }).then(function (f) { LECT.fiche = f; if (el) el.innerHTML = lectFicheHtml(f); lectSaveCloud(); })
    .catch(function (e) { if (el) el.innerHTML = '❌ ' + String(e.message || e); });
};

// ---- Sauvegarde des lectures dans le compte (cloud, par profil) ----
function lectCloud(method, body){
  var profId = ''; try { profId = localStorage.getItem('revi5-active-v1') || ''; } catch (e) {}
  if (!profId || profId === 'invite') return Promise.reject(new Error('Compte requis'));
  var url = (window.API_BASE || '') + '/api/sync/lectures' + (method === 'GET' ? '?profileId=' + encodeURIComponent(profId) : '');
  return fetch(url, { method: method, credentials: 'include', headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(Object.assign({ profileId: profId }, body)) : null });
}
function lectSaveCloud(){
  if (!LECT.id || !LECT.texte) return;
  lectCloud('POST', { lectId: LECT.id, title: (LECT.texte.slice(0, 60) + (LECT.texte.length > 60 ? '…' : '')), data: { texte: LECT.texte, fiche: LECT.fiche || null } })
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function () { var st = $('lect-status'); if (st) { st.innerHTML += ' — 💾 sauvegardée dans ton compte.'; } })
    .catch(function () {});
}
function lectRenderSaved(){
  var box = $('lect-saved'); if (!box) return;
  lectCloud('GET', null).then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (list) {
      if (!list || !list.length) { box.innerHTML = ''; return; }
      var h2 = '<section class="exo"><h2>💾 Mes lectures sauvegardées (compte)</h2>';
      list.forEach(function (it) {
        h2 += '<div class="prof-line"><div style="flex:1"><b>' + esc(it.title || 'Lecture') + '</b><br><span class="s">' +
          (it.updated_at ? new Date(it.updated_at).toLocaleDateString('fr-FR') : '') + ((it.data && it.data.fiche) ? ' — fiche incluse' : '') + '</span></div>' +
          '<div style="display:flex;gap:.4rem;align-items:center;flex:none">' +
          '<button class="btn sec" style="padding:.35rem .6rem" title="Ouvrir" data-lid="' + esc(it.lectId) + '" onclick="lectOpen(this.dataset.lid)">📂</button>' +
          '<button class="btn sec" style="padding:.35rem .6rem" title="Supprimer" data-lid="' + esc(it.lectId) + '" onclick="lectDel(this.dataset.lid)">🗑️</button></div></div>';
      });
      box.innerHTML = h2 + '</section>';
    })
    .catch(function () { box.innerHTML = ''; });
}
window.lectOpen = function (lid) {
  lectCloud('GET', null).then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].lectId === lid) {
          LECT.id = lid;
          LECT.texte = String((list[i].data || {}).texte || '');
          LECT.fiche = (list[i].data || {}).fiche || null;
          LECT.ficheDebloquee = !!LECT.fiche;
          LECT.lu = 0; LECT.imgs = [];
          renderLectZone();
          var st = $('lect-status'); if (st) { st.className = 'fb ok show'; st.innerHTML = '✅ Lecture rouverte depuis ton compte.'; }
          return;
        }
      }
    })
    .catch(function () {});
};
window.lectDel = function (lid) {
  lectCloud('DELETE', { lectId: lid }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function () { lectRenderSaved(); })
    .catch(function () { alert('Suppression impossible.'); });
};

// init au chargement : départ TOUJOURS en mode normal (le Mode Zen/Révi Calm se réactive manuellement)
document.addEventListener('DOMContentLoaded', function () {
  try { localStorage.setItem('revi5-quiet-v1', '0'); } catch (e) {}
  document.body.classList.remove('quiet');
  var b = $('bar-zen'); if (b) { b.classList.remove('on'); b.title = 'Mode Zen'; }
});
