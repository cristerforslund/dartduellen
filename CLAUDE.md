# Dartduellen – instruktioner för Claude

Dartduellen är en installerbar webbapp (PWA) för dartträning. Den publiceras med GitHub Pages på https://dartduellen.se. Ägare: Crister Forslund.

## Regler (viktigast)

- **Fråga alltid ägaren innan du pushar till GitHub.** Allt som pushas till `main` publiceras direkt på dartduellen.se för alla användare. Beskriv först vad som ändrats, visa gärna skärmbilder, fråga "Ska jag skicka version X till GitHub?" och vänta på ett uttryckligt ja.
- Testversionen på claude.ai, https://claude.ai/artifact/Hz5Eszjrorrv191BKAHbhX, får uppdateras direkt, så att ändringar kan provas där innan de godkänns.
- **Ge alltid ägaren länken till testversionen efter varje uppdatering**, avslutad med en rad i stil med "Testa här: https://claude.ai/artifact/Hz5Eszjrorrv191BKAHbhX. När du är nöjd, säg till så skickar jag version X till GitHub." Säg också till om dartduellen.se och testversionen skiljer sig åt.
- Kommunicera på svenska.

## Struktur

- `index.html` – hela appen (HTML, CSS och JavaScript i en fil).
- `sw.js` – service worker. `VERSION` måste ändras vid varje ny version, annars får installerade enheter ingen uppdatering.
- `manifest.webmanifest`, `icons/`, `logo.png`, `og.jpg` – installation, ikoner, logga och förhandsbild.
- `fonts/` – egna typsnittsfiler (Barlow Condensed och Inter, SIL OFL).
- `vendor/` – qrcode-generator (MIT) och jsQR (Apache-2.0) för QR-överföring av statistik.
- `CNAME` – kopplar GitHub Pages till dartduellen.se. Ta inte bort.
- `LÄS-MIG.md` – guide för ägaren på svenska.

## Ny version

1. Gör ändringen i `index.html`.
2. Uppdatera versionsnumret (format `ÅÅÅÅ-MM-DD.n`) på tre ställen: `VERSION` i `sw.js`, sidfoten i `index.html` ("Dartduellen · version …") och raden **Version:** i `LÄS-MIG.md`.
3. Lägg nya filer som appen behöver offline i listan `FILES` i `sw.js`.
4. Testa i webbläsare: mobil- och iPad-storlek, ljust och mörkt läge, både med och utan internet.
5. Fråga ägaren innan push (se ovan).

## Att tänka på

- Statistik sparas lokalt per adress (localStorage). Byt inte domän och ändra inte lagringsnycklarna (`dd-hist`, `dd-cfg` med flera) utan migrering.
- Uppdateringar når enheterna via rutan "En ny version av Dartduellen finns". Sidan laddas bara om när användaren trycker på knappen.
