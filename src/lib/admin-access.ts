import { currentUser } from "@/auth";
import { adminEmails } from "./admin";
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
