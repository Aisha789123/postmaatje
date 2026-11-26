"use client";

import Link from "next/link";
import { adminText } from "@/messages/admin";
import { useI18n } from "./i18n";
import { LogoutButton } from "./logout-button";
import { Menu, menuItemClass } from "./menu";

export function AccountMenu({ email, admin }: { email: string; admin: boolean }) {
  const { t } = useI18n();

  return (
    <Menu
      label={t.nav.accountMenu}
      buttonClass="flex size-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-white uppercase hover:bg-primary-dark"
      button={<span aria-hidden="true">{email[0]}</span>}
    >
      <p className="truncate px-3 pt-1 pb-2 text-base text-muted">{email}</p>
      <Link href="/letters" className={menuItemClass}>
        {t.nav.letters}
      </Link>
      <Link href="/account" className={menuItemClass}>
        {t.nav.account}
      </Link>
      {admin && (
        <Link href="/admin" className={menuItemClass}>
          {adminText.title}
        </Link>
      )}
      <LogoutButton className={menuItemClass} />
    </Menu>
  );
}
