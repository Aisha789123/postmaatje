import type { Prisma } from "@/generated/prisma/client";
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

export const userSorts = ["email", "createdAt", "lastActiveAt", "letters", "status"] as const;
export type UserSort = (typeof userSorts)[number];
export type UserQuery = {
  q: string;
  status: "all" | "active" | "blocked";
  sort: UserSort;
  dir: "asc" | "desc";
  page: number;
};

export const usersPerPage = 25;

type Params = Record<string, string | string[] | undefined>;

// Reads the search, filter, sort and page from the address bar. Anything unknown falls back to
// the default, so a hand-edited link can never break the page.
export function parseUserQuery(params: Params | URLSearchParams): UserQuery {
  const get = (key: string) => {
    const value = params instanceof URLSearchParams ? params.get(key) : params[key];
    return (Array.isArray(value) ? value[0] : value) ?? "";
  };
  const status = get("status");
  const sort = get("sort");
  return {
    q: get("q").trim().slice(0, 200),
    status: status === "active" || status === "blocked" ? status : "all",
    sort: (userSorts as readonly string[]).includes(sort) ? (sort as UserSort) : "createdAt",
    dir: get("dir") === "asc" ? "asc" : "desc",
    page: Math.max(1, Math.floor(Number(get("page"))) || 1),
  };
}

function userOrder({ sort, dir }: UserQuery): Prisma.UserOrderByWithRelationInput {
  switch (sort) {
    case "letters":
      return { letters: { _count: dir } };
    case "lastActiveAt":
      return { lastActiveAt: { sort: dir, nulls: "last" } };
    case "status":
      return { blockedAt: { sort: dir, nulls: dir === "asc" ? "first" : "last" } };
    default:
      return { [sort]: dir };
  }
}

export async function listUsers(query: UserQuery) {
  const where: Prisma.UserWhereInput = {
    ...(query.q && { email: { contains: query.q, mode: "insensitive" } }),
    ...(query.status === "active" && { blockedAt: null }),
    ...(query.status === "blocked" && { blockedAt: { not: null } }),
  };
  const [users, total] = await Promise.all([
    db.user.findMany({
      where,
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
        lastActiveAt: true,
        blockedAt: true,
        _count: { select: { letters: true } },
      },
      orderBy: [userOrder(query), { email: "asc" }],
      skip: (query.page - 1) * usersPerPage,
      take: usersPerPage,
    }),
    db.user.count({ where }),
  ]);
  return { users, total, pages: Math.max(1, Math.ceil(total / usersPerPage)) };
}

export const messageFilters = ["open", "handled", "all"] as const;
export type MessageFilter = (typeof messageFilters)[number];

export function parseMessageFilter(value: unknown): MessageFilter {
  return (messageFilters as readonly unknown[]).includes(value) ? (value as MessageFilter) : "open";
}

export function listMessages(filter: MessageFilter) {
  return db.contactMessage.findMany({
    where: filter === "all" ? {} : { handledAt: filter === "open" ? null : { not: null } },
    orderBy: [{ handledAt: "asc" }, { createdAt: "desc" }],
  });
}

// "admin@example.com" becomes "a•••@example.com": enough to recognise, not enough to contact.
export function maskEmail(email: string): string {
  const [name, domain] = email.split("@");
  return `${name.slice(0, 1)}•••@${domain ?? ""}`;
}

export const logPerPage = 50;

// Newest first. Each line shows who it was about: the e-mail of the user or message, or the
// masked address stored when the user was deleted.
export async function listLog(page: number) {
  const [entries, total] = await Promise.all([
    db.adminLog.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * logPerPage,
      take: logPerPage,
    }),
    db.adminLog.count(),
  ]);
  const ids = entries.flatMap((entry) => (entry.targetId ? [entry.targetId] : []));
  const [users, messages] = await Promise.all([
    db.user.findMany({ where: { id: { in: ids } }, select: { id: true, email: true } }),
    db.contactMessage.findMany({ where: { id: { in: ids } }, select: { id: true, email: true } }),
  ]);
  const emails = new Map([...users, ...messages].map((item) => [item.id, item.email]));
  return {
    entries: entries.map(({ targetId, targetLabel, ...entry }) => ({
      ...entry,
      target: (targetId && emails.get(targetId)) ?? targetLabel,
    })),
    pages: Math.max(1, Math.ceil(total / logPerPage)),
  };
}

const dayMs = 86_400_000;

export async function stats(now = new Date()) {
  const today = startOfDay(now);
  const [accounts, letters, newAccounts, openMessages, perDay, perWeek, languages, categories] =
    await Promise.all([
      db.user.count(),
      db.letter.count(),
      db.user.count({ where: { createdAt: { gte: new Date(now.getTime() - 7 * dayMs) } } }),
      db.contactMessage.count({ where: { handledAt: null } }),
      countPer("day", new Date(today.getTime() - 13 * dayMs)),
      countPer("week", new Date(startOfWeek(today).getTime() - 7 * 7 * dayMs)),
      db.letter.groupBy({ by: ["language"], _count: { _all: true } }),
      db.letter.groupBy({ by: ["category"], _count: { _all: true } }),
    ]);
  return {
    accounts,
    letters,
    newAccounts,
    openMessages,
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
