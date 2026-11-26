import Link from "next/link";
import type { Messages } from "@/messages";
import { InstallButton } from "./install-button";

export function Footer({ t }: { t: Messages }) {
  const links = [
    { href: "/privacy", label: t.nav.privacy },
    { href: "/about", label: t.nav.about },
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
          <li>
            <InstallButton />
          </li>
        </ul>
        <p className="text-base text-muted">{t.common.disclaimer}</p>
      </div>
    </footer>
  );
}
