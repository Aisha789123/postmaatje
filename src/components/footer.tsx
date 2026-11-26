import Link from "next/link";
import type { Messages } from "@/messages";

export function Footer({ t }: { t: Messages }) {
  const links = [
    { href: "/privacy", label: t.nav.privacy },
    { href: "/about", label: t.nav.about },
    { href: "/organizations", label: t.nav.organizations },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
    { href: "/terms", label: t.nav.terms },
    { href: "/accessibility", label: t.nav.accessibility },
  ];

  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-6">
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="link">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-base text-muted">{t.common.disclaimer}</p>
      </div>
    </footer>
  );
}
