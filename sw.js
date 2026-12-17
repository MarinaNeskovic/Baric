/* Omogućava rad aplikacije i bez interneta.
   Uvek prvo pokušava da preuzme najnovije podatke sa mreže,
   a ako nema interneta, prikazuje poslednju sačuvanu verziju. */
var KES = "pomoc-baric-v1";
var FAJLOVI = [
  "./", "index.html", "css/style.css", "js/app.js", "podaci.js",
  "manifest.webmanifest", "ikone/ikona.svg", "ikone/ikona-192.png", "ikone/ikona-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(KES).then(function (c) { return c.addAll(FAJLOVI); }));
  self.skipWaiting();
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (kljucevi) {
    return Promise.all(kljucevi.filter(function (k) { return k !== KES; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(function (odgovor) {
      var kopija = odgovor.clone();
      caches.open(KES).then(function (c) { c.put(e.request, kopija); });
      return odgovor;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match("index.html"); });
    })
  );
});
