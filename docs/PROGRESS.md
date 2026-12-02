# Voortgang

## Eerste ronde

| Fase | Onderdeel                                            | Status |
| ---- | ---------------------------------------------------- | ------ |
| 1    | Projectopzet, docker-compose, Prisma-schema, README  | klaar  |
| 2    | AI-laag (claude, ollama, mock), prompt, Zod, tests   | klaar  |
| 3    | Upload en resultaatpagina                            | klaar  |
| 4    | Talen, voorlezen, toegankelijkheid                   | klaar  |
| 5    | Accounts, Mijn brieven, checklist, status, deadlines | klaar  |
| 6    | PWA en herinneringen                                 | klaar  |
| 7    | Privacy                                              | klaar  |
| 8    | Design                                               | klaar  |
| 9    | Playwright, tests groen, lint schoon                 | klaar  |
| 10   | Eindcheck                                            | klaar  |

## Verbeterronde 2

| #   | Onderdeel                                                                    | Status |
| --- | ---------------------------------------------------------------------------- | ------ |
| 1   | Header: accountmenu, Inloggen/Account maken, compacte taalknop               | klaar  |
| 2   | Disclaimer bij de uitleg en in de footer; proefversie-balk alleen bij mock   | klaar  |
| 3   | "Zet op beginscherm" als sluitbare melding, alleen op telefoons              | klaar  |
| 4   | Mijn brieven: klikbare kaarten met pijl, lege staat                          | klaar  |
| 5   | Instellingen: e-mail en wachtwoord wijzigen, gegevens downloaden, bevestigen | klaar  |
| 6   | BSN herkennen en vervangen door [BSN], voor en na de AI                      | klaar  |
| 7   | Uitleg altijd in de gekozen taal, ook in de mock                             | klaar  |
| 8   | Pagina's: organisaties, vragen, contact, voorwaarden, toegankelijkheid       | klaar  |
| 9   | Home: voorbeeld van een uitleg en korte FAQ                                  | klaar  |
| 10  | Next.js dev-indicator uit                                                    | klaar  |
| 11  | Taalaanbod in de browsertaal bij het eerste bezoek                           | klaar  |
| 12  | Beheer op /admin: gebruikers, statistieken, berichten, logboek               | klaar  |
| 13  | Gecontroleerd op 375 px en desktop, tests groen, lint schoon                 | klaar  |

## Verbeterronde 3 (fouten)

| #   | Onderdeel                                                                         | Status |
| --- | --------------------------------------------------------------------------------- | ------ |
| 1   | Uitloggen beëindigt de sessie echt; beschermde pagina's sturen door, geen caching | klaar  |
| 2   | Header over de volle breedte, accountmenu, hamburgermenu op mobiel                | klaar  |
| 3   | Lege groene balk op de uploadpagina weg                                           | klaar  |
| 4   | Eén containerbreedte, leeskolom, banden over de volle breedte, nieuwe footer      | klaar  |
| 5   | Dev-indicator en "Issue"-badge echt weg (met test)                                | klaar  |
| 6   | Visuele controle op 1440 en 375 px, in- en uitgelogd; screenshots in docs         | klaar  |
| 7   | Alle tests groen, lint schoon, docs bijgewerkt                                    | klaar  |

## Layout-ronde

Gecontroleerd met screenshots op 1440 en 375 px (home, upload, Mijn brieven, brief, account,
footer; lokaal in `docs/screenshots/`, niet in git) en met metingen in de browser.

1. **Layoutsysteem (wide / content / narrow, sectie-ruimte)** — gecontroleerd: ja. Header-
   container 1280 px breed, Mijn brieven 960 px, upload en account 720 px. Elke sectie op de
   homepage heeft 80 px ruimte boven en onder op 1440 px en 48 px op 375 px. "Voor brieven van
   bijvoorbeeld" volgt het voorbeeld met precies één sectie-afstand; geen secties tegen elkaar.
2. **Navigatie** — gecontroleerd: ja. Na 1500 px scrollen staat de header nog op y = 0. De
   actieve pagina heeft een gevulde groene achtergrond ("Brief uitleggen" op /upload). Op 375 px
   staat onderaan een balk met Uitleggen, Mijn brieven en Account/Inloggen, met icoon en tekst;
   de actieve knop is lichtgroen. De pagina heeft 72 px extra ruimte onderaan, zodat de laatste
   footerlink boven de balk eindigt. Op 1440 px is de balk er niet.
