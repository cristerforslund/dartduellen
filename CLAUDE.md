# Dartduellen – minne och instruktioner för Claude

Dartduellen är en installerbar webbapp (PWA) för dartträning, utan server eller databas. Den publiceras med GitHub Pages på https://dartduellen.se (repo `cristerforslund/dartduellen`, gren `main`). Ägare: Crister Forslund, kontakt info@dartduellen.se. All kommunikation sker på svenska.

## Arbetsregler (viktigast)

1. **Fråga alltid ägaren innan du pushar till GitHub.** Allt på `main` publiceras direkt för alla användare. Beskriv ändringen, visa gärna skärmbilder och fråga "Ska jag skicka version X till GitHub?". Vänta på ett uttryckligt ja.
2. **Testversionen** på https://claude.ai/artifact/Hz5Eszjrorrv191BKAHbhX får uppdateras direkt (verktyget `claude-artifacts`, `read_artifact`/`publish_files` med `index.html` och övriga filer), så att ändringar kan provas där först.
   Testversionen är en egen variant av `index.html` (typsnitt från Google Fonts, QR- och PDF-bibliotek från CDN, ingen service worker, inget versionsnummer i sidfoten). Ersätt den aldrig med repo-filen; för över samma ändringar med `edit_version`. Den är publik, så ange `shared_live: "public"` och `artifact_title: "Dartduellen"`.
3. **Avsluta varje uppdatering med länken**: "Testa här: https://claude.ai/artifact/Hz5Eszjrorrv191BKAHbhX. När du är nöjd, säg till så skickar jag version X till GitHub." Säg till om dartduellen.se och testversionen skiljer sig åt.
4. Ändra en sak i taget, en commit per version, med svensk commit-text i stil med `Område: vad som ändrats (version ÅÅÅÅ-MM-DD.n)`.
5. Skriv kort och enkelt för ägaren, som inte är programmerare. Användartexter i appen skrivs på enkel svenska utan anglicismer (utom etablerade namn som Cricket, Checkout, Benchmark).

## Ny version – checklista

1. Ändra i `index.html`.
2. Höj versionen (`ÅÅÅÅ-MM-DD.n`, n börjar om på 1 varje dag) på tre ställen: `VERSION` i `sw.js`, sidfoten i `index.html` ("Dartduellen · version …") och raden **Version:** i `LÄS-MIG.md`.
3. Nya filer som behövs offline läggs i `FILES` i `sw.js`.
4. Uppdatera `LÄS-MIG.md` och Info-sidan i appen när en funktion läggs till eller ändras.
5. Testa med Playwright: mobil- och iPad-storlek, ljust och mörkt läge, med och utan internet.
6. Publicera till testversionen, ge länken, vänta på ja, pusha sedan.

## Filer

| Fil | Innehåll |
|---|---|
| `index.html` | Hela appen i en fil (~2000 rader): CSS överst, vyer, sedan ett stort `<script>`. |
| `sw.js` | Service worker. Cache-först, `VERSION` styr cachen, `skip`-meddelande aktiverar ny version. |
| `manifest.webmanifest` | Namn, ikoner, färg `#0c110f`. |
| `fonts/` | Barlow Condensed och Inter (SIL OFL) + `fonts.css`. |
| `vendor/` | `qrcode.js` (MIT), `jsQR.js` (Apache-2.0), `jspdf.umd.min.js` (MIT, för PDF). |
| `icons/`, `logo.png`, `og.jpg` | Ikoner, logga ("Spela – Träna – Utvecklas") och delningsbild. |
| `CNAME` | Kopplar Pages till dartduellen.se (domän hos Loopia). Ta aldrig bort. |
| `LÄS-MIG.md` | Ägarens guide: publicering, DNS, installation, Training Academy, felsökning. |

## Appens innehåll

**Vyer i `index.html`:** `setupView` (startsida), `gameView`, `statsView`, `academyView`, `infoView`. Välkomsttexten (Spela, Träna, Utvecklas) visas för nya besökare (`dd-intro`) och ligger sedan överst på Info.

**Spel mot datorn:** 301, 501 och Cricket. Motståndarnivå (`LEVELS`, ungefärligt 3-pilssnitt), först till 1/2/3/5/7 legs, vem börjar, dubbelstatistik av/på (ger dubbelprocent), röstuppläsning.

**Träning utan motståndare:** Utgångar (2–40, 41–80, 81–120, 121–170, Blandat; 10/20/30 rundor), 121 Checkout, JDC Challenge (färger brons 1000, silver 1150, guld 1300, visas som små t-shirts), Bob's 27, 99 Darts på 20 eller 19 (pil för pil, räknar tripplar, nedräkning av pilar).

**Statistik:** historik, kurvor, PDF-export (jsPDF, delningsmeny på iPad/telefon), QR-överföring mellan enheter (statistik slås ihop, dubbletter hoppas över; plan och challenge följer med).

**Training Academy** (knappen Academy, uppe till höger): ambitionerna Motionären (`pub`, 3 pass/v), Klubbspelaren (`club`, 5 pass/v) och Tävlingsspelaren (10 pass/v); veckoschema (`DAYS`), Dagens träning överst på startsidan, 8 Week Challenge, Dartduellens Benchmark (egen ruta med Starta-knappar), Min utveckling (vecka 1/4/8, mål +10 %) och Min Dartcoach (regelbaserad, `coach()`, riktvärden ±25 % per ambition). Detaljerade tabeller finns i `LÄS-MIG.md` under "Training Academy".

## Viktiga kodställen

- `store.get/set` (rad ~670) – JSON-wrapper runt localStorage.
- `cfg` – inställningar (`dd-cfg`); `S` – pågående matchtillstånd.
- `startMatch()`, `saveHistory()` (sparar max 2000 poster i `dd-hist`), `cpuTurn()`.
- Speltyp: `isC()` Cricket, `isT()` träning, `isB/isN/isK/isJ` för Bob's 27, 99 Darts, 121 Checkout, JDC.
- `render*`-funktioner för spelplan, knappsats och logg; `renderStats()`, `renderHomeChart()`.
- `mergeHist()`, `mergePlan()`, `showQR()` – QR-överföring.
- `pdf*`-funktioner – PDF.
- `plan`, `savePlan()`, `AMB`, `DAYS`, `coach()`, `renderAcademy()`, `renderAcadHome()`, `acadClick()` – Academy.
- `countStart(gameId(cfg))` – GoatCounter-event `start-…` (t.ex. `start-501`, `start-b27`, `start-d99s`).

## Lagring (ändra aldrig nycklar utan migrering)

`dd-hist` (historik), `dd-cfg` (inställningar), `dd-plan` (Academy), `dd-intro`, `dd-voice`, `dd-voiceuri`, `dd-showboard`, `dd-statsview`, `dd-pdfname`. Statistiken sparas per adress, så domänen får inte bytas. Att ta bort hemskärmsappen raderar statistiken.

## Att tänka på

- Uppdateringar når enheterna via rutan "En ny version av Dartduellen finns"; sidan laddas bara om när användaren trycker på knappen.
- Ingen data lämnar enheten. Enda externa anrop är anonym besöksräkning med GoatCounter (dartduellen.goatcounter.com, utan kakor).
- Ljust och mörkt tema via `prefers-color-scheme` och `data-theme`.
- Dubbeltryckszoom är avstängd för iPad/iPhone; behåll det.
- Ingen byggprocess: filerna publiceras precis som de ligger.
