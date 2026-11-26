import { currentUser } from "@/auth";
import { adminEmails } from "./admin";
import { notFound, unauthorized } from "./api";
import { db } from "./db";

// Admins have the ADMIN role. Someone listed in ADMIN_EMAILS gets that role on first visit.
export async function requireAdmin() {
  const user = await currentUser();
  if (!user) return null;
  if (user.role === "ADMIN") return user;
  if (!adminEmails().includes(user.email)) return null;
  await db.user.update({ where: { id: user.id }, data: { role: "ADMIN" } });
  return { ...user, role: "ADMIN" as const };
}

export type Admin = NonNullable<Awaited<ReturnType<typeof requireAdmin>>>;

export function logAction(admin: Admin, action: string, targetId?: string) {
  return db.adminLog.create({ data: { adminEmail: admin.email, action, targetId } });
}

// Logged out: 401, like every other route with personal data. Logged in without the admin
// role: 404, so the admin API does not reveal that it exists.
export async function notAdmin() {
  return (await currentUser()) ? notFound() : unauthorized();
}
