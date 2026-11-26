"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AccountMenu } from "./account-menu";
import { useI18n } from "./i18n";
import { LanguagePicker } from "./language-picker";
import { Logo } from "./logo";

export function Header({ email, admin }: { email: string | null; admin: boolean }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const links = [
    { href: "/upload", label: t.nav.upload },
    { href: "/letters", label: t.nav.letters },
  ];

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <Link href="/" className="me-auto rounded-lg">
          <Logo />
        </Link>
        <nav aria-label={t.nav.main} className="order-last w-full sm:order-none sm:w-auto">
          <ul className="flex flex-wrap items-center gap-x-5">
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
            {!email && (
              <li className="ms-auto sm:hidden">
                <Link href="/register" className="link">
                  {t.nav.register}
                </Link>
              </li>
            )}
          </ul>
        </nav>
        <LanguagePicker />
        {email ? (
          <AccountMenu email={email} admin={admin} />
        ) : (
          <div className="flex items-center gap-2">
            <Link href="/login" className="button-quiet min-h-12 px-3">
              {t.nav.login}
            </Link>
            <Link href="/register" className="button hidden min-h-12 px-4 text-base sm:inline-flex">
              {t.nav.register}
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
