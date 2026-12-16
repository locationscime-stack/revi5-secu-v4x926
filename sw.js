/* ============================================================
   Révi — Service Worker (HORS LIGNE)
   ÉTAT : PRÉPARÉ, NON ACTIVÉ. Aucune page ne l'enregistre.
   Pour l'activer, ajouter dans index.html (balise <script>) :

     if ('serviceWorker' in navigator) {
       navigator.serviceWorker.register('sw.js').catch(function(){});
     }

   Mise à jour du cache : bump CACHE ci-dessous à chaque release
   (même numéro que le footer vN), l'ancien cache est purgé seul.
   ============================================================ */
var CACHE = 'revi5-shell-v165';
var SHELL = [
  '/',
  'index.html',
  'css/style.css',
  'js/app.js',
  'js/data.js',
  'js/data6.js',
  'js/data4.js',
  'js/data3.js',
  'js/data_cm2.js',
  'js/data_daron.js',
  'js/lecture.js',
  'js/sound.js',
  'js/ambiance.js',
  'assets/logo-lecture.svg',
  'assets/logo-calme.jpg'
];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL).catch(function(){}); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;        /* externes : réseau seul */
  if (url.pathname.indexOf('/api/') === 0) return;  /* backend : jamais caché */
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function(hit){
      if (hit) return hit;
      return fetch(req).then(function(res){
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); });
        }
        return res;
      }).catch(function(){
        return caches.match('index.html', { ignoreSearch: true });
      });
    })
  );
});
