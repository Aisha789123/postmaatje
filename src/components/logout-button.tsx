"use client";

import { useTransition } from "react";
import { logout } from "@/app/login/actions";
import { useI18n } from "./i18n";

// After logging out the page is fully reloaded, so nothing of the previous user stays in
// the browser's memory or in the router cache.
export function LogoutButton({ className }: { className: string }) {
  const { t } = useI18n();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      className={className}
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await logout();
          window.location.replace("/");
        })
      }
    >
      {t.auth.logout}
    </button>
  );
}
