"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "./i18n";
import { LanguagePicker } from "./language-picker";
import { Logo } from "./logo";

export function Header({ loggedIn }: { loggedIn: boolean }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const links = [
    { href: "/upload", label: t.nav.upload },
    { href: "/letters", label: t.nav.letters },
    loggedIn ? { href: "/account", label: t.nav.account } : { href: "/login", label: t.nav.login },
  ];

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="rounded-lg">
          <Logo />
        </Link>
        <div className="sm:order-last">
          <LanguagePicker />
        </div>
        <nav
          aria-label={t.nav.main}
          className="order-last w-full sm:order-none sm:w-auto sm:flex-1 sm:px-4"
        >
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                  className="inline-block py-2 font-bold text-primary underline-offset-4 hover:underline aria-[current=page]:text-ink aria-[current=page]:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
