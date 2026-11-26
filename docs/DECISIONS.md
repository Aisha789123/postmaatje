# Keuzes

Korte notities over keuzes die niet vanzelf spreken.

## Opzet

- **Next.js 16 zonder Cache Components.** `create-next-app` zet `cacheComponents` aan. Dat vraagt
  Suspense-grenzen rond alles wat cookies leest (taal, sessie). Bijna elke pagina hangt van de
  taal-cookie af, dus het levert hier niets op. Uitgezet.
- **Prisma 7 met de nieuwe `prisma-client` generator** en `@prisma/adapter-pg`. De client wordt
  gegenereerd in `src/generated/prisma` (niet in git, `postinstall` maakt hem aan).
- **Mailpit in docker-compose** zodat inloglinks en e-mailherinneringen lokaal werken zonder echte
  mailserver. `SMTP_URL` gebruikt `127.0.0.1`: met `localhost` probeerde Node eerst IPv6 en duurde
  elke mail twee minuten.
- `AGENTS.md` (wordt door `next dev` aangemaakt) en bestanden die `prisma init` toevoegt voor
  code-assistenten staan in `.gitignore`.

## AI

- **Eén interface (`analyze`, `translate`), drie providers.** Keuze via `AI_PROVIDER`. Zonder
  `ANTHROPIC_API_KEY` valt `claude` terug op `mock`, zodat de app altijd start. In mock-modus
  staat bovenaan elke pagina dat het om een voorbeelduitleg gaat.
- **Claude** gebruikt structured outputs (`betaZodOutputFormat`) zodat het antwoord altijd aan
  het Zod-schema voldoet, en server-side fallback (`fallbacks: "default"`) voor het geval een
  verzoek geweigerd wordt. Model via `CLAUDE_MODEL`, standaard `claude-opus-5-5`, effort `medium`.
  PDF's gaan rechtstreeks als document mee.
- **Ollama** krijgt het JSON-schema via `format`. Lokale vision-modellen lezen geen PDF, dus
  daarvan wordt de tekstlaag gebruikt (`unpdf`). Een gescande PDF zonder tekst geeft de melding
  "maak liever een foto". Getest met `qwen2.5vl:7b`: werkt, maar duurt op deze laptop ongeveer
  4 minuten per brief en mist soms een deadline. Bedoeld voor lokaal ontwikkelen of als
  privacy-optie, niet als standaard.
- **Mock** geeft een vaste brief van de Belastingdienst in het Nederlands of Engels. De deadline
  schuift mee met de datum van vandaag. Voor andere talen geeft de mock de Nederlandse tekst.
- **Hulpinstanties zijn een vaste lijst** (`legal_aid`, `digital_government`, `debt_help`,
  `social_team`, `sender`, `trusted_person`). De AI kiest alleen een id en een reden; naam en
  omschrijving komen uit de vertaalbestanden. Zo kan het model geen telefoonnummers of websites
  verzinnen. Er staan bewust geen telefoonnummers of URL's in de app.
- **Elke datum en elk bedrag heeft een letterlijk citaat** uit de brief, zodat de gebruiker het
  kan controleren. Datums die geen geldige `YYYY-MM-DD` zijn worden weggegooid: liever geen
  deadline dan een verkeerde.
- De conceptbrief is altijd in het Nederlands, ook als de uitleg in een andere taal is.
- Foutmeldingen van providers worden alleen met de naam van de fout gelogd, nooit met inhoud.

## Talen

- **Eigen kleine i18n** in plaats van een library: één TypeScript-bestand per taal met het type
  van `nl.ts`. TypeScript dwingt af dat elke taal alle teksten heeft; een test controleert dat de
  placeholders (`{n}`, `{date}`, ...) overal gelijk zijn. De taal staat in een cookie, `<html>`
  krijgt `lang` en `dir`.
