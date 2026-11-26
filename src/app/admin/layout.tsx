import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminNav } from "@/components/admin/admin-nav";
import { requireAdmin } from "@/lib/admin-access";
import { adminText } from "@/messages/admin";

export const metadata: Metadata = { title: adminText.title, robots: { index: false } };

// Not an admin? Then /admin does not exist.
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await requireAdmin())) notFound();

  return (
    <div lang="nl" dir="ltr" className="space-y-6">
      <h1 className="text-3xl font-bold">{adminText.title}</h1>
      <AdminNav />
      <p className="notice text-base">{adminText.privacy}</p>
      {children}
    </div>
  );
}
