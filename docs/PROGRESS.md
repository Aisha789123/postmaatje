# Voortgang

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

## Wat werkt

- Brief invoeren met camera, foto, PDF of geplakte tekst; meerdere pagina's, volgorde aanpassen.
  Foto's worden op de telefoon verkleind voor het uploaden.
- Uitleg met urgentie, samenvatting, stappen als checklist, datums en bedragen met citaat uit de
  brief, gevolgen als je niets doet, hulpinstanties en een aanpasbare conceptbrief.
- Uitleg en interface in acht talen; Arabisch van rechts naar links. Voorlezen met de stemmen
  van het apparaat.
- Zonder account: één brief in de browser. Met account (wachtwoord of e-maillink): Mijn brieven,
  "Binnenkort", status, afvinken, vertalen per brief, originelen bewaren als je dat wilt.
- Agenda-export (.ics), pushmeldingen, e-mailherinneringen, dagelijkse opruimtaak.
- Privacypagina, alles verwijderen (account of apparaat), geen briefinhoud of e-mail in logs.
- Installeerbaar als PWA.
- Tests: 26 unit tests (Vitest), 13 end-to-end tests (Playwright) waarvan 8 met axe-core
  (WCAG 2 AA). Lint, typecheck en `next build` zijn schoon.

## Wat nog niet af is

- **Niet getest met de echte Claude API**: er was geen sleutel. De code volgt de huidige SDK
  (structured outputs, fallback) en typecheckt, maar de eerste echte aanroep moet nog gebeuren.
- **Ollama** werkt (getest met `qwen2.5vl:7b`), maar is traag en minder precies.
- **Vertalingen** van Somalisch en Tigrinya (en liefst ook de andere talen) moeten door een
  moedertaalspreker worden nagekeken.
- **Privacytekst** is in gewone taal geschreven, maar niet juridisch getoetst (AVG,
  verwerkersovereenkomst met Anthropic, bewaartermijnen).
- **Geen rate limiting** op `/api/analyze` en `/api/translate`. Met Claude kost elke aanroep
  geld; zet dit erop voordat de app publiek gaat.
- **Mobiele app**: de API is klaar, maar inloggen werkt alleen met een cookie. Voor Expo is een
  token-login nodig (zie `docs/API.md`).
- Pushmeldingen en de installatieknop zijn alleen lokaal getest, niet op een echte telefoon.
- De dagelijkse taak moet nog ergens ingepland worden (cron of hostingpartij).
- In "Mijn brieven" staan titel en datumlabel in de taal van de eerste uitleg.

## Morgen te doen

1. `ANTHROPIC_API_KEY` invullen in `.env` en `AI_PROVIDER="claude"` zetten. Probeer een paar
   echte brieven (foto, PDF, meerdere pagina's) en kijk of datums en citaten kloppen.
2. Op je eigen telefoon testen: `npm run build && npm start`, open via je lokale IP of een
   tunnel met https (camera, pushmeldingen en installeren werken alleen via https of
   localhost).
3. Vertalingen laten nakijken, te beginnen met Somalisch en Tigrinya.
4. Rate limiting kiezen en toevoegen voordat de app online gaat.
5. Een scheduler instellen voor `POST /api/jobs/daily`.