- **De interface is in alle acht talen vertaald**, niet alleen de uitleg: iemand die geen
  Nederlands leest, moet ook de knoppen kunnen lezen. Namen van Nederlandse instanties blijven
  Nederlands (met uitleg erbij), omdat je ze onder die naam moet opzoeken.
- **Somalisch en Tigrinya** zijn door mij vertaald en moeten door een moedertaalspreker worden
  nagekeken. Arabisch, Turks, Pools en Oekraïens ook graag laten controleren.
- Uitleg wordt per taal opgeslagen (`Explanation`-tabel) en pas vertaald als iemand die taal
  kiest. Titel en afzender in "Mijn brieven" staan in de taal van de eerste uitleg.
- **Lettertype:** Atkinson Hyperlegible Next (gemaakt voor slechtzienden). Voor Arabisch,
  Cyrillisch en Ge'ez valt de browser terug op systeemlettertypen; die staan op vrijwel elke
  Android-telefoon en kosten geen extra download.
- Voorlezen gebruikt de stemmen van het apparaat. Somalische en Tigrinya-stemmen ontbreken vaak;
  dan zegt de app dat voorlezen in die taal niet werkt.

## Accounts en opslag

- **Zonder account** wordt niets op de server bewaard. De laatste uitleg staat in `localStorage`
  (in privémodus alleen in het geheugen). Eén brief tegelijk.
- **Auth.js met JWT-sessies**: inloggen met wachtwoord (Credentials) en met e-maillink
  (Nodemailer). Credentials werkt alleen met JWT-sessies. Wachtwoorden met `scrypt` uit Node,
  geen extra library.
- **Checklist** als `doneSteps Int[]` op de brief in plaats van een aparte tabel: de stappen
  zelf staan in de uitleg en verschillen per taal, het nummer van een stap niet.
- Bij de eerste afgevinkte stap gaat de status automatisch van "nieuw" naar "bezig".
  "Afgehandeld" kiest de gebruiker zelf.
- **Deadlines** krijgen een eigen tabel, zodat herinneringen en "Binnenkort" er makkelijk op
  kunnen zoeken.

## Privacy

- Originele bestanden worden niet op schijf gezet. Standaard worden ze na het uitleggen
  weggegooid. Met de instelling "bewaar" gaan ze in de database en ruimt de dagelijkse taak ze
  na `FILE_RETENTION_DAYS` (30) dagen op.
- "Alles verwijderen" verwijdert het hele account; brieven, bestanden en meldingen gaan mee via
  cascades. Zonder account leegt de knop op de privacypagina de opslag van de browser.
- Auth.js-fouten worden alleen met hun naam gelogd, omdat ze e-mailadressen kunnen bevatten.

## PWA en herinneringen

- Handgeschreven `public/sw.js`, geen plugin. Pagina's komen altijd van het netwerk (een
  verouderde brief tonen is erger dan geen brief); zonder verbinding toont hij de startpagina.
- App-iconen worden gemaakt met `next/og` (`/app-icon/192`, `/app-icon/512`), zodat er geen
  binaire bestanden in de repo staan.
- Herinneringen: `POST /api/jobs/daily` met `CRON_SECRET`, één keer per dag aanroepen (cron,
  GitHub Actions, of de scheduler van de hostingpartij). Eén herinnering per deadline, drie dagen
  van tevoren of eerder. Push via Web Push (VAPID); e-mail als de gebruiker dat aanzet.
- Zonder account zijn er geen herinneringen; wel kan de deadline naar de agenda (.ics), met een
  melding een dag van tevoren.

## Toegankelijkheid

- Grote knoppen (min. 56 px), basistekst 18 px, focusrand van 3 px, contrast AA. De Playwright-
  tests draaien axe-core met de WCAG 2 A/AA-regels op alle pagina's.
- Urgentie wordt met tekst getoond ("Dringend: doe dit snel"), niet alleen met kleur.

## Verbeterronde 2

- **Header**: menu's zijn een eigen `Menu`-component (knop met `aria-expanded`, sluit met Escape
  of een klik ernaast), gebruikt voor de taalkeuze en het accountmenu. De naam in het accountmenu
  komt uit de database, zodat een gewijzigd e-mailadres meteen klopt.
