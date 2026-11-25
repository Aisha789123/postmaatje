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
