"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AccountMenu } from "./account-menu";
import { useI18n } from "./i18n";
import { LanguagePicker } from "./language-picker";
import { Logo } from "./logo";

export function Header({ email, admin }: { email: string | null; admin: boolean }) {
  const { t } = useI18n();
  const pathname = usePathname();
  // The mobile menu belongs to the page it was opened on, so it closes after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const links = [
    { href: "/upload", label: t.nav.upload },
    { href: "/letters", label: t.nav.letters },
  ];

  function current(href: string) {
    return pathname.startsWith(href) ? "page" : undefined;
  }

  return (
    <header className="border-b border-line bg-white">
      <div className="page-width flex min-h-18 items-center gap-3 py-3 md:gap-6 lg:gap-10">
        <Link href="/" className="shrink-0 rounded-lg">
          <Logo />
        </Link>

        <nav aria-label={t.nav.main} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current(link.href)}
                  className="inline-block py-2 font-bold text-primary underline-offset-8 hover:underline aria-[current=page]:text-ink aria-[current=page]:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-2 sm:gap-3">
          <LanguagePicker />
          {email ? (
            <AccountMenu email={email} admin={admin} />
          ) : (
            <div className="hidden items-center gap-5 md:flex">
              <Link href="/login" className="link no-underline hover:underline">
                {t.nav.login}
              </Link>
              <Link href="/register" className="button min-h-11 px-5 py-2 text-base">
                {t.nav.register}
              </Link>
            </div>
          )}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenOn(open ? null : pathname)}
            className="flex size-11 items-center justify-center rounded-lg border-2 border-line md:hidden"
          >
            <span className="sr-only">{t.nav.main}</span>
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"}
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t.nav.main} className="border-t border-line md:hidden">
          <ul className="page-width py-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current(link.href)}
                  className="block rounded-lg px-2 py-3 text-lg font-bold text-primary no-underline aria-[current=page]:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {!email && (
              <li className="mt-2 grid grid-cols-2 gap-3 border-t border-line pt-4 pb-2">
                <Link href="/login" className="button-quiet">
                  {t.nav.login}
                </Link>
                <Link href="/register" className="button min-h-12 px-4 py-2 text-base">
                  {t.nav.register}
                </Link>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
