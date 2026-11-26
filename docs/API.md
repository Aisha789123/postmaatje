# API

REST API onder `/api`. De webapp gebruikt dezelfde routes, zodat een latere mobiele app (Expo)
er ook op kan bouwen.

- Request en response zijn JSON, behalve waar `multipart/form-data` staat.
- Fouten: `{ "error": "<code>" }` met een passende HTTP-status. Codes: `empty`, `tooMany`,
  `tooBig`, `wrongType`, `invalid`, `pdfWithoutText`, `failed`, `taken`, `wrongPassword`, `self`, `unauthorized`,
  `notFound`.
- Inloggen gaat via Auth.js (`/api/auth/*`). De sessie zit in een cookie. Routes met
  **(account)** geven `401` zonder sessie.
- `language` is een van: `nl`, `en`, `ar`, `tr`, `so`, `ti`, `pl`, `uk`.

## Uitleg

Het `explanation`-object (zie `src/lib/analysis.ts`):

```json
{
  "readable": true,
  "sender": "Belastingdienst",
  "category": "tax | benefits | municipality | uwv | debt | care | insurance | housing | other",
  "subject": "Herinnering: inkomstenbelasting 2025 niet betaald",
  "summary": "De Belastingdienst zegt dat je ...",
  "urgency": "calm | attention | urgent",
  "steps": ["Kijk of je dit bedrag al hebt betaald."],
  "facts": [
    {
      "kind": "deadline | amount | reference | iban | other",
      "label": "Betalen voor",
      "value": "7 december 2026",
      "date": "2026-12-07",
      "quote": "Betaal het bedrag uiterlijk 7 december 2026."
    }
  ],
  "ifIgnored": "Als je niet op tijd betaalt, ...",
  "help": [{ "id": "debt_help", "reason": "..." }],
  "draft": "Geachte heer, mevrouw, ..."
}
```

`help[].id` is een van `legal_aid`, `digital_government`, `debt_help`, `social_team`, `sender`,
`trusted_person`. Namen en omschrijvingen staan in de vertaalbestanden van de app.

### `POST /api/analyze`

Legt een brief uit zonder iets op te slaan. `multipart/form-data`:

| Veld       | Type             | Opmerking                                     |
| ---------- | ---------------- | --------------------------------------------- |
| `files`    | bestand, herhaal | JPG, PNG, WebP of PDF; max 10, 10 MB per stuk |
| `text`     | tekst            | geplakte tekst, optioneel                     |
| `language` | tekst            | taal van de uitleg                            |

Response `200`: `{ "explanation": {...}, "language": "nl" }`.

### `POST /api/translate`

Body: `{ "explanation": {...}, "language": "en" }`. Response: `{ "explanation": {...}, "language": "en" }`.
Citaten (`quote`), bedragen en de conceptbrief blijven in het origineel.

## Brieven (account)

### `GET /api/letters`

`{ "letters": [{ id, sender, subject, urgency, status, createdAt, deadlines: [{ date, label }] }] }`

### `POST /api/letters`

Zelfde formulier als `/api/analyze`. Legt uit en slaat op. Originele bestanden worden alleen
bewaard als de gebruiker `keepFiles` aan heeft staan.

- `201`: `{ "id": "...", "explanation": {...}, "language": "nl" }`
- `200` zonder `id`: de brief was onleesbaar en is niet opgeslagen.

### `GET /api/letters/:id?language=en`

```json
{
  "id": "...",
  "status": "NEW | IN_PROGRESS | DONE",
  "doneSteps": [0, 2],
  "createdAt": "2026-11-26T08:00:00.000Z",
  "language": "en",
  "explanation": {},
  "files": [{ "id": "...", "mediaType": "image/jpeg" }]
}
```

Bestaat de uitleg nog niet in die taal, dan wordt hij vertaald en bewaard.

### `PATCH /api/letters/:id`

