"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setLanguage } from "@/app/actions";
import { languages } from "@/lib/languages";
import { useI18n } from "./i18n";

export function LanguagePicker() {
  const { language, t } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function change(code: string) {
    startTransition(async () => {
      await setLanguage(code);
      router.refresh();
    });
  }

  return (
    <label className="flex items-center gap-2">
      <span className="sr-only">{t.nav.language}</span>
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" className="text-primary">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path
          d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
      <select
        value={language}
        disabled={pending}
        onChange={(event) => change(event.target.value)}
        className="min-h-12 rounded-lg border-2 border-line bg-white px-2 font-bold"
      >
        {languages.map((option) => (
          <option key={option.code} value={option.code} lang={option.code}>
            {option.name}
          </option>
        ))}
      </select>
    </label>
  );
}
