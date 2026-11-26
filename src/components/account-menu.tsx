"use client";

import Link from "next/link";
import { logout } from "@/app/login/actions";
import { adminText } from "@/messages/admin";
import { useI18n } from "./i18n";
import { Menu, menuItemClass } from "./menu";

export function AccountMenu({ email, admin }: { email: string; admin: boolean }) {
  const { t } = useI18n();

  return (
    <Menu
      label={t.nav.accountMenu}
      buttonClass="flex size-12 items-center justify-center rounded-full bg-primary text-xl font-bold text-white uppercase"
      button={<span aria-hidden="true">{email[0]}</span>}
    >
      <p className="truncate px-3 pt-1 pb-2 text-base text-muted">{email}</p>
      <Link href="/letters" className={menuItemClass}>
        {t.nav.letters}
      </Link>
      <Link href="/account" className={menuItemClass}>
        {t.nav.settings}
      </Link>
      {admin && (
        <Link href="/admin" className={menuItemClass}>
          {adminText.title}
        </Link>
      )}
      <form action={logout}>
        <button type="submit" className={menuItemClass}>
          {t.auth.logout}
        </button>
      </form>
    </Menu>
  );
}
