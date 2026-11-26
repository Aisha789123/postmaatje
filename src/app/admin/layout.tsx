import type { Metadata } from "next";
import Link from "next/link";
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
    <div lang="nl" dir="ltr">
      <div className="bg-ink text-white">
        <div className="wide flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 pb-4">
          <h1 className="text-3xl font-bold">{adminText.title}</h1>
          <Link
            href="/"
            className="ms-auto inline-flex min-h-11 items-center gap-2 font-bold text-white underline-offset-4 hover:underline"
          >
            <span aria-hidden="true" className="rtl:-scale-x-100">
              ←
            </span>
            {adminText.backToSite}
          </Link>
        </div>
        <div className="wide pb-6">
          <AdminNav />
        </div>
      </div>
      <div className="wide section space-y-6">{children}</div>
    </div>
  );
}