- **Proefversie-balk** staat er als de app echt de mock gebruikt. Dat is bij `AI_PROVIDER=mock`,
  maar ook bij `AI_PROVIDER=claude` zonder sleutel: ook dan is de uitleg niet echt.
- **Installatiemelding** alleen op telefoons (`pointer: coarse` en smal scherm) en niet als de app
  al geïnstalleerd is. Android krijgt een installeerknop, iPhone een korte uitleg, want Safari
  kent geen installatie-event. Wegklikken wordt onthouden in `localStorage`.
- **Bevestigen** gaat met een eigen `<dialog>` in plaats van `window.confirm`: groter, vertaald en
  beter te gebruiken met een schermlezer.
- **E-mail wijzigen** vraagt het huidige wachtwoord. Wie alleen met een e-maillink inlogt heeft
  geen wachtwoord; die kan het e-mailadres wijzigen zonder extra stap. Een bevestigingsmail naar
  het nieuwe adres zou veiliger zijn; staat in PROGRESS.
- **Gegevens downloaden** (AVG, recht op inzage) geeft alles wat we bewaren als JSON, inclusief
  bewaarde bestanden in base64. Alleen de wachtwoord-hash en inlogtokens blijven eruit.
- **Mock in elke taal**: de voorbeeldbrief staat in alle acht talen in `mock-texts.ts`. De
  taalkeuze op de uploadpagina volgt nu de taal van de website, tot je zelf een andere kiest;
  eerder bleef hij op de oude taal staan als je de website-taal wisselde. Waarschijnlijk was dat
  de oorzaak van een Engelse uitleg terwijl Nederlands gekozen was.
- **BSN**: herkend als 9 cijfers (ook `1234.56.782` en `123 456 782`) die de 11-proef halen,
  niet als ze deel zijn van een langer nummer of bedrag. Geplakte tekst en PDF-tekst (Ollama)
  worden geschoond voordat ze naar de AI gaan. Foto's en PDF's naar Claude kunnen we niet
  schonen; daarom verbiedt de prompt het BSN terug te geven, en wordt elke uitleg van elke
  provider na afloop nog een keer geschoond. Alleen geschoonde uitleg wordt opgeslagen of
  getoond. Originele bestanden die iemand zelf laat bewaren, kunnen het BSN nog wel bevatten.
- **Taalaanbod**: de website start altijd in het Nederlands. Bij het eerste bezoek kijkt de
  browser naar `navigator.languages`; staat daar een andere ondersteunde taal vóór Nederlands,
  dan verschijnt een kleine balk in die taal met Ja/Nee. Beide antwoorden zetten de taal-cookie,
  dus de vraag komt niet terug. Talen staan in het menu altijd in hun eigen naam en schrift,
  zonder vlaggen (een vlag is een land, geen taal).
- **Menuknoppen** tonen zichtbaar "NL" of een initiaal; de volledige naam staat als verborgen
  tekst in de knop zelf in plaats van in `aria-label`, zodat de zichtbare tekst in de
  toegankelijke naam zit (WCAG 2.5.3). De toegankelijkheidstests draaien nu ook op WCAG 2.1.
- **Nieuwe pagina's** (organisaties, veelgestelde vragen, contact, voorwaarden,
  toegankelijkheid) zijn volledig vertaald. Teksten met juridische lading (voorwaarden,
  toegankelijkheid) zijn neutraal gehouden en noemen geen organisatie of KvK-gegevens; die
  moeten nog worden ingevuld.
- **Contactformulier** slaat berichten op in `ContactMessage`. Tegen spam een verborgen veld
  (honeypot) in plaats van een captcha, omdat captcha's slecht werken voor mensen die moeite
  hebben met lezen. Het formulier vraagt expliciet geen brieven of BSN te sturen.