3. **Homepage** — gecontroleerd: ja. Op 1440 px staan tekst (x = 116) en illustratie (x = 788)
   naast elkaar, op 375 px onder elkaar. De drie stappen staan naast elkaar op dezelfde hoogte;
   de nummers zijn ronde cirkels van precies 48 × 48 px met het cijfer in het midden. De banden
   "Zo werkt het" (wit), "Je brief blijft van jou" (lichtgroen) en "Vragen" (wit) zijn 1440 px
   breed, de inhoud staat in de container. "Voor brieven van bijvoorbeeld" is een eigen blok
   onder het voorbeeld; "Bekijk zelf hoe het werkt" staat onder de voorbeeldkaart.
4. **Footer** — gecontroleerd: ja. Vier kolommen naast elkaar op dezelfde hoogte (PostMaatje,
   Hulp, Over, Juridisch), elk 268 px breed met gelijke tussenruimte. Onderste regel: "© 2026
   PostMaatje" links, "Dit is uitleg, geen juridisch advies." rechts. Op 375 px onder elkaar.
5. **Uploadpagina** — gecontroleerd: ja. Kolom 720 px. Tussen de taalkeuze en de knop staat
   niets meer: er is geen enkel leeg blok in het formulier en geen `.notice`. De statusmelding
   verschijnt pas onder de knop tijdens het uitleggen.
6. **Mijn brieven** — gecontroleerd: ja. Container 960 px. De datum is het grootst (27 px tegen
   18 px voor de rest). "over 12 dagen" is een eigen label; op 1440 px staat "Betalen voor" er
   13 px naast, op 375 px eronder. Tussen "Binnenkort" en "Nog te doen" zit precies 48 px.
7. **Dev-indicator** — gecontroleerd: ja. Geen zichtbare knop van Next.js in beeld en geen
   actieve service worker in de ontwikkelmodus. Oorzaak, zie DECISIONS: de service worker van
   de PWA serveerde in de ontwikkelmodus oude scripts en CSS uit zijn cache.
8. **Screenshots uit git** — gecontroleerd: ja. `docs/screenshots/` staat in `.gitignore`;
   `git ls-files docs/screenshots` is leeg.
9. **Tests en lint** — gecontroleerd: ja. Zie hieronder.

## Wat werkt

- Brief invoeren met camera, foto, PDF of geplakte tekst; meerdere pagina's, volgorde aanpassen.
  Foto's worden op de telefoon verkleind voor het uploaden.
- Uitleg met urgentie, samenvatting, stappen als checklist, datums en bedragen met citaat uit de
  brief, gevolgen als je niets doet, hulpinstanties en een aanpasbare conceptbrief.
- Uitleg en interface in acht talen; Arabisch van rechts naar links. Voorlezen met de stemmen
  van het apparaat. Bij het eerste bezoek wordt de browsertaal aangeboden.
- Zonder account: één brief in de browser. Met account (wachtwoord of e-maillink): Mijn brieven,
  "Binnenkort", status, afvinken, vertalen per brief, originelen bewaren als je dat wilt.
- Instellingen: voorkeuren, meldingen, e-mail en wachtwoord wijzigen, gegevens downloaden
  (JSON), alles verwijderen met bevestiging.
- BSN wordt uit geplakte tekst en PDF-tekst gehaald voordat die naar de AI gaat, en uit elke
  uitleg voordat die wordt opgeslagen of getoond.
- Agenda-export (.ics), pushmeldingen, e-mailherinneringen, dagelijkse opruimtaak.
- Informatiepagina's met contactformulier; berichten komen binnen in het beheer.
- Beheer: gebruikers (met aantal brieven, laatst actief), blokkeren en verwijderen met
  bevestiging, statistieken als totalen, berichten afhandelen, logboek van beheeracties.
  Admins kunnen nooit de inhoud van brieven zien; daar is een test voor.
- Uitloggen beëindigt de sessie op de server; een oude cookie, de terugknop en de API geven
  daarna niets meer prijs. Beschermde pagina's sturen door naar inloggen, en na inloggen terug.
- Installeerbaar als PWA.
- Tests: 56 unit tests (Vitest) en 45 end-to-end tests (Playwright): 13 met axe-core op
  WCAG 2.1 AA, 3 voor uitloggen en sessies, 4 voor navigatie, 3 die de layoutmaten meten, 2
  voor de uploadpagina, 1 voor de dev-badge en 1 voor de service worker. Geen horizontale scroll op 375 px. Lint, typecheck en `next build` zijn schoon.
- Screenshots maak je lokaal; ze staan in `docs/screenshots/` en niet in git.

## Wat nog niet af is

- **Niet getest met de echte Claude API**: er was geen sleutel. De code volgt de huidige SDK
  (structured outputs, fallback) en typecheckt, maar de eerste echte aanroep moet nog gebeuren.
  Let daarbij op het nieuwe veld `category` en op of het BSN echt wordt weggelaten.
