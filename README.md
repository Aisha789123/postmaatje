# PostMaatje

Webapp die moeilijke brieven uitlegt: van wie de brief komt, wat je moet doen en voor wanneer.
Voor brieven van de Belastingdienst, toeslagen, gemeente, UWV, incasso, zorg, verzekering en woning.

## Starten

Nodig: Node.js 20.9+, Docker.

```bash
cp .env.example .env        # vul AUTH_SECRET in (npx auth secret)
docker compose up -d        # PostgreSQL en Mailpit
npm install
npm run db:migrate
npm run dev
```

Open http://localhost:3000. Mail (inloglinks, herinneringen) komt binnen in Mailpit op http://localhost:8025.

## AI-provider

Kies met `AI_PROVIDER` in `.env`:

- `mock`: vaste voorbeelduitleg, geen sleutel nodig. Standaard en gebruikt in de tests.
- `claude`: Anthropic API. Zet `ANTHROPIC_API_KEY`.
- `ollama`: lokaal model. `ollama pull qwen2.5vl:7b` en zet `OLLAMA_MODEL`.

## Scripts

| Script              | Wat                                   |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Ontwikkelserver                       |
| `npm test`          | Unit tests (Vitest)                   |
| `npm run test:e2e`  | End-to-end test (Playwright, mock-AI) |
| `npm run lint`      | ESLint                                |
| `npm run typecheck` | TypeScript                            |
| `npm run format`    | Prettier                              |

## Documentatie

- [docs/API.md](docs/API.md): REST API
- [docs/DECISIONS.md](docs/DECISIONS.md): gemaakte keuzes
- [docs/PROGRESS.md](docs/PROGRESS.md): voortgang
