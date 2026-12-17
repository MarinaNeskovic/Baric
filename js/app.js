/* Pomoć Barić – logika aplikacije.
   Podaci se menjaju u fajlu podaci.js, ovde ne treba ništa dirati. */
(function () {
  "use strict";

  var P = window.PODACI || {};
  var kategorije = P.kategorije || [];
  var donacije = P.donacije || [];
  var sadrzaj = document.getElementById("sadrzaj");
  var pretragaTekst = "";

  /* ---------- pomoćne funkcije ---------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // "č" -> "c", "đ" -> "dj" itd. da pretraga radi i bez kvačica
  function normalizuj(s) {
    return String(s || "").toLowerCase()
      .replace(/đ/g, "dj").replace(/[čć]/g, "c").replace(/š/g, "s").replace(/ž/g, "z")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function telLink(broj) {
    return "tel:" + String(broj).replace(/[^\d+]/g, "");
  }

  function medjunarodni(broj) {
    var b = String(broj).replace(/[^\d+]/g, "");
    if (b.indexOf("+") === 0) return b;
    if (b.indexOf("00") === 0) return "+" + b.slice(2);
    if (b.indexOf("0") === 0) return "+381" + b.slice(1);
    return b;
  }

  function mapaLink(m) {
    if (m.mapa) return m.mapa;
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(m.adresa || m.naziv);
  }

  function nadjiKategoriju(id) {
    for (var i = 0; i < kategorije.length; i++) if (kategorije[i].id === id) return kategorije[i];
    return null;
  }

  function brojKontakata(k) { return (k.kontakti || []).length; }

  function oznakaPrimer(x) {
    return x.primer ? '<span class="oznaka oznaka--primer" title="Ovo je primer – zameniti pravim podacima">PRIMER</span>' : "";
  }

  var poruka = document.getElementById("poruka");
  var porukaTajmer;
  function prikaziPoruku(t) {
    poruka.textContent = t;
    poruka.classList.add("poruka--vidljiva");
    clearTimeout(porukaTajmer);
    porukaTajmer = setTimeout(function () { poruka.classList.remove("poruka--vidljiva"); }, 2200);
  }

  /* ---------- delovi prikaza ---------- */

  function htmlKontakt(c, kat) {
    var detalji = "";
    if (c.opis) detalji += '<p class="kartica__opis">' + esc(c.opis) + "</p>";
    var meta = [];
    if (c.lokacija) meta.push('<li><span aria-hidden="true">📍</span> ' + esc(c.lokacija) + "</li>");
    if (c.radnoVreme) meta.push('<li><span aria-hidden="true">🕒</span> ' + esc(c.radnoVreme) + "</li>");
    if (c.napomena) meta.push('<li><span aria-hidden="true">ℹ️</span> ' + esc(c.napomena) + "</li>");
    if (meta.length) detalji += '<ul class="kartica__meta">' + meta.join("") + "</ul>";

    var dugmad = '<a class="dugme dugme--poziv" href="' + esc(telLink(c.telefon)) + '">' +
      '<span aria-hidden="true">📞</span> Pozovi <span class="dugme__broj">' + esc(c.telefon) + "</span></a>";
    if (c.viber) {
      dugmad += '<a class="dugme dugme--viber" href="viber://chat?number=' +
        encodeURIComponent(medjunarodni(c.telefon)) + '" aria-label="Viber poruka">Viber</a>';
    }
    dugmad += '<button class="dugme dugme--ikona" type="button" data-kopiraj="' + esc(c.telefon) +
      '" title="Kopiraj broj"><span aria-hidden="true">⧉</span> Kopiraj broj</button>';

    var katOznaka = kat
      ? '<a class="oznaka" href="#/kategorija/' + esc(kat.id) + '" style="--boja:' + esc(kat.boja) + '">' +
        esc(kat.ikona) + " " + esc(kat.naziv) + "</a>"
      : "";

    return '<article class="kartica">' +
      '<div class="kartica__vrh"><h3 class="kartica__naslov">' + esc(c.ime) + "</h3>" + oznakaPrimer(c) + "</div>" +
      katOznaka + detalji +
      '<div class="kartica__dugmad">' + dugmad + "</div>" +
      "</article>";
  }

  function htmlLista(stvari, klasa) {
    if (!stvari || !stvari.length) return "";
    return '<ul class="cipovi ' + klasa + '">' + stvari.map(function (s) {
      return "<li>" + esc(s) + "</li>";
    }).join("") + "</ul>";
  }

  function htmlDonacija(d) {
    var html = '<article class="kartica kartica--donacija">' +
      '<div class="kartica__vrh"><h3 class="kartica__naslov">' + esc(d.naziv) + "</h3>" + oznakaPrimer(d) + "</div>" +
      '<ul class="kartica__meta">' +
      '<li><span aria-hidden="true">📍</span> ' + esc(d.adresa) + "</li>" +
      (d.radnoVreme ? '<li><span aria-hidden="true">🕒</span> ' + esc(d.radnoVreme) + "</li>" : "") +
      "</ul>";
    if (d.opis) html += '<p class="kartica__opis">' + esc(d.opis) + "</p>";
    if (d.deli && d.deli.length) html += '<p class="kartica__podnaslov">Ovde možete preuzeti:</p>' + htmlLista(d.deli, "cipovi--deli");
    if (d.prima && d.prima.length) html += '<p class="kartica__podnaslov">Ovde možete donirati:</p>' + htmlLista(d.prima, "cipovi--prima");
    html += '<div class="kartica__dugmad">' +
      '<a class="dugme dugme--mapa" href="' + esc(mapaLink(d)) + '" target="_blank" rel="noopener"><span aria-hidden="true">🗺️</span> Otvori mapu</a>';
    if (d.telefon) {
      html += '<a class="dugme dugme--poziv" href="' + esc(telLink(d.telefon)) + '"><span aria-hidden="true">📞</span> Pozovi</a>';
    }
    html += "</div></article>";
    return html;
  }

  function htmlPrazno(naslov, tekst) {
    return '<div class="prazno"><div class="prazno__ikona" aria-hidden="true">🕊️</div>' +
      "<h3>" + esc(naslov) + "</h3><p>" + esc(tekst) + "</p></div>";
  }

  /* ---------- stranice ---------- */

  function stranicaPocetna() {
    var obav = (P.obavestenja || []).map(function (o) {
      return '<div class="obavestenje' + (o.vazno ? " obavestenje--vazno" : "") + '" role="note">' +
        '<span aria-hidden="true">' + (o.vazno ? "⚠️" : "📢") + "</span><p>" + esc(o.tekst) + "</p></div>";
    }).join("");

    var hitni = (P.hitni || []).map(function (h) {
      return '<a class="hitni__broj" href="' + esc(telLink(h.broj)) + '">' +
        "<strong>" + esc(h.broj) + "</strong><span>" + esc(h.naziv) + "</span></a>";
    }).join("");

    var mreza = kategorije.map(function (k) {
      var n = brojKontakata(k);
      return '<a class="kategorija" href="#/kategorija/' + esc(k.id) + '" style="--boja:' + esc(k.boja || "#0f3d63") + '">' +
        '<span class="kategorija__ikona" aria-hidden="true">' + esc(k.ikona) + "</span>" +
        '<span class="kategorija__naziv">' + esc(k.naziv) + "</span>" +
        '<span class="kategorija__opis">' + esc(k.opis || "") + "</span>" +
        '<span class="kategorija__broj">' + (n ? n + (n === 1 ? " kontakt" : " kontakata") : "uskoro") + "</span>" +
        "</a>";
    }).join("");

    sadrzaj.innerHTML =
      '<section class="uvod">' +
        "<h1>Šta vam je potrebno?</h1>" +
        "<p>Izaberite vrstu pomoći i odmah pozovite ljude koji mogu da pomognu.</p>" +
        '<label class="pretraga">' +
          '<span class="sr-only">Pretraga</span>' +
          '<span class="pretraga__ikona" aria-hidden="true">🔍</span>' +
          '<input id="pretraga" type="search" autocomplete="off" placeholder="Pretraži: električar, voda, veterinar…" value="' + esc(pretragaTekst) + '">' +
        "</label>" +
      "</section>" +
      obav +
      '<div id="rezultati"></div>' +
      '<div id="pocetnaGlavno">' +
        '<section class="hitni" aria-label="Hitni brojevi">' +
          '<h2 class="naslov-sekcije">🚨 Hitni brojevi</h2>' +
          '<div class="hitni__lista">' + hitni + "</div>" +
        "</section>" +
        '<section aria-label="Vrste pomoći">' +
          '<h2 class="naslov-sekcije">Vrste pomoći</h2>' +
          '<div class="mreza">' + mreza + "</div>" +
        "</section>" +
        '<a class="baner-donacije" href="#/donacije">' +
          '<span class="baner-donacije__ikona" aria-hidden="true">📦</span>' +
          '<span><strong>Gde preuzeti ili ostaviti donaciju?</strong>' +
          "<span>" + (donacije.length ? donacije.length + (donacije.length === 1 ? " mesto" : " mesta") + " · adrese, radno vreme i mapa" : "Uskoro ćemo objaviti adrese") + "</span></span>" +
          '<span class="baner-donacije__strelica" aria-hidden="true">→</span>' +
        "</a>" +
      "</div>";

    var input = document.getElementById("pretraga");
    input.addEventListener("input", function () {
      pretragaTekst = input.value;
      prikaziRezultate();
    });
    if (pretragaTekst) prikaziRezultate();
  }

  function prikaziRezultate() {
    var cilj = document.getElementById("rezultati");
    var glavno = document.getElementById("pocetnaGlavno");
    var q = normalizuj(pretragaTekst.trim());
    if (!q) { cilj.innerHTML = ""; glavno.hidden = false; return; }
    glavno.hidden = true;

    var reci = q.split(/\s+/);
    function odgovara(tekst) {
      var t = normalizuj(tekst);
      return reci.every(function (r) { return t.indexOf(r) !== -1; });
    }

    var nadjeniKontakti = [];
    kategorije.forEach(function (k) {
      (k.kontakti || []).forEach(function (c) {
        if (odgovara([k.naziv, k.opis, c.ime, c.opis, c.lokacija, c.napomena, c.telefon].join(" "))) {
          nadjeniKontakti.push(htmlKontakt(c, k));
        }
      });
    });
    var nadjeneKat = kategorije.filter(function (k) { return odgovara(k.naziv + " " + k.opis); });
    var nadjeneDon = donacije.filter(function (d) {
      return odgovara([d.naziv, d.adresa, d.opis, (d.deli || []).join(" "), (d.prima || []).join(" "), "donacija"].join(" "));
    });

    var html = "";
    if (nadjeneKat.length) {
      html += '<div class="brze-kategorije">' + nadjeneKat.map(function (k) {
        return '<a class="oznaka oznaka--velika" href="#/kategorija/' + esc(k.id) + '" style="--boja:' + esc(k.boja) + '">' +
          esc(k.ikona) + " " + esc(k.naziv) + "</a>";
      }).join("") + "</div>";
    }
    if (nadjeniKontakti.length) html += '<h2 class="naslov-sekcije">Kontakti</h2><div class="lista">' + nadjeniKontakti.join("") + "</div>";
    if (nadjeneDon.length) html += '<h2 class="naslov-sekcije">Mesta za donacije</h2><div class="lista">' + nadjeneDon.map(htmlDonacija).join("") + "</div>";
    if (!html) html = htmlPrazno("Ništa nije pronađeno", "Pokušajte drugom rečju ili izaberite kategoriju.");
    cilj.innerHTML = html;
  }

  function stranicaKategorija(id) {
    var k = nadjiKategoriju(id);
    if (!k) return stranica404();
    var kontakti = k.kontakti || [];
    sadrzaj.innerHTML =
      '<a class="nazad" href="#/">← Sve kategorije</a>' +
      '<header class="naslovna-traka" style="--boja:' + esc(k.boja || "#0f3d63") + '">' +
        '<span class="naslovna-traka__ikona" aria-hidden="true">' + esc(k.ikona) + "</span>" +
        "<div><h1>" + esc(k.naziv) + "</h1><p>" + esc(k.opis || "") + "</p></div>" +
      "</header>" +
      (kontakti.length
        ? '<div class="lista">' + kontakti.map(function (c) { return htmlKontakt(c); }).join("") + "</div>"
        : htmlPrazno("Još nema kontakata", "Uskoro ćemo dodati brojeve za ovu vrstu pomoći. Proverite ponovo kasnije."));
  }

  function stranicaDonacije() {
    sadrzaj.innerHTML =
      '<a class="nazad" href="#/">← Početna</a>' +
      '<header class="naslovna-traka" style="--boja:#0f766e">' +
        '<span class="naslovna-traka__ikona" aria-hidden="true">📦</span>' +
        "<div><h1>Mesta za donacije</h1><p>Gde se pomoć preuzima i gde možete ostaviti donaciju</p></div>" +
      "</header>" +
      (donacije.length
        ? '<div class="lista">' + donacije.map(htmlDonacija).join("") + "</div>"
        : htmlPrazno("Još nema unetih mesta", "Uskoro ćemo dodati adrese punktova za donacije."));
  }

  function stranica404() {
    sadrzaj.innerHTML = '<a class="nazad" href="#/">← Početna</a>' +
      htmlPrazno("Stranica nije pronađena", "Vratite se na početnu stranu.");
  }

  /* ---------- rutiranje ---------- */

  function ruta() {
    var h = (location.hash || "#/").replace(/^#\/?/, "");
    var delovi = h.split("/");
    if (!h) stranicaPocetna();
    else if (delovi[0] === "kategorija") stranicaKategorija(decodeURIComponent(delovi[1] || ""));
    else if (delovi[0] === "donacije") stranicaDonacije();
    else stranica404();
    if (h) {
      window.scrollTo(0, 0);
      sadrzaj.focus({ preventScroll: true });
    }
  }

  /* ---------- kopiranje broja ---------- */

  document.addEventListener("click", function (e) {
    var dugme = e.target.closest("[data-kopiraj]");
    if (!dugme) return;
    var broj = dugme.getAttribute("data-kopiraj");
    function uspeh() { prikaziPoruku("Broj kopiran: " + broj); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(broj).then(uspeh, function () { prikaziPoruku(broj); });
    } else {
      var t = document.createElement("textarea");
      t.value = broj; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); uspeh(); } catch (err) { prikaziPoruku(broj); }
      document.body.removeChild(t);
    }
  });

  /* ---------- pokretanje ---------- */

  if (P.azurirano) document.getElementById("azurirano").textContent = "Poslednje ažuriranje: " + P.azurirano;
  window.addEventListener("hashchange", ruta);
  ruta();

  // Rad bez interneta (samo kada je sajt na pravoj adresi, ne kao lokalni fajl)
  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }
})();
