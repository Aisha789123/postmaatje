import Link from "next/link";
import type { Messages } from "@/messages";
import { Logo } from "./logo";

export function Footer({ t }: { t: Messages }) {
  const columns = [
    [
      { href: "/upload", label: t.nav.upload },
      { href: "/letters", label: t.nav.letters },
      { href: "/faq", label: t.nav.faq },
      { href: "/organizations", label: t.nav.organizations },
    ],
    [
      { href: "/about", label: t.nav.about },
      { href: "/contact", label: t.nav.contact },
      { href: "/privacy", label: t.nav.privacy },
      { href: "/terms", label: t.nav.terms },
      { href: "/accessibility", label: t.nav.accessibility },
    ],
  ];

  return (
    <footer className="border-t border-line bg-white">
      <div className="page-width grid gap-10 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="measure text-muted">{t.meta.description}</p>
          <p className="font-bold">{t.common.disclaimer}</p>
        </div>
        {columns.map((links, index) => (
          <ul key={index} className="space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-primary underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </footer>
  );
}
