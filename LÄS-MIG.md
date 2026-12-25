# Dartduellen som app (PWA)

© 2026 Crister Forslund · dartduellen.se. Alla rättigheter förbehållna.
Kontakt: info@dartduellen.se

Den här mappen innehåller hela Dartduellen som en installerbar webbapp (PWA) för adressen **https://dartduellen.se**. Den fungerar på iPhone, iPad, Android och dator. Den fungerar utan internet när den väl är installerad, och den behöver ingen server eller databas.

**Version:** 2026-12-25.2. Samma nummer står längst ner på appens startsida.

## Vad som finns i mappen

| Fil / mapp | Vad den gör |
|---|---|
| `index.html` | Själva appen |
| `manifest.webmanifest` | Appens namn, ikon och färger när den installeras |
| `sw.js` | Gör att appen fungerar utan internet och hittar nya versioner |
| `CNAME` | Talar om för GitHub att sidan ska visas på dartduellen.se |
| `logo.png` | Loggan överst i appen |
| `og.jpg` | Förhandsbilden som visas när länken delas i chattar och sociala medier |
| `icons/` | Appikoner för hemskärmen |
| `fonts/` | Typsnitten, så att appen ser rätt ut även offline |
| `vendor/` | Hjälpprogram som skapar och läser QR-koder och skapar PDF (MIT- och Apache-licens) |

Alla filer och båda mapparna måste laddas upp tillsammans.

## Besöksstatistik

Appen räknar besök anonymt med GoatCounter, utan kakor och utan personuppgifter. Statistiken finns på **https://dartduellen.goatcounter.com** (logga in med ditt GoatCounter-konto). Där syns besök per dag, land, mobil eller dator och varifrån besökarna kom. Under **Events** syns hur många gånger varje spel har startats, till exempel `start-501`, `start-b27` och `start-d99s` (99 Darts på 19). Besök när appen används utan internet räknas inte.

---

## Steg 1: Lägg upp appen på GitHub

Gör det här på en dator.

1. Skapa ett gratis konto på **github.com** och logga in. Användarnamnet syns inte för besökarna, eftersom de använder dartduellen.se.
2. Klicka på **+** uppe till höger och välj **New repository**.
3. Skriv `dartduellen` som **Repository name** och välj **Public**. Klicka **Create repository**.
4. Klicka på länken **uploading an existing file** på sidan som visas.
5. Packa upp zip-filen. Öppna mappen `dartduellen-pwa` och markera **allt innehåll i den**: `index.html`, `sw.js`, `manifest.webmanifest`, `CNAME`, `logo.png`, `og.jpg`, `LÄS-MIG.md` och mapparna `fonts` och `icons`. Dra in allt i webbläsarfönstret.
   - Dra innehållet, inte själva mappen. Filen `index.html` måste ligga överst och inte i en undermapp.
6. Klicka på den gröna knappen **Commit changes** längst ner.
7. Gå till **Settings** (fliken överst), sedan **Pages** i menyn till vänster.
8. Under **Build and deployment** väljer du **Source: Deploy from a branch**, **Branch: main** och mappen **/ (root)**. Klicka **Save**.
9. Under **Custom domain** ska det stå `dartduellen.se`. Det fylls i automatiskt tack vare filen `CNAME`. Står det inget, skriv `dartduellen.se` och klicka **Save**.

Låt fliken vara öppen och gå vidare till steg 2.

---

## Steg 2: Peka dartduellen.se till GitHub

Det här görs hos företaget där du registrerade domänen, till exempel Loopia, One.com, Binero, Inleed eller Ballou. Logga in där och leta upp **DNS-inställningar** för dartduellen.se. Det kan också heta *DNS-editor*, *Hantera DNS* eller *Zonfil*.

### Så hittar du rätt hos Loopia

1. Logga in i **Loopia Kundzon** på loopia.se.
2. Klicka på domännamnet **dartduellen.se** och välj **DNS** (kan heta **DNS-editor**) i rutan som visas.
3. I DNS-editorn finns redan två rader: **@** (själva domänen, dartduellen.se) och **www**. Klicka på en rad för att se dess poster.
4. Loopia kräver att du **tar bort de befintliga posterna under både @ och www** innan du kan lägga in nya. Det är Loopias parkeringssida som ligger där. Rör inte MX- och TXT-poster om du har e-post på domänen.
5. Under **@**: klicka **Lägg till ny post**, välj typ **A**, sätt **TTL 3600** och skriv första IP-adressen nedan som mål. Spara. Upprepa för alla fyra A-posterna och sedan de fyra AAAA-posterna.
6. Under **www**: lägg till en post av typen **CNAME** med målet `DITTANVÄNDARNAMN.github.io.` Loopia vill ibland ha en punkt sist. Spara.
7. Ändringar hos Loopia slår oftast igenom inom en timme.