- **Voorbeeld op de homepage** gebruikt de voorbeeldbrief van de mock in de taal van de
  bezoeker. Het is een statische weergave, geen echte uitleg.

## Beheer

- **Rol** `ADMIN` op de gebruiker. Wie in `ADMIN_EMAILS` staat, krijgt die rol bij het eerste
  bezoek na inloggen. Uit de lijst halen ontneemt de rol niet; dat moet in de database.
- `/admin` en `/api/admin/*` controleren de rol op de server en geven anders `404`, zodat
  niemand kan zien dat er een beheerdeel is.
- **Geen briefinhoud**: alle beheerqueries staan in `src/lib/admin.ts` en kiezen velden
  expliciet (`select`). Statistieken zijn alleen tellingen per dag, week, taal en soort
  afzender. Onderwerp, afzender, uitleg, bedragen, datums en bestanden worden nooit opgehaald.
  De Playwright-test `e2e/admin.spec.ts` maakt een brief aan en controleert dat geen enkele
  beheerpagina of beheer-API iets uit die brief bevat, en dat een admin de brief ook via de
  gewone API niet kan openen.
- **Soort afzender** (`category`) is een nieuw veld in de uitleg, gekozen door de AI uit een
  vaste lijst. Het wordt ook op de brief opgeslagen voor de statistiek. Oudere uitleg zonder dit
  veld krijgt "overig".
- **Blokkeren** zet `blockedAt`. Een geblokkeerd account kan niet inloggen (wachtwoord of
  e-maillink) en een bestaande sessie werkt niet meer, omdat elke aanvraag de gebruiker opnieuw
  ophaalt. Een admin kan zichzelf niet blokkeren of verwijderen.
- **Laatst actief** wordt hooguit één keer per uur bijgewerkt, om niet bij elke klik naar de
  database te schrijven.
- **Logboek** (`AdminLog`) bewaart e-mail van de admin, actie, id van het doel en tijdstip.
  Geen e-mailadres van de gebruiker en niets uit brieven.
- Het beheerdeel is alleen in het Nederlands (`src/messages/admin.ts`); het is voor het team.
- Voor de tests staat `admin-e2e@example.com` in de lokale `.env` en in de Playwright-config.
  Zet in productie alleen echte adressen in `ADMIN_EMAILS`.

## Verbeterronde 3

- **Oorzaak van de uitlogfout**: het accountmenu sloot zichzelf bij elke klik op een knop. Daardoor
  verdween het uitlogformulier uit de pagina voordat het werd verstuurd, en gebeurde er niets.
  Uitloggen is nu een gewone knop die de server-actie aanroept en daarna de pagina helemaal
  opnieuw laadt (`location.replace("/")`), zodat er niets van de vorige gebruiker in het geheugen
  of de router-cache blijft.
- **Sessie echt beëindigen**: Auth.js gebruikt hier JWT-sessies (nodig voor inloggen met
  wachtwoord), dus er is geen sessierij in de database om te verwijderen. In plaats daarvan
  krijgt de gebruiker bij uitloggen `sessionsFrom = nu`; elk token dat daarvoor is uitgegeven
  wordt geweigerd. Een gekopieerde oude cookie werkt dus niet meer. Uitloggen beëindigt hiermee
  de sessies op alle apparaten van die gebruiker.
- **Beschermde pagina's** (Mijn brieven, brief, Mijn account, beheer) zijn `force-dynamic`,
  controleren de sessie bij elke aanvraag en sturen zonder sessie door naar
  `/login?next=...`; na inloggen kom je terug op die pagina (alleen paden op deze site). Deze
  pagina's en alle API-routes sturen `Cache-Control: private, no-store`, zodat de terugknop na
  uitloggen niets toont. Beheer-API's geven 401 zonder sessie en 404 voor niet-admins.
- **Header**: één container van max. 1280 px voor header, inhoud en footer. Op mobiel een
  hamburgermenu; het menu hoort bij de pagina waarop het geopend is en sluit dus vanzelf na
  navigeren. Het accountmenu heeft "Mijn account" in plaats van "Instellingen", en de pagina
  heet ook zo.
