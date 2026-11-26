import Link from "next/link";
import type { Messages } from "@/messages";
import { Logo } from "./logo";

export function Footer({ t }: { t: Messages }) {
  const columns = [
    {
      title: t.footer.help,
      links: [
        { href: "/upload", label: t.nav.upload },
        { href: "/letters", label: t.nav.letters },
        { href: "/faq", label: t.nav.faq },
      ],
    },
    {
      title: t.footer.about,
      links: [
        { href: "/organizations", label: t.nav.organizations },
        { href: "/about", label: t.nav.about },
        { href: "/contact", label: t.nav.contact },
      ],
    },
    {
      title: t.footer.legal,
      links: [
        { href: "/privacy", label: t.nav.privacy },
        { href: "/terms", label: t.nav.terms },
        { href: "/accessibility", label: t.nav.accessibility },
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-white">
      <div className="wide grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div className="space-y-3">
          <Logo />
          <p className="text-muted">{t.meta.description}</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="mb-4 font-bold">{column.title}</h2>
            <ul className="space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="wide flex flex-col gap-2 py-6 text-base text-muted sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} PostMaatje</p>
          <p className="font-bold text-ink">{t.common.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