Står det inte **ns1.loopia.se** och **ns2.loopia.se** som namnservrar på whois.loopia.se används inte Loopias DNS. Då kan ändringarna inte göras här, och du behöver kontakta Loopias support.

Knapparna kan heta lite olika i olika delar av Loopia. Söker du på "A och CNAME" på support.loopia.com hittar du deras egna bildguider.

1. **Ta bort** eventuella befintliga poster av typen **A**, **AAAA** och **CNAME** för `@` (själva domänen) och för `www`. Ofta finns det en "parkeringssida" från domänföretaget. Rör inte poster av typen MX eller TXT, de gäller e-post.
2. **Lägg till fyra A-poster** för `@` (kan också heta *tomt värdnamn* eller `dartduellen.se`):

   | Typ | Namn | Värde |
   |---|---|---|
   | A | @ | `185.199.108.153` |
   | A | @ | `185.199.109.153` |
   | A | @ | `185.199.110.153` |
   | A | @ | `185.199.111.153` |

3. **Lägg till fyra AAAA-poster** för `@`. De är för nyare internetanslutningar och rekommenderas:

   | Typ | Namn | Värde |
   |---|---|---|
   | AAAA | @ | `2606:50c0:8000::153` |
   | AAAA | @ | `2606:50c0:8001::153` |
   | AAAA | @ | `2606:50c0:8002::153` |
   | AAAA | @ | `2606:50c0:8003::153` |

4. **Lägg till en CNAME-post** för `www`, så att även www.dartduellen.se fungerar:

   | Typ | Namn | Värde |
   |---|---|---|
   | CNAME | www | `DITTANVÄNDARNAMN.github.io` |

   Byt `DITTANVÄNDARNAMN` mot ditt användarnamn på GitHub.
5. Spara.

---

## Steg 3: Slå på https

1. Gå tillbaka till **Settings → Pages** på GitHub och ladda om sidan.
2. Vänta tills det står att DNS-kontrollen är godkänd (*DNS check successful*). Det tar oftast 10–60 minuter, men kan ta upp till ett dygn.
3. Kryssa i **Enforce HTTPS**. Är rutan gråmarkerad behöver GitHub mer tid för att skapa certifikatet. Vänta en stund och ladda om.
4. Öppna **https://dartduellen.se** och kontrollera att appen startar.

**Rekommenderat:** verifiera domänen så att ingen annan kan ta över den på GitHub. Klicka på din profilbild, välj **Settings → Pages → Add a domain**, skriv `dartduellen.se` och följ instruktionen. Du lägger då till en TXT-post hos domänföretaget på samma sätt som i steg 2.

---

## Steg 4: Installera appen på enheterna

Skicka **https://dartduellen.se** till dig själv och till dina kompisar. När länken delas visas förhandsbilden med darttavlan i de flesta appar. Sedan installerar var och en så här:

**iPhone och iPad**
1. Öppna adressen i **Safari**.
2. Tryck på **Dela**-knappen (rutan med en pil uppåt).
3. Välj **Lägg till på hemskärmen** och tryck **Lägg till**.
4. Öppna appen från ikonen på hemskärmen, inte från Safari.

**Android**
1. Öppna adressen i **Chrome**.
2. Tryck på menyn **⋮** och välj **Installera app** eller **Lägg till på startskärmen**.

**Dator (Chrome eller Edge)**
1. Öppna adressen.
2. Klicka på installationsikonen till höger i adressfältet, eller välj **Installera Dartduellen** i menyn.

Öppna appen en gång med internet efter installationen. Därefter fungerar den även utan internet.

---

## Steg 5: Uppdatera appen

Ändringar som görs i Claude-versionen av appen (länken på claude.ai) **når inte automatiskt** den installerade appen. Den installerade appen är en egen kopia. Så här uppdaterar du:

1. Be Claude om ändringen och om ett nytt PWA-paket. Varje nytt paket har ett nytt versionsnummer.
2. Öppna repositoryt på GitHub, klicka **Add file → Upload files**, dra in allt innehåll i den nya mappen och klicka **Commit changes**. De gamla filerna ersätts.
3. På varje enhet hämtas den nya versionen i bakgrunden nästa gång appen öppnas med internet. Då visas rutan **"En ny version av Dartduellen finns."** längst ner. Tryck **Uppdatera nu**.
   - Tryck gärna mellan matcher. En pågående match avbryts när appen laddas om, men all sparad statistik ligger kvar.
   - Det kan ta några minuter innan GitHub visar den nya versionen.