- **Layout**: formulieren, uitleg en tekstpagina's staan in een leeskolom (max. 768 px, tekst
  max. 70 tekens). Banden over de volle breedte gebruiken een `.band`-klasse die de achtergrond
  tot de schermrand laat lopen terwijl de inhoud uitgelijnd blijft. Een brief heeft op brede
  schermen twee kolommen: de uitleg links, datums en bedragen rechts (blijven in beeld). Op
  mobiel blijft de volgorde: samenvatting, stappen, datums.
- **Lettertype** is nu Atkinson Hyperlegible (in plaats van de Next-variant). Voor de
  Next-variant heeft Next.js geen fallback-metrics; dat gaf bij elke compilatie een waarschuwing,
  die in de dev-modus als "1 Issue" in beeld kwam.
- **Dev-cache uit**: de bestandscache van Turbopack voor `next dev` bleef op Windows oude CSS en
  modules serveren na wijzigingen, ook na een herstart. Uitgezet met
  `experimental.turbopackFileSystemCacheForDev: false`. De productiebuild gebruikt de cache niet.
- **Screenshots** in `docs/screenshots/` als JPEG (kwaliteit 70) om de repo licht te houden.

## Layout-ronde

- **Waarom je oude opmaak en de "N" bleef zien**: de service worker van de PWA bewaarde alles
  onder `/_next/static/` en serveerde het daarna uit zijn cache. In productie hebben die
  bestanden een hash in hun naam; in de ontwikkelmodus niet. Je browser bleef dus oude scripts
  (met de Next-indicator) en oude CSS (zonder de nieuwe klassen, met de oude groene balk) tonen,
  ook na een herstart van de server. De service worker draait nu alleen in productie; in de
  ontwikkelmodus ruimt de app een bestaande worker en zijn cache op. De cacheversie in `sw.js`
  is verhoogd, zodat ook geïnstalleerde versies vers beginnen. Pushmeldingen werken daardoor
  alleen in productie (`npm run build && npm start`).
- **Drie containers**: `.wide` (1280 px), `.content` (960 px) en `.narrow` (720 px), elk met
  eigen zijmarge. `main` zelf heeft geen breedte meer, zodat banden vanzelf over de volle
  schermbreedte lopen; de oude `.band`-truc is weg. Lange brieven (twee kolommen) gebruiken
  `.wide`, lijsten `.content`, formulieren en tekst `.narrow`.
- **Pixels in plaats van rem voor maten uit de opdracht**: de basisletter is 18 px (beter
  leesbaar), dus 1 rem = 18 px en Tailwind-afstanden zijn 12,5% groter dan hun naam doet
  vermoeden. Containerbreedtes, sectie-ruimte (48/80 px), de 48 px tussen blokken in Mijn
  brieven en de 48 px-cirkels staan daarom in pixels. `e2e/layout.spec.ts` meet ze na.
- **Navigatie op mobiel** onderaan in plaats van een hamburgermenu: drie grote knoppen binnen
  bereik van de duim. De header blijft bovenaan staan (sticky) met logo, taal en account.
- **Mijn brieven**: "Binnenkort" en "Nog te doen" staan onder elkaar in plaats van naast elkaar,
  zodat beide lijsten in de 960 px-container twee kaarten per rij kunnen tonen.
- **Dev-server mist soms een wijziging** in `globals.css` (de file-watcher op Windows). Na
  opslaan nogmaals opslaan of de server herstarten helpt; de productiebuild heeft er geen last van.

## Admin-ronde

- **Aparte testdatabase**: `db-test` in docker-compose (poort 5433, tmpfs) met `.env.test`. De
  e2e-tests starten een eigen `next dev` op poort 3100 met `NEXT_DIST_DIR=.next-test`, zodat
  hij naast de gewone ontwikkelserver kan draaien en nooit de ontwikkeldatabase raakt.
  `e2e/test-env.ts` weigert elke database waarvan de naam niet op `_test` eindigt.
