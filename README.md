# Pomoć Barić 💛

Jednostavna aplikacija za ljude u Bariću. Ljudi izaberu vrstu pomoći (instalacije, građevinski materijal, veterinari, hrana, smeštaj…) i odmah dobiju **brojeve telefona** ljudi koji pomažu. Mogu i da vide **gde se preuzimaju ili ostavljaju donacije**, sa dugmetom za mapu.

- Radi na telefonu i računaru. Na telefonu može da se „instalira“ kao aplikacija (*Dodaj na početni ekran*).
- Radi i bez interneta: prikazuje poslednje učitane podatke.
- Ima pretragu koja radi i bez kvačica (npr. `elektricar`).
- Dugme **Pozovi** odmah zove broj. Tu su i dugmad **Viber** i **Kopiraj broj**.

---

## ✏️ Kako da dodam ili izmenim brojeve

Sve se menja u **jednom fajlu: `podaci.js`**. U ostale fajlove ne treba dirati.

1. Na GitHub-u otvori fajl `podaci.js` i klikni olovku ✏️ (*Edit*).
2. Nađi kategoriju (npr. `veterinari`) i u njenu listu `kontakti: [ ... ]` dodaj novi kontakt:

```js
{
  ime: "Jovan – veterinar",
  telefon: "064 123 4567",
  opis: "Izlazak na teren, stoka i ljubimci",
  lokacija: "Barić",
  radnoVreme: "0–24h",
  viber: true
},
```

3. Klikni **Commit changes**. Sajt se osveži za oko minut.

**Pravila da ništa ne pukne:**
- tekst uvek stoji pod navodnicima: `"ovako"`;
- posle svakog kontakta ide zarez `,`;
- ne briši zagrade `{ }` i `[ ]`.

**Mesto za donacije** se dodaje isto, u listu `donacije: [ ... ]`. Polja su `naziv`, `adresa`, `radnoVreme`, `telefon`, `deli` (šta se može preuzeti) i `prima` (šta se može donirati).

**Nova kategorija** se dodaje u listu `kategorije`. Treba joj `id` (bez razmaka i kvačica), `naziv`, `opis`, `ikona` (bilo koji emoji) i `boja`.

**Obaveštenja** na vrhu strane se menjaju u listi `obavestenja`. Sa `vazno: true` poruka je crvena.

> ⚠️ Stavke sa `primer: true` su samo primeri sa izmišljenim brojevima. U aplikaciji imaju oznaku **PRIMER**. Obriši ih ili ih zameni pravim podacima.

Ne zaboravi da promeniš i datum u polju `azurirano`.

---

## 🌍 Kako da aplikacija bude dostupna na internetu (besplatno)

1. Na GitHub-u otvori repozitorijum, pa **Settings → Pages**.
2. Pod *Source* izaberi **Deploy from a branch**.
3. Izaberi granu (`main`) i folder **/ (root)**, pa klikni **Save**.
4. Posle par minuta adresa će biti nešto kao `https://<tvoje-ime>.github.io/<ime-repozitorijuma>/`. Taj link šalji ljudima (Viber grupe, Facebook…).

## 📱 Kako ljudi instaliraju aplikaciju na telefon

Ne treba Play prodavnica ni App Store. Ljudima se pošalje link, a oni ga dodaju na početni ekran:

**Android (Chrome):** otvori link → meni ⋮ gore desno → **Dodaj na početni ekran** / **Instaliraj aplikaciju**.

**iPhone (Safari):** otvori link u **Safari-ju** → dugme za deljenje (kvadrat sa strelicom ↑) → **Dodaj na početni ekran** (*Add to Home Screen*).

Posle toga se na telefonu pojavi ikonica „Pomoć Barić“, kao kod prave aplikacije. Kad se jednom otvori, radi i bez interneta. Kad ti izmeniš brojeve, ljudi automatski dobijaju nove čim otvore aplikaciju sa internetom.

## 🧪 Kako da je probam na svom računaru

Otvori fajl `index.html` duplim klikom i aplikacija radi odmah.

---

## Za programere

Čist HTML, CSS i JavaScript, bez build koraka i bez zavisnosti, da bi održavanje bilo što lakše.

| Fajl | Namena |
|---|---|
| `podaci.js` | svi podaci (kontakti, kategorije, donacije) |
| `index.html` | osnova stranice |
| `css/style.css` | izgled |
| `js/app.js` | prikaz, pretraga, rutiranje (`#/kategorija/<id>`, `#/donacije`) |
| `sw.js`, `manifest.webmanifest`, `ikone/` | PWA: instalacija i rad bez interneta |

Kada menjaš `css/` ili `js/`, povećaj verziju `KES` u `sw.js` (npr. `pomoc-baric-v2`).