**Viktigt:** Ladda alltid upp den nya `sw.js` tillsammans med resten. Det är den filen som berättar för enheterna att det finns en ny version.

---

## Training Academy

Dartduellen Training Academy är ett träningsprogram som binder ihop appens befintliga övningar till en plan. Det finns inga nya spel, utan Academy talar om vad man ska träna, när och varför, och följer upp resultaten. Man öppnar den med knappen **Academy** uppe till höger på startsidan. Info-sidan har ett avsnitt om Training Academy med en kort beskrivning av varje del: Min träningsplan, 8 Week Challenge, Benchmark, Min utveckling, Min Dartcoach och hur man tränar på flera enheter.

**Dagens träning.** Överst på startsidan visas dagens pass med en Starta-knapp. På vilodagar visas i stället det som Min Dartcoach föreslår.

**Träningsambition.** Spelaren väljer hur mycket tid hen vill lägga, och veckoschemat anpassas efter det. Tiden är beräknad på 25 minuter per pass, utan pauser.

| Ambition | Träningsdagar | Pass per vecka | Tid per vecka |
|---|---|---|---|
| Motionären | måndag, torsdag, söndag | 3 | 75 min |
| Klubbspelaren | måndag, tisdag, torsdag, fredag, söndag | 5 | 125 min |
| Tävlingsspelaren | som Klubbspelaren, två pass per dag | 10 | 250 min |

**Min träningsplan.** Veckoschemat har fem träningsdagar och två vilodagar. Motionären och Klubbspelaren kör pass 1, och Tävlingsspelaren kör båda passen. Under 8 Week Challenge kör alla även söndagens pass 2.

| Dag | Fokus | Pass 1 | Pass 2 |
|---|---|---|---|
| Måndag | Scoring | 99 Darts – 20 | 99 Darts – 19 |
| Tisdag | Dubblar | Bob's 27 | Utgångar 2–40 eller 41–80 |
| Onsdag | Vilodag | | |
| Torsdag | Checkout | Utgångar på spelarens nivå | 121 Checkout |
| Fredag | Matchträning | 501 mot datorn | 301 eller Cricket mot datorn |
| Lördag | Vilodag eller tävlingsspel | | |
| Söndag | Veckotest | JDC Challenge | Spelarens utvecklingsområde |

- Starta-knappen öppnar rätt övning med rätt inställningar. Utgångar och 121 Checkout körs med 20 rundor eller försök. Motståndare och antal legs i matcherna väljer man på startsidan.
- Ett pass bockas av automatiskt när övningen har spelats samma dag. Ett missat pass kan köras i efterhand, upp till tre dagar senare i samma vecka (till och med söndag), med Starta-knappen på den dagen. Pass som spelas på sin egen dag räknas alltid först till den dagen.
- **Utgångar på spelarens nivå** på torsdagar är det lägsta intervallet där de tre senaste passen ligger under 50 % lyckade (2–40), 40 % (41–80) eller 30 % (81–120). Har man inte spelat ett intervall väljs det.
- **Spelarens utvecklingsområde** på söndagar är det område som Min Dartcoach prioriterar högst. Under 8 Week Challenge kör alla ambitioner det passet, även Motionären och Klubbspelaren.

**8 Week Challenge.** Ett program på 56 dagar som startar den dag man trycker på knappen. Man följer sitt vanliga veckoschema och lägger extra vikt vid veckans fokus. Varje vecka har ett förslag på extra pass. Under challengen får alla ambitioner söndagens pass 2, spelarens utvecklingsområde, så att svagaste området tränas varje vecka. Det ger Motionären 4 pass (100 min) och Klubbspelaren 6 pass (150 min) per vecka.

| Vecka | Fokus |
|---|---|
| 1 | Nulägesanalys och individuella mål (Benchmark) |
| 2 | Ditt svagaste område enligt Benchmark vecka 1 |
| 3 | Ditt näst svagaste område enligt Benchmark vecka 1 |
| 4 | Checkout och halvtidsavstämning (Benchmark) |
| 5 | Svagast vid halvtid, enligt Benchmark vecka 4 |
| 6 | Näst svagast vid halvtid, enligt Benchmark vecka 4 |
| 7 | Matchspel och prestationspress, med 99 Darts på tid som extra pass |
| 8 | Sluttest och utvärdering (Benchmark) |

