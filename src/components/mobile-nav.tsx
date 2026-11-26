"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminText } from "@/messages/admin";
import { useI18n } from "./i18n";
import { Icon } from "./icon";

// On phones the main actions sit at the bottom, within reach of a thumb.
export function MobileNav({ loggedIn, admin }: { loggedIn: boolean; admin: boolean }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const account = loggedIn
    ? { href: "/account", label: t.nav.accountShort }
    : { href: "/login", label: t.nav.login };
  const items = [
    { href: "/upload", label: t.nav.explainShort, icon: "file" as const },
    { href: "/letters", label: t.nav.letters, icon: "inbox" as const },
    { ...account, icon: "user" as const },
    ...(admin ? [{ href: "/admin", label: adminText.title, icon: "shield" as const }] : []),
  ];

  return (
    <nav
      aria-label={t.nav.main}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className={`grid ${admin ? "grid-cols-4" : "grid-cols-3"}`}>
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={pathname.startsWith(item.href) ? "page" : undefined}
              className="relative flex min-h-16 flex-col items-center justify-center gap-0.5 px-1 py-2 text-sm font-bold text-muted no-underline aria-[current=page]:bg-primary-soft aria-[current=page]:text-primary"
            >
              <Icon name={item.icon} size={26} />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
