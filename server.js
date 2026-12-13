// Serveur statique sans dépendance — Révi5
// Usage : npm install (installe rien mais crée l'environnement) puis npm start
// Le serveur écoute sur toutes les interfaces : accessible depuis un téléphone
// connecté au même réseau wifi, à l'adresse http://IP_DE_L_ORDINATEUR:8080
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff'
};

const server = http.createServer(function (req, res) {
  let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';
  const filePath = path.join(ROOT, path.normalize(urlPath).replace(/^([.][.][/\\])+/, ''));
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403); res.end('Accès refusé'); return;
  }
  fs.readFile(filePath, function (err, data) {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 — fichier introuvable : ' + urlPath);
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', function () {
  const os = require('os');
  const ifs = os.networkInterfaces();
  const ips = [];
  Object.keys(ifs).forEach(function (k) {
    (ifs[k] || []).forEach(function (a) {
      if (a.family === 'IPv4' && !a.internal) ips.push(a.address);
    });
  });
  console.log('Révi5 est en ligne.');
  console.log('  Local   : http://localhost:' + PORT);
  ips.forEach(function (ip) {
    console.log('  Wifi    : http://' + ip + ':' + PORT + '  (à ouvrir sur le téléphone)');
  });
});