**Veckoteman efter Benchmark.** Vecka 2, 3, 5 och 6 väljs efter spelarens egna testresultat. Appen jämför varje område med ett riktvärde och väljer de två som ligger längst under. Riktvärdena är desamma som för Klubbspelaren hos Min Dartcoach. Ordningen blir densamma oavsett ambition, eftersom alla riktvärden ändras lika mycket.

| Område | Test | Riktvärde | Extra pass |
|---|---|---|---|
| Scoring | 99 Darts – 20 och 19 | 15 × T20, 13 × T19 | 99 Darts – 20 |
| Dubblar | Bob's 27 | 250 poäng | Bob's 27 |
| Precision | JDC Challenge | 450 poäng | JDC Challenge |
| Utgång på få pilar | 121 Checkout | 35 % lyckade | 121 Checkout |

Veckans tema visas när föregående Benchmark-vecka är slut. Saknas testresultat används ordningen Scoring, Dubblar. Saknas Benchmark vecka 4 används resultaten från vecka 1.

**Medalj.** Efter sluttestet vecka 8 får spelaren en medalj efter hur mycket hen har utvecklats sedan vecka 1. Appen räknar snittet av utvecklingen i de tester som gjorts både vecka 1 och vecka 8, och minst tre tester krävs. I 121 Checkout räknas 1 nivå som 2 %, så att målet 5 nivåer motsvarar målet 10 % i de andra testerna.

| Medalj | Utveckling i snitt |
|---|---|
| Brons | minst +3 % |
| Silver | minst +6 % |
| Guld | minst +10 % |
| Ingen medalj | under +3 % |

Under vecka 8 visas medaljen som preliminär under Min utveckling. När challengen är klar visas den i rutan *Challengen är klar*.

När de 56 dagarna har gått kan man starta en ny challenge, med den nya nivån som utgångspunkt. En challenge kan avbrytas med **Avbryt challenge**. Man trycker två gånger för att det inte ska ske av misstag.

**Dartduellens Benchmark.** Fem tester som visar var spelaren står. De finns alltid i rutan **Dartduellens Benchmark** under Academy, med en Starta-knapp för varje test. Där bockas ett test av när det har gjorts de senaste sju dagarna, eller under Benchmark-veckan om en challenge pågår. I 8 Week Challenge görs testerna vecka 1, 4 och 8, gärna fördelade på flera pass under veckan. Tester från de sju dagarna innan challengen startades räknas som vecka 1, så den som nyss har gjort Benchmark behöver inte göra om testerna. Testerna görs gärna när man börjar träna med Academy, så att Min Dartcoach har något att gå på.

| Test | Mäter | Mått |
|---|---|---|
| 99 Darts – 20 | Scoring | Antal T20 |
| 99 Darts – 19 | Alternativ scoring | Antal T19 |
| Bob's 27 | Dubblar | Poäng |
| JDC Challenge | Allroundförmåga | Poäng |
| 121 Checkout | Utgångsförmåga | Högsta nivå och andel lyckade försök |

**Min utveckling.** Visar testresultaten från start (vecka 1), halvtid (vecka 4) och slut (vecka 8) sida vid sida, och förändringen från start. Appen jämför snittet av alla pass av ett test under veckan, inte enskilda personbästan. Målet är 10 % bättre än startvärdet, och 5 nivåer högre i 121 Checkout.

**Min Dartcoach.** En regelbaserad coach, utan AI, som läser statistiken och jämför de senaste resultaten med riktvärden. Den visar upp till tre prioriterade områden med Starta-knappar, vilka områden som ligger på rätt nivå och vad som inte har testats än. Har coachen för lite statistik visar den knappen **Till Dartduellens Benchmark**, som leder ner till testerna.

| Område | Underlag | Riktvärde för Klubbspelaren | Rekommenderad träning |
|---|---|---|---|
| Scoring | 3-pilssnitt i 301/501, tripplar i 99 Darts, jämnhet mellan matcherna | snitt 45, 15 × T20, 13 × T19 | 99 Darts – 20 och 19 |
| Dubblar | Bob's 27, dubbelprocent i match | 250 poäng, 30 % | Bob's 27 |
| Korta utgångar | Utgångar 2–40 och 41–80 | 50 % och 35 % | Utgångar 2–40 och 41–80 |
| Kombinationsutgångar | Utgångar 81–120 | 20 % | Utgångar 81–120 |
| Höga utgångar | Utgångar 121–170 | 8 % | Utgångar 121–170 |
| Utgång på få pilar | Andel lyckade i 121 Checkout | 35 % | 121 Checkout |
| Precision | JDC Challenge, MPR i Cricket | 450 poäng, MPR 1,8 | JDC Challenge och Cricket |
| Matchspel | Vinster i de senaste matcherna | 50 % | 501, 301 och Cricket mot datorn |