Body (beide optioneel): `{ "status": "DONE", "doneSteps": [0, 1] }`. Response `204`.

### `DELETE /api/letters/:id`

Response `204`.

### `GET /api/letters/:id/calendar`

`text/calendar` met alle deadlines van de brief, met een herinnering een dag van tevoren.

### `GET /api/letters/:id/files/:fileId`

Het bewaarde originele bestand.

### `GET /api/deadlines`

Deadlines van open brieven in de komende 60 dagen:
`{ "deadlines": [{ id, date, label, letter: { id, subject } }] }`.

## Account

### `POST /api/register`

Body: `{ "email": "...", "password": "..." }` (minimaal 8 tekens). `201`, of `409` met `taken`.

### `GET /api/account` (account)

`{ "email": "...", "keepFiles": false, "emailReminders": false }`

### `PATCH /api/account` (account)

Body: `{ "keepFiles"?: boolean, "emailReminders"?: boolean }`. Geeft de nieuwe instellingen terug.

### `DELETE /api/account` (account)

Verwijdert het account met alle brieven, bestanden en meldingen. `204`.

### `POST /api/push` (account)

Body: een `PushSubscription` uit de browser (`{ endpoint, keys: { p256dh, auth } }`). `204`.

### `DELETE /api/push` (account)

Body: `{ "endpoint": "..." }`. `204`.

### `PATCH /api/account/email` (account)

Body: `{ "email": "...", "password": "..." }`. Het huidige wachtwoord is nodig als het account
er een heeft. `204`, `400` met `wrongPassword` of `409` met `taken`.

### `PATCH /api/account/password` (account)

Body: `{ "current"?: "...", "password": "..." }` (minimaal 8 tekens). `204` of `400` met
`wrongPassword`.

### `GET /api/account/export` (account)

Alle opgeslagen gegevens als JSON-download (AVG, recht op inzage): account, instellingen,
brieven met uitleg per taal, deadlines, bewaarde bestanden (base64) en meldingsabonnementen.

## Contact

### `POST /api/messages`

Body: `{ "kind": "CONTACT" | "ORGANIZATION", "name": "...", "email": "...", "organization"?: "...", "message": "..." }`.
`204`. Het veld `website` moet leeg blijven (spamfilter).

## Beheer (alleen admins)

Zonder admin-rol geven deze routes `404`. Ze geven nooit inhoud van brieven terug.

| Route                           | Wat                                                                            |
| ------------------------------- | ------------------------------------------------------------------------------ |
| `GET /api/admin/stats`          | Aantal accounts en brieven, brieven per dag en week, talen, soort afzender     |
| `GET /api/admin/users`          | Gebruikers: e-mail, rol, aangemeld, laatst actief, geblokkeerd, aantal brieven |
| `PATCH /api/admin/users/:id`    | Body `{ "blocked": true }`. Niet op jezelf (`self`).                           |
| `DELETE /api/admin/users/:id`   | Account met alles verwijderen. Niet op jezelf.                                 |
| `GET /api/admin/messages`       | Berichten van het contactformulier                                             |
| `PATCH /api/admin/messages/:id` | Body `{ "handled": true }`                                                     |
| `GET /api/admin/log`            | Laatste 200 beheeracties                                                       |

## Taken

### `POST /api/jobs/daily`

Header `Authorization: Bearer $CRON_SECRET`. Stuurt herinneringen (push en, als de gebruiker
dat wil, e-mail) voor deadlines binnen 3 dagen en verwijdert bewaarde bestanden die ouder zijn
dan `FILE_RETENTION_DAYS`. Response: `{ "reminders": 1, "deletedFiles": 0 }`.

## Voor een mobiele app

De sessie is nu een cookie van Auth.js. Voor Expo is een token-login nodig (bijvoorbeeld een
route die na inloggen een JWT teruggeeft en `Authorization: Bearer` accepteert). Dat is nog niet
gebouwd; de rest van de routes kan ongewijzigd blijven.
