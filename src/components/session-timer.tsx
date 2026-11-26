"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { useI18n } from "./i18n";

type Props = { idleMinutes: number; warningMinutes: number };

// The server ends a login after a period without requests. This shows a warning just before,
// so someone who is still reading can stay logged in. Every page change starts the count anew.
export function SessionTimer(props: Props) {
  const pathname = usePathname();
  return <Countdown key={pathname} {...props} />;
}

function Countdown({ idleMinutes, warningMinutes }: Props) {
  const { t } = useI18n();
  const titleId = useId();
  const [round, setRound] = useState(0);
  const [warning, setWarning] = useState(false);

  useEffect(() => {
    const idleMs = idleMinutes * 60_000;
    const warn = setTimeout(() => setWarning(true), idleMs - warningMinutes * 60_000);
    const end = setTimeout(() => {
      window.location.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
    }, idleMs);
    return () => {
      clearTimeout(warn);
      clearTimeout(end);
    };
  }, [round, idleMinutes, warningMinutes]);

  async function stay() {
    const response = await fetch("/api/session", { method: "POST" });
    if (!response.ok) return window.location.replace("/login");
    setWarning(false);
    setRound(round + 1);
  }

  if (!warning) return null;
  return (
    <div
      role="alertdialog"
      aria-labelledby={titleId}
      className="fixed inset-x-3 top-24 z-40 mx-auto max-w-md space-y-3 rounded-2xl border-2 border-attention bg-white p-5 shadow-lg"
    >
      <h2 id={titleId} className="text-xl font-bold">
        {t.session.warning}
      </h2>
      <p>{t.session.warningText}</p>
      <button type="button" className="button w-full" onClick={stay} autoFocus>
        {t.session.stay}
      </button>
    </div>
  );
}