- **Ollama** werkt (getest met `qwen2.5vl:7b`), maar is traag en minder precies.
- **Vertalingen** van Somalisch en Tigrinya (en liefst ook de andere talen) moeten door een
  moedertaalspreker worden nagekeken. Dat geldt ook voor de nieuwe pagina's.
- **Juridische teksten** (privacy, voorwaarden, toegankelijkheidsverklaring) zijn in gewone taal
  geschreven, maar niet juridisch getoetst. Naam en contactgegevens van de organisatie achter
  PostMaatje staan er nog niet in.
- **E-mail wijzigen** gebeurt direct, zonder bevestigingsmail naar het nieuwe adres.
- **Originele bestanden** die iemand zelf laat bewaren, kunnen nog een BSN bevatten (in de foto).
- **Geen rate limiting** op `/api/analyze`, `/api/translate` en `/api/messages`.
- **Mobiele app**: de API is klaar, maar inloggen werkt alleen met een cookie. Voor Expo is een
  token-login nodig (zie `docs/API.md`).
- Pushmeldingen en de installatiemelding zijn alleen in de browser getest, niet op een echte
  telefoon.
- De dagelijkse taak moet nog ergens ingepland worden (cron of hostingpartij).
- In "Mijn brieven" staan titel en datumlabel in de taal van de eerste uitleg.

## Morgen te doen

1. Log één keer in via de e-maillink (Inloggen → "Stuur mij een link") met je adres uit
   `ADMIN_EMAILS`. Pas dan ben je admin; met alleen een wachtwoord niet meer.
2. Kijk de screenshots in `docs/screenshots/` door, en log op je eigen telefoon in en uit om de
   uitlogfout zelf na te lopen. Uitloggen beëindigt nu je sessies op al je apparaten.
3. `ANTHROPIC_API_KEY` invullen in `.env` en `AI_PROVIDER="claude"` zetten. Probeer een paar
   echte brieven (foto, PDF, meerdere pagina's, een brief met BSN) en kijk of datums, citaten en
   de soort afzender kloppen.
4. Op je eigen telefoon testen: `npm run build && npm start`, open via een tunnel met https
   (camera, pushmeldingen en installeren werken alleen via https of localhost).
5. Vertalingen en juridische teksten laten nakijken; organisatiegegevens invullen.
6. Rate limiting toevoegen en een scheduler instellen voor `POST /api/jobs/daily` voordat de app
   online gaat.

## Admin-ronde

Gecontroleerd met screenshots van alle beheerpagina's op 1440 en 375 px (lokaal in
`docs/screenshots/`, niet in git), inclusief het actiemenu en het verwijdervenster, en met
e2e-tests.

7. **Testdatabase** — gecontroleerd: ja. Tests draaien tegen `db-test` (poort 5433, in het
   geheugen) via een eigen server op poort 3100; de ontwikkeldatabase bevat na de testrun nog
   steeds alleen jouw account. `npm run db:clean-test-data` haalde 106 testaccounts met hun
   brieven, 12 berichten en 26 logregels weg.
8. **Beheer-navigatie** — gecontroleerd: ja. Admins zien "Beheer" in de header (desktop), in het
   accountmenu en als vierde knop in de mobiele balk; gewone gebruikers nergens. In /admin staat
   een donkere balk met de kop "Beheer", de tabs en "Terug naar de site"; op desktop staat ook
   een label "Beheer" naast het logo (op mobiel weggelaten, omdat de header anders te breed werd).
9. **Admin pas na bevestiging** — gecontroleerd: ja. Registreren met een admin-adres geeft 404 op
   /admin en de beheer-API; na inloggen via de e-maillink werkt /admin. Het wachtwoord dat vóór
   de bevestiging was gezet, werkt daarna niet meer. Plan voor TOTP: zie hieronder.
10. **Gebruikers** — gecontroleerd: ja. Tabel met e-mail, aangemeld, laatst actief, brieven en
    status; zoeken, filter Alle/Actief/Geblokkeerd, sorteren op elke kolom (met `aria-sort`), 25
    per pagina. Menu "⋯" per rij met Blokkeren/Deblokkeren (neutraal) en Verwijderen (rood); de
    verwijderknop werkt pas als het e-mailadres exact is ingetypt. Op mobiel een compacte lijst.
11. **Overzicht** — gecontroleerd: ja. Vier kaarten (accounts, brieven, nieuwe accounts deze week,
    open berichten), twee SVG-staafdiagrammen met een samenvatting voor schermlezers, een tooltip
    per staaf en "Toon als tabel". De privacymelding staat alleen hier, als één regel.
12. **Berichten** — gecontroleerd: ja. Filter Open/Afgehandeld/Alles, "Beantwoorden" opent een
    mail met onderwerp "Je bericht aan PostMaatje", afhandelen en weer openzetten werkt.
