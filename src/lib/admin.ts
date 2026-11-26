import { db } from "./db";

// Everything an admin can see goes through this file. Queries select fields explicitly and
// never touch explanations, deadlines, files, subjects or senders of letters.

export function adminEmails(value = process.env.ADMIN_EMAILS ?? ""): string[] {
  return value
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

// Admin rights need both: the address is listed in ADMIN_EMAILS and its owner proved it is
// theirs by logging in through an e-mail link. Registering with a listed address is not enough.
export function isAdmin(
  user: { email: string; emailVerified: Date | null },
  allowed = adminEmails(),
): boolean {
  return Boolean(user.emailVerified) && allowed.includes(user.email.toLowerCase());
}

export function listUsers() {
  return db.user.findMany({
    select: {
      id: true,
      email: true,
      role: true,
      createdAt: true,
      lastActiveAt: true,
      blockedAt: true,
      _count: { select: { letters: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export function listMessages() {
  return db.contactMessage.findMany({ orderBy: [{ handledAt: "asc" }, { createdAt: "desc" }] });
}

export function listLog() {
  return db.adminLog.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
}

const dayMs = 86_400_000;

export async function stats(now = new Date()) {
  const today = startOfDay(now);
  const [accounts, letters, perDay, perWeek, languages, categories] = await Promise.all([
    db.user.count(),
    db.letter.count(),
    countPer("day", new Date(today.getTime() - 13 * dayMs)),
    countPer("week", new Date(startOfWeek(today).getTime() - 7 * 7 * dayMs)),
    db.letter.groupBy({ by: ["language"], _count: { _all: true } }),
    db.letter.groupBy({ by: ["category"], _count: { _all: true } }),
  ]);
  return {
    accounts,
    letters,
    perDay: fillPeriods(perDay, today, 14, 1),
    perWeek: fillPeriods(perWeek, startOfWeek(today), 8, 7),
    languages: totals(languages.map((row) => [row.language, row._count._all])),
    categories: totals(categories.map((row) => [row.category, row._count._all])),
  };
}

async function countPer(unit: "day" | "week", since: Date) {
  const rows = await db.$queryRaw<{ period: Date; count: bigint }[]>`
    SELECT date_trunc(${unit}, "createdAt") AS period, count(*) AS count
    FROM "Letter" WHERE "createdAt" >= ${since} GROUP BY 1`;
  return new Map(rows.map((row) => [dateKey(row.period), Number(row.count)]));
}

export function fillPeriods(
  counts: Map<string, number>,
  last: Date,
  length: number,
  stepDays: number,
) {
  return Array.from({ length }, (_, index) => {
    const key = dateKey(new Date(last.getTime() - (length - 1 - index) * stepDays * dayMs));
    return { period: key, count: counts.get(key) ?? 0 };
  });
}

function totals(rows: [string, number][]) {
  return rows.map(([key, count]) => ({ key, count })).sort((a, b) => b.count - a.count);
}

function startOfDay(date: Date) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

// Postgres weeks start on Monday.
function startOfWeek(day: Date) {
  return new Date(day.getTime() - ((day.getUTCDay() + 6) % 7) * dayMs);
}

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}
