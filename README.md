# PostMaatje

Webapp die moeilijke brieven uitlegt: van wie de brief komt, wat je moet doen en voor wanneer.
Voor brieven van de Belastingdienst, toeslagen, gemeente, UWV, incasso, zorg, verzekering en
woning. Uitleg in acht talen, met voorlezen, checklist en herinneringen.

Next.js 16, TypeScript, Tailwind CSS 4, PostgreSQL met Prisma 7, Auth.js.

## Starten

Nodig: Node.js 20.9+ en Docker.

```bash
cp .env.example .env        # vul AUTH_SECRET in: npx auth secret
docker compose up -d        # PostgreSQL en Mailpit
npm install
npm run db:migrate
npm run dev
```

Open http://localhost:3000. Mail (inloglinks, herinneringen) komt binnen in Mailpit op
http://localhost:8025.

Pushmeldingen: maak sleutels met `npx web-push generate-vapid-keys` en zet ze in `.env`.

## AI-provider

Kies met `AI_PROVIDER` in `.env`:

- `mock`: vaste voorbeelduitleg, geen sleutel nodig. Standaard, en gebruikt in de tests.
- `claude`: Anthropic API. Zet `ANTHROPIC_API_KEY` (en eventueel `CLAUDE_MODEL`).
- `ollama`: lokaal model. `ollama pull qwen2.5vl:7b` en zet `OLLAMA_MODEL`.

Zie je in de browser een oude versie (oude opmaak of de Next.js-"N" linksonder)? Dan
draait er nog een service worker van vóór deze versie. Ververs de pagina twee keer; de app ruimt
hem in de ontwikkelmodus zelf op.

## Beheer

Zet je e-mailadres in `ADMIN_EMAILS` (komma-lijst), log in en open http://localhost:3000/admin.
Daar zie je gebruikers, statistieken (alleen totalen), contactberichten en een logboek. De
inhoud van brieven is daar nooit zichtbaar.

## Herinneringen

Roep één keer per dag de taak aan die herinneringen verstuurt en oude bestanden opruimt:

```bash
curl -X POST -H "Authorization: Bearer $CRON_SECRET" http://localhost:3000/api/jobs/daily
```

## Scripts

| Script                       | Wat                                                                |
| ---------------------------- | ------------------------------------------------------------------ |
| `npm run dev`                | Ontwikkelserver                                                    |
| `npm run build`              | Productiebuild                                                     |
| `npm test`                   | Unit tests (Vitest)                                                |
| `npm run test:e2e`           | End-to-end en toegankelijkheid (Playwright, mock-AI, testdatabase) |
| `npm run db:clean-test-data` | Testaccounts (@example.com) uit de ontwikkeldatabase halen         |
| `npm run lint`               | ESLint                                                             |
| `npm run typecheck`          | TypeScript                                                         |
| `npm run format`             | Prettier                                                           |

Eerste keer Playwright: `npx playwright install chromium`.

Tests gebruiken nooit de ontwikkeldatabase. Ze draaien tegen `db-test` uit docker-compose
(poort 5433, in het geheugen) met de instellingen uit `.env.test`. Die database wordt voor elke
run leeggemaakt. De e2e-tests starten een eigen server op poort 3100, naast je eigen `npm run dev`.

## Mappen

```
src/app          pagina's en API-routes
src/components   UI
src/lib          logica (AI, brieven, agenda, herinneringen)
src/lib/ai       providers en prompt
src/messages     teksten per taal
prisma           schema en migraties
e2e              Playwright-tests
docs             API, keuzes, voortgang
```

## Documentatie

- [docs/API.md](docs/API.md): REST API
- [docs/DECISIONS.md](docs/DECISIONS.md): gemaakte keuzes
- [docs/PROGRESS.md](docs/PROGRESS.md): voortgang en wat nog moet
