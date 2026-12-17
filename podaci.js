/* =====================================================================
   PODACI ZA APLIKACIJU "POMOĆ BARIĆ"
   ---------------------------------------------------------------------
   Ovo je JEDINI fajl koji treba da menjaš da bi dodala/izmenila
   brojeve telefona, kategorije i mesta za donacije.

   PRAVILA (da ništa ne pukne):
   - Tekst uvek ide pod navodnike: "ovako"
   - Posle svake stavke ide zarez ,
   - Ne briši vitičaste { } i uglaste [ ] zagrade
 
   KAKO SE DODAJE KONTAKT – u kategoriji umesto  kontakti: []  napiši:

      kontakti: [
        {
          ime: "Petar – električar",
          telefon: "064 123 4567",
          opis: "Popravka struje posle poplave",
          lokacija: "Barić",
          radnoVreme: "Svaki dan 8–20h",
          viber: true
        },
        {
          ime: "Drugi kontakt",
          telefon: "065 765 4321"
        }
      ]

   KAKO SE DODAJE MESTO ZA DONACIJE – umesto  donacije: []  napiši:

      donacije: [
        {
          naziv: "Mesna zajednica Barić",
          adresa: "Ulica i broj, Barić",
          radnoVreme: "Svaki dan 9–18h",
          telefon: "060 123 4567",
          deli: ["Hrana", "Voda"],
          prima: ["Ćebad", "Sredstva za čišćenje"],
          opis: "Ponesite ličnu kartu."
        }
      ]

   Polja koja nisu obavezna slobodno izostavi (npr. viber, radnoVreme).
   ===================================================================== */

window.PODACI = {

  // Datum poslednje izmene – prikazuje se na dnu aplikacije
  azurirano: "17.12.2026.",

  // ---------------------------------------------------------------
  // OBAVEŠTENJA – kratke poruke na vrhu početne strane
  // vazno: true  -> crvena (hitna) poruka
  // ---------------------------------------------------------------
  obavestenja: [
    {
      tekst: "Dobro došli! Ovde možete naći brojeve ljudi koji pomažu i mesta gde se deli pomoć.",
      vazno: false
    }
  ],

  // ---------------------------------------------------------------
  // HITNI BROJEVI – uvek vidljivi na početnoj strani
  // ---------------------------------------------------------------
  hitni: [
    { naziv: "Hitna pomoć", broj: "194" },
    { naziv: "Policija",    broj: "192" },
    { naziv: "Vatrogasci",  broj: "193" },
    { naziv: "Hitni slučajevi (EU)", broj: "112" }
  ],

  // ---------------------------------------------------------------
  // KATEGORIJE POMOĆI
  // id       – kratka oznaka bez razmaka i kvačica (koristi se u linku)
  // ikona    – bilo koji emoji
  // boja     – boja kartice (može ostati kako jeste)
  // kontakti – lista ljudi/firmi koje pomažu
  //
  // Polja kontakta:
  //   ime, telefon            (obavezno)
  //   opis, lokacija, radnoVreme, viber (true/false), napomena (neobavezno)
  // ---------------------------------------------------------------
  kategorije: [
    {
      id: "instalacije",
      naziv: "Instalacije",
      opis: "Struja, voda, kanalizacija, grejanje",
      ikona: "🔧",
      boja: "#2563eb",
      kontakti: []
    },
    {
      id: "gradjevinski",
      naziv: "Građevinski materijal",
      opis: "Cement, cigla, gips, alat",
      ikona: "🧱",
      boja: "#ea580c",
      kontakti: []
    },
    {
      id: "majstori",
      naziv: "Majstori i radna snaga",
      opis: "Zidari, moleri, pomoć u čišćenju",
      ikona: "👷",
      boja: "#ca8a04",
      kontakti: []
    },
    {
      id: "veterinari",
      naziv: "Veterinari",
      opis: "Pomoć za kućne ljubimce i stoku",
      ikona: "🐾",
      boja: "#16a34a",
      kontakti: []
    },
    {
      id: "zdravlje",
      naziv: "Zdravlje i lekovi",
      opis: "Lekari, apoteke, psihološka podrška",
      ikona: "🩺",
      boja: "#dc2626",
      kontakti: []
    },
    {
      id: "hrana",
      naziv: "Hrana i voda",
      opis: "Paketi hrane, pijaća voda, obroci",
      ikona: "🍞",
      boja: "#d97706",
      kontakti: []
    },
    {
      id: "smestaj",
      naziv: "Smeštaj",
      opis: "Privremeni smeštaj za porodice",
      ikona: "🏠",
      boja: "#7c3aed",
      kontakti: []
    },
    {
      id: "prevoz",
      naziv: "Prevoz",
      opis: "Prevoz ljudi, stvari i materijala",
      ikona: "🚐",
      boja: "#0891b2",
      kontakti: []
    },
    {
      id: "odeca",
      naziv: "Odeća i higijena",
      opis: "Odeća, obuća, ćebad, higijenski paketi",
      ikona: "🧥",
      boja: "#db2777",
      kontakti: []
    },
    {
      id: "volonteri",
      naziv: "Volonteri",
      opis: "Prijavi se da pomažeš",
      ikona: "🤝",
      boja: "#0d9488",
      kontakti: []
    }
  ],

  // ---------------------------------------------------------------
  // MESTA ZA DONACIJE – gde se pomoć preuzima ili ostavlja
  //
  // Polja:
  //   naziv, adresa              (obavezno)
  //   radnoVreme, telefon, opis  (neobavezno)
  //   deli:   lista stvari koje se mogu PREUZETI
  //   prima:  lista stvari koje se mogu DONIRATI (ostaviti)
  //   mapa:   link sa Google mapa (neobavezno – ako ga nema,
  //           aplikacija sama traži adresu na mapi)
  // ---------------------------------------------------------------
  donacije: []
};
