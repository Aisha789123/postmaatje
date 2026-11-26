"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminText } from "@/messages/admin";

const links = [
  { href: "/admin", label: adminText.nav.overview },
  { href: "/admin/users", label: adminText.nav.users },
  { href: "/admin/messages", label: adminText.nav.messages },
  { href: "/admin/log", label: adminText.nav.log },
];

export function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label={adminText.title}>
      <ul className="flex flex-wrap gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="inline-flex min-h-11 items-center rounded-full border-2 border-white/60 px-4 font-bold text-white no-underline hover:bg-white/15 aria-[current=page]:border-white aria-[current=page]:bg-white aria-[current=page]:text-ink"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
