# Statiegeld Buddy

Statiegeld Buddy is een mobiele, Nederlandstalige statiegeldcalculator. Het berekent direct het statiegeldbedrag en laat zien of de klant betaalt of geld terugkrijgt. De app werkt volledig in de browser en gebruikt geen account, backend of externe dienst.

## Projectstructuur

- `index.html` — entry point
- `css/` — mobiel-first stylesheet in aparte verantwoordelijkheden
- `js/core/` — staat, opslag, navigatie en financiële berekeningen
- `js/components/` — gedeelde categorie-, dialoog- en meldingscomponenten
- `js/pages/` — Berekenen, Overzicht, Instellen en Notities
- `js/services/` — delen/kopiëren en PWA-registratie
- `manifest.webmanifest` — installatiemetadata
- `service-worker.js` — offline app-shell cache
- `tests/calculator.test.mjs` — financiële eenheidstests

## Lokaal starten

Geen buildstap is nodig. Start vanuit de projectmap:

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173/`. Een HTTP-server is nodig voor ES modules en de service worker.

## GitHub-repository maken

1. Maak een nieuwe repository op GitHub.
2. `git init`
3. `git add .`
4. `git commit -m "Build Statiegeld Buddy"`
5. `git branch -M main`
6. `git remote add origin https://github.com/<gebruiker>/<repository>.git`
7. `git push -u origin main`

## GitHub Pages inschakelen

1. Open de repository op GitHub.
2. Kies **Settings → Pages**.
3. Kies **Deploy from a branch**.
4. Kies branch `main` en folder `/ (root)`.
5. Sla op en open de getoonde URL na enkele minuten.

Voorbeeld: `https://<gebruiker>.github.io/<repository>/`. Alle bestanden gebruiken relatieve paden voor repository-submappen.

## Installeren op Android

1. Open de Pages-URL in Chrome of een ondersteunde browser.
2. Open het browsermenu.
3. Kies **App installeren** of **Toevoegen aan hoofdscherm**.

## Installeren op iPhone/iPad

1. Open de Pages-URL in Safari.
2. Tik op **Delen**.
3. Kies **Zet op beginscherm**.

## Offline werking

Na de eerste succesvolle online-lading worden de app-shell, CSS, JavaScript, manifest en iconen gecached. Oude app-caches worden bij updates verwijderd; opgeslagen gebruikersgegevens blijven in de browser staan.

## Lokale gegevens

Categorieën, berekening, taal, thema, tekstgrootte, layout en notities worden uitsluitend in `localStorage` opgeslagen. Er is geen analytics, tracking, cloudopslag, account of backend.

Browserlokale opslag is niet versleuteld. Iemand met toegang tot hetzelfde browserprofiel kan gegevens lezen of wijzigen. Browsergegevens wissen verwijdert ook appgegevens.

## Tests

```bash
node tests/calculator.test.mjs
```

De test controleert de normale berekening, bedragen boven het aankoopbedrag, exact saldo, lege berekening, negatieve aantallen en comma/punt-invoer.