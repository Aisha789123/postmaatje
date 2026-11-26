import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminNav } from "@/components/admin/admin-nav";
import { requireUserId } from "@/auth";
import { requireAdmin } from "@/lib/admin-access";
import { adminText } from "@/messages/admin";

// Personal data: always rendered for this request, never cached.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: adminText.title, robots: { index: false } };

// Logged out: go to login. Logged in but not an admin: /admin does not exist.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireUserId("/admin");
  if (!(await requireAdmin())) notFound();

  return (
    <div lang="nl" dir="ltr" className="wide section space-y-6">
      <h1 className="text-3xl font-bold">{adminText.title}</h1>
      <AdminNav />
      <p className="notice measure text-base">{adminText.privacy}</p>
      {children}
    </div>
  );
}