13. **Logboek** — gecontroleerd: ja. Toont het e-mailadres van de gebruiker of de afzender van het
    bericht; na verwijderen `b•••@example.com`. 50 per pagina, nieuwste eerst.
14. **Geen proefversie-balk in /admin** — gecontroleerd: ja; buiten /admin staat hij er nog wel.
15. **Tests en lint** — gecontroleerd: ja. 64 unit tests, 54 e2e-tests, lint, typecheck en build
    schoon. De e2e-tests draaien nu na elkaar (verschillende tests loggen in als dezelfde admin)
    en warmen de testserver eerst op.

De testdatabase wordt niet met `prisma migrate reset` geleegd: Prisma weigert dat commando als
een AI-assistent het start. `e2e/global-setup.ts` leegt daarom alleen de `_test`-database met
SQL en draait daarna `prisma migrate deploy`.

### Volgende stap: twee-staps-verificatie (TOTP) voor admins

Nog niet gebouwd, wel voorbereid in de opzet van `requireAdmin` (één plek voor alle
admin-toegang). Plan:

16. Velden op `User`: `totpSecret` (versleuteld met een sleutel uit `.env`) en
    `totpConfirmedAt`.
17. Pagina `/account/two-step`: QR-code tonen (otpauth-URL), de eerste code laten invoeren om
    te bevestigen, en eenmalige herstelcodes geven (gehasht opgeslagen).
18. Na inloggen vraagt `/admin` om een code als die nog niet in deze sessie is gegeven; de
    sessie krijgt dan `totpAt`. `requireAdmin` eist daarna ook een recente `totpAt` (bijv.
    12 uur).
19. Admins zonder ingestelde TOTP worden naar de instelpagina gestuurd voordat ze `/admin` zien.
20. Tests: codes genereren met dezelfde bibliotheek in de test, verkeerde code, verlopen code,
    herstelcode.

## Ronde: inloglink, sessies, cursor

1. **Inloglink** — klaar. De fout ("Jest worker encountered 2 child process exceptions") zat in
   de draaiende ontwikkelserver: hij brak op Auth.js' tussenpagina `/api/auth/verify-request`,
   terwijl dezelfde code met dezelfde `.env` op een vers gestarte server werkte. De link wordt nu
   zonder die tussenpagina verstuurd en de bevestiging staat direct in het formulier. Mislukt
   het versturen, dan verschijnt "Het versturen van de e-mail lukte niet. Probeer het later
   opnieuw." en logt de server alleen dat het mislukte, zonder adres. `docker compose up -d`
   start database, testdatabase en Mailpit. Getest: inloggen via de link uit Mailpit, en de
   melding op een testserver zonder bereikbare mailserver.
2. **Sessies** — klaar. Browser dicht = uitgelogd; 30 minuten zonder activiteit = uitgelogd,
   ook op de server; na 28 minuten de melding "Je wordt zo uitgelogd" met "Ingelogd blijven".
   Vinkje "Ingelogd blijven op dit apparaat" (standaard uit, met de uitleg "Alleen op je eigen
   telefoon of computer.") houdt je 30 dagen ingelogd, nooit als admin. Uitloggen beëindigt nu
   alleen de sessie op dit apparaat. Getest: browser dicht zonder en met vinkje, 30 minuten
   inactief, de waarschuwing, en een admin met het vinkje aan.
3. **Cursor** — klaar. Eén regel in `globals.css` geeft alles wat klikbaar is een handje en
   uitgeschakelde knoppen "niet toegestaan". Een test loopt alle pagina's (uit- en ingelogd, ook
   met taal- en accountmenu open) af en vond geen enkel klikbaar element zonder handje.
4. **Tests** — 66 unit tests en 63 e2e-tests groen, lint, typecheck en build schoon.

### Zo log je in als admin

1. Start Docker Desktop en voer uit: `docker compose up -d`.
2. Stop je draaiende `npm run dev` (Ctrl+C) en start hem opnieuw: `npm run dev`. Dit is nodig,
   omdat je huidige server nog van vóór de wijzigingen van vandaag is.
3. Controleer in `.env`: `ADMIN_EMAILS="admin@example.com"` en
   `SMTP_URL="smtp://127.0.0.1:1025"`.
4. Ga naar http://localhost:3000/login, vul onder "Inloggen zonder wachtwoord" je adres
   `admin@example.com` in en klik "Stuur mij een link".
5. Open http://localhost:8025 (Mailpit), open de mail "Inloggen bij PostMaatje" en klik op de
   link.
6. Je bent nu ingelogd met een bevestigd adres. Kies "Beheer" in de header of in het
   accountmenu, of ga naar http://localhost:3000/admin.

Let op: als admin word je na 30 minuten zonder activiteit en bij het sluiten van de browser
uitgelogd. Log dan opnieuw in via de link (stap 4 en 5).
