# Keuzes

Korte notities over keuzes die niet vanzelf spreken.

## Opzet

- **Next.js 16 zonder Cache Components.** `create-next-app` zet `cacheComponents` aan. Dat vraagt
  Suspense-grenzen rond alles wat cookies leest (taal, sessie). Bijna elke pagina hangt van de
  taal-cookie af, dus het levert hier niets op. Uitgezet.
- **Prisma 7 met de nieuwe `prisma-client` generator** en `@prisma/adapter-pg`. De client wordt
  gegenereerd in `src/generated/prisma` (niet in git, `postinstall` maakt hem aan).
- **Mailpit in docker-compose** zodat inloglinks en e-mailherinneringen lokaal werken zonder echte
  mailserver.
- `AGENTS.md` (wordt door `next dev` aangemaakt) en bestanden die `prisma init` toevoegt voor
  code-assistenten staan in `.gitignore`.
