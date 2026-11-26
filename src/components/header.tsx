"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminText } from "@/messages/admin";
import { AccountMenu } from "./account-menu";
import { useI18n } from "./i18n";
import { LanguagePicker } from "./language-picker";
import { Logo } from "./logo";

export function Header({ email, admin }: { email: string | null; admin: boolean }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const inAdmin = pathname.startsWith("/admin");
  const links = [
    { href: "/upload", label: t.nav.upload },
    { href: "/letters", label: t.nav.letters },
    ...(admin ? [{ href: "/admin", label: adminText.title }] : []),
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="wide flex min-h-18 items-center gap-3 py-3 md:gap-8">
        <div className="flex shrink-0 items-center gap-3">
          <Link href="/" className="rounded-lg">
            <Logo />
          </Link>
          {inAdmin && (
            <span
              lang="nl"
              className="hidden rounded-md bg-ink px-2 py-0.5 text-sm font-bold text-white sm:inline-block"
            >
              {adminText.title}
            </span>
          )}
        </div>

        <nav aria-label={t.nav.main} className="hidden md:block">
          <ul className="flex items-center gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                  className="inline-flex min-h-11 items-center rounded-lg px-4 font-bold text-primary no-underline hover:bg-primary-soft aria-[current=page]:bg-primary aria-[current=page]:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-3">
          <LanguagePicker />
          {email ? (
            <AccountMenu email={email} admin={admin} />
          ) : (
            <div className="hidden items-center gap-5 md:flex">
              <Link
                href="/login"
                aria-current={pathname.startsWith("/login") ? "page" : undefined}
                className="link no-underline hover:underline aria-[current=page]:underline"
              >
                {t.nav.login}
              </Link>
              <Link href="/register" className="button min-h-11 px-5 py-2 text-base">
                {t.nav.register}
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
