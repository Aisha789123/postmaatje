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
- Tests: 56 unit tests (Vitest) en 35 end-to-end tests (Playwright): 13 met axe-core op
  WCAG 2.1 AA, 3 voor uitloggen en sessies, 1 die controleert dat er geen dev-badge in beeld
  staat. Geen horizontale scroll op 375 px. Lint, typecheck en `next build` zijn schoon.
- Screenshots van alle pagina's (1440 en 375 px, in- en uitgelogd, plus de menu's) staan in
  `docs/screenshots/`.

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

1. Kijk de screenshots in `docs/screenshots/` door, en log op je eigen telefoon in en uit om de
   uitlogfout zelf na te lopen. Uitloggen beëindigt nu je sessies op al je apparaten.
2. Zet je eigen e-mailadres in `ADMIN_EMAILS` in `.env`, bijvoorbeeld
   `ADMIN_EMAILS="jouw@adres.nl"`, log in en open `/admin`. Haal `admin-e2e@example.com` weg
   als je de tests niet lokaal draait; laat hem staan als je dat wel doet.
3. `ANTHROPIC_API_KEY` invullen in `.env` en `AI_PROVIDER="claude"` zetten. Probeer een paar
   echte brieven (foto, PDF, meerdere pagina's, een brief met BSN) en kijk of datums, citaten en
   de soort afzender kloppen.
4. Op je eigen telefoon testen: `npm run build && npm start`, open via een tunnel met https
   (camera, pushmeldingen en installeren werken alleen via https of localhost).
5. Vertalingen en juridische teksten laten nakijken; organisatiegegevens invullen.
6. Rate limiting toevoegen en een scheduler instellen voor `POST /api/jobs/daily` voordat de app
   online gaat.
