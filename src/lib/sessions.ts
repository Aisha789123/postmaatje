import { cookies } from "next/headers";
import { db } from "./db";

// Letters hold sensitive data and people use shared computers. So by default a login ends when
// the browser closes or after 30 minutes without activity. Only someone who ticks "stay logged
// in" on their own device keeps the login for 30 days; admins never can.

export const sessionCookie = "pm_session";
export const idleMinutes = 30;
export const warningMinutes = 2;
const idleMs = idleMinutes * 60_000;
const rememberMs = 30 * 24 * 60 * 60_000;
// Writing "last seen" on every request is not needed; once per half minute is precise enough.
const touchMs = 30_000;

type Row = { remember: boolean; lastSeenAt: Date; createdAt: Date };

export function isSessionValid(row: Row, now = new Date()): boolean {
  if (row.remember) return now.getTime() - row.createdAt.getTime() < rememberMs;
  return now.getTime() - row.lastSeenAt.getTime() < idleMs;
}

export async function startSession(userId: string, remember: boolean): Promise<string> {
  const { id } = await db.loginSession.create({ data: { userId, remember } });
  (await cookies()).set(sessionCookie, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    // Without maxAge the cookie lives until the browser closes.
    ...(remember && { maxAge: rememberMs / 1000 }),
  });
  return id;
}

// The session in the login token must match the session cookie of this browser, still exist
// and not have expired. Expired sessions are removed.
export async function checkSession(userId: string, sessionId: string | undefined) {
  const cookieId = (await cookies()).get(sessionCookie)?.value;
  if (!sessionId || cookieId !== sessionId) return null;
  const row = await db.loginSession.findFirst({ where: { id: sessionId, userId } });
  if (!row) return null;
  const now = new Date();
  if (!isSessionValid(row, now)) {
    await db.loginSession.delete({ where: { id: row.id } });
    return null;
  }
  if (now.getTime() - row.lastSeenAt.getTime() > touchMs) {
    await db.loginSession.update({ where: { id: row.id }, data: { lastSeenAt: now } });
  }
  return row;
}

export async function endLoginSession(sessionId: string | undefined) {
  if (sessionId) await db.loginSession.deleteMany({ where: { id: sessionId } });
  (await cookies()).delete(sessionCookie);
}
