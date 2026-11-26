import { currentUser } from "@/auth";
import { isAdmin } from "./admin";
import { notFound, unauthorized } from "./api";
import { db } from "./db";

// Checked on every request, so removing an address from ADMIN_EMAILS takes effect at once.
// The role column follows, so the user list can show who is an admin.
export async function requireAdmin() {
  const user = await currentUser();
  if (!user) return null;
  const role = isAdmin(user) ? "ADMIN" : "USER";
  if (user.role !== role) await db.user.update({ where: { id: user.id }, data: { role } });
  return role === "ADMIN" ? { ...user, role } : null;
}

export type Admin = NonNullable<Awaited<ReturnType<typeof requireAdmin>>>;

export function logAction(admin: Admin, action: string, targetId: string, targetLabel?: string) {
  return db.adminLog.create({
    data: { adminEmail: admin.email, action, targetId, targetLabel },
  });
}

// Logged out: 401, like every other route with personal data. Logged in without the admin
// role: 404, so the admin API does not reveal that it exists.
export async function notAdmin() {
  return (await currentUser()) ? notFound() : unauthorized();
}