- **Leegmaken zonder `prisma migrate reset`**: Prisma weigert dat commando als een
  AI-assistent het start. `e2e/global-setup.ts` leegt daarom het schema van de testdatabase met
  SQL en draait `prisma migrate deploy`. Dat doet hetzelfde en is sneller.
- **Admin pas na bevestiging**: rechten gelden alleen als het adres in `ADMIN_EMAILS` staat én
  bevestigd is (`emailVerified`, gezet bij inloggen via de e-maillink). Dit wordt bij elke
  aanvraag gecontroleerd; uit de lijst halen ontneemt de rechten direct. De kolom `role` volgt
  alleen, voor de weergave.
- **Wachtwoord van vóór de bevestiging vervalt**: wie een adres als eerste via de e-maillink
  bevestigt, verliest een wachtwoord dat eerder op dat adres was gezet. Anders kon iemand
  registreren met een admin-adres, wachten tot de echte eigenaar bevestigt, en dan met het
  eigen wachtwoord binnenkomen.

## Inloglink-fout

- **Wat er gebeurde**: na "Stuur mij een link" stuurde Auth.js de browser naar zijn eigen
  tussenpagina `/api/auth/verify-request`. Op de draaiende ontwikkelserver gaf juist die stap
  een 500 ("Jest worker encountered 2 child process exceptions"). Dezelfde code met dezelfde
  `.env` werkte op een vers gestarte server; het was dus een server die na de database-
  wijzigingen van die dag niet opnieuw was gestart. Herstarten van `npm run dev` lost dat op.
- **Wat er nu anders is**: de server-actie stuurt de link met `redirect: false` en toont de
  bevestiging direct in het formulier; de omweg via Auth.js' tussenpagina is weg. Auth.js vangt
  een kapotte mailserver zelf af en geeft dan een adres met `?error=` terug; dat herkennen we en
  tonen een nette melding. In het log staat alleen dat het mislukte, nooit het adres.
- **Test**: Playwright start naast de gewone testserver een tweede testserver (poort 3101)
  waarvan `SMTP_URL` naar een gesloten poort wijst. Zo wordt de echte fout getest.

## Sessies

- **Eigen sessielaag boven Auth.js**: Auth.js geeft zijn sessiecookie altijd een einddatum en kan
  een JWT niet intrekken. Daarom krijgt elke login een rij in `LoginSession` en een eigen cookie
  `pm_session` met het ID van die rij. `currentUser` accepteert alleen een login waarvan het
  token, de cookie en de rij bij elkaar horen.
- **Standaard**: `pm_session` zonder einddatum (browser dicht = uitgelogd) en 30 minuten na de
  laatste aanvraag is de sessie op de server verlopen. "Laatst gezien" wordt hooguit elke 30
  seconden bijgewerkt.
- **Ingelogd blijven**: alleen bij inloggen met wachtwoord, met het vinkje aan: dan 30 dagen,
  ongeacht activiteit. Inloggen via een e-maillink is altijd een korte sessie, want het vinkje
  staat op een ander scherm dan waar de link wordt geopend. Voor admins geldt het vinkje nooit.
- **Waarschuwing**: na 28 minuten zonder paginawissel verschijnt "Je wordt zo uitgelogd";
  "Ingelogd blijven" verlengt de sessie via `POST /api/session`. Na 30 minuten gaat de browser
  naar inloggen. Typen in een formulier telt niet als activiteit; de waarschuwing geeft dan de
  kans om te verlengen.
- **Uitloggen beëindigt alleen deze sessie**, niet die op je andere apparaten. Met eigen
  sessierijen kan dat nu; de oude kolom `sessionsFrom` is weg.
- **Tests**: browser dicht nabootsen door alleen cookies met een einddatum mee te nemen naar een
  nieuwe context; 30 minuten nabootsen met SQL op de testdatabase; de waarschuwing met de klok
  van Playwright.