För Motionären är riktvärdena 25 % lägre, och för Tävlingsspelaren 25 % högre. Matchspel prioriteras först när träningsresultaten ligger på rätt nivå.

**Träna på flera enheter.** Planen, ambitionen och 8 Week Challenge följer med när statistiken flyttas med QR-kod, under **Academy** eller **Statistik**. Resultaten i Min utveckling och avbockningarna räknas fram ur statistiken, så de blir likadana på båda enheterna. Om enheterna skiljer sig åt gäller detta:

- **Ambition:** det senaste valet gäller.
- **Challenge:** saknar en enhet challenge tas den andras över. Har båda varsin behålls den som startades senast.
- **Avbruten challenge:** följer inte med till den andra enheten.

Planen sparas lokalt under nyckeln `dd-plan`, bredvid statistiken i `dd-hist`.

---

## Bra att veta

- **Behåll adressen dartduellen.se.** Statistiken sparas per adress. Byter man adress senare måste alla installera om appen, och statistiken följer inte med.
- **Statistiken sparas på varje enhet för sig**, men kan flyttas med QR-kod: gå till **Statistik → Visa QR-kod** på enheten där du spelar, och **Statistik → Skanna QR-kod** på den andra. Statistiken läggs ihop och dubbletter hoppas över. Träningsplanen och 8 Week Challenge följer med, och samma knappar finns under **Academy**. Skanningen kräver att appen är öppnad från dartduellen.se.
- **Statistiken kan sparas som PDF** under **Statistik → Skapa PDF**, med kurvor och de senaste passen. På iPad och telefon öppnas dela-menyn så att den kan mejlas, skrivas ut eller sparas.
- **Tar man bort appen från hemskärmen raderas statistiken.** Uppdateringar raderar ingenting.
- **99 Darts på tid.** Under *Tid* på startsidan kan man välja 12 minuter för de 99 pilarna. En klocka räknar ned, blir röd och läser upp "En minut kvar" den sista minuten. Pilar som inte hinner kastas räknas som missar. Passet sparas med märkningen *på tid*. Pass på tid räknas inte i Benchmark, som alltid görs utan tid, men räknas som vanliga 99 Darts i träningsplanen och hos Min Dartcoach. I 8 Week Challenge är 99 Darts på tid extrapasset vecka 7.
- **Resultat efter passet.** Efter JDC Challenge, 99 Darts och Bob's 27 läser rösten upp resultatet och jämför med förra passet av samma övning: bättre, sämre, lika eller nytt personbästa. Förra gångens resultat står också i sammanställningen.
- **Nästa leg startar själv.** När datorn vinner ett leg i 301, 501 eller Cricket räknar knappen Nästa leg ned från 6, och sedan startar nästa leg av sig självt. Man kan alltså stå kvar vid kastlinjen. Det gäller inte när datorn vinner hela matchen, eller när man själv vinner legget.
- **Uppläsningen** använder rösterna som finns på enheten. Fler svenska röster laddar du ner på iPhone under *Inställningar → Hjälpmedel → Uppläst innehåll → Röster*.
- **Ingen data skickas någonstans.** Appen körs helt på enheten.
- **Förnya domänen.** dartduellen.se måste förnyas hos domänföretaget, oftast en gång per år. Slå gärna på automatisk förnyelse.
- **Typsnitten** Barlow Condensed och Inter används enligt SIL Open Font License. Licenstexterna ligger i mappen `fonts`.

## Felsökning

| Problem | Lösning |
|---|---|
| dartduellen.se visar domänföretagets parkeringssida | DNS-ändringen har inte slagit igenom än, eller så ligger den gamla A-posten kvar. Kontrollera steg 2 och vänta. |
| GitHub säger *DNS check unsuccessful* | Kontrollera att alla fyra A-poster finns och att inga andra A-poster ligger kvar för @. Vänta och klicka **Check again**. |
| Webbläsaren varnar för osäker anslutning | Certifikatet är inte klart. Vänta och slå sedan på **Enforce HTTPS**. |
| Adressen visar "404" | Kontrollera att `index.html` ligger direkt i repositoryt och inte i en undermapp. |
| Appen ser ut som en vanlig webbsida på iPhone | Öppna den från hemskärmsikonen, inte från Safari. |
| Uppdateringsrutan dyker inte upp | Kontrollera att nya `sw.js` laddades upp. Stäng appen helt och öppna den igen med internet. |
| Förhandsbilden syns inte i en chatt | Vissa appar sparar gamla förhandsbilder. Skicka länken i ett nytt meddelande, eller vänta ett dygn. |
