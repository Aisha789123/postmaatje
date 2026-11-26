"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setLanguage } from "@/app/actions";
import { getLanguage, languages, type LanguageCode } from "@/lib/languages";
import { useI18n } from "./i18n";
import { Menu, menuItemClass } from "./menu";

export function LanguagePicker() {
  const { language, t } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function change(code: LanguageCode) {
    startTransition(async () => {
      await setLanguage(code);
      router.refresh();
    });
  }

  return (
    <Menu
      label={`${t.nav.language}: ${getLanguage(language).name}`}
      buttonClass="flex h-11 items-center gap-1.5 rounded-lg border-2 border-line bg-white px-2.5 font-bold uppercase hover:border-primary sm:px-3"
      button={
        <>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="text-primary"
          >
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
            <path
              d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          {language}
        </>
      }
    >
      <ul>
        {languages.map((option) => (
          <li key={option.code}>
            <button
              type="button"
              lang={option.code}
              dir={option.dir}
              disabled={pending}
              aria-current={option.code === language}
              onClick={() => change(option.code)}
              className={menuItemClass}
            >
              {option.name}
            </button>
          </li>
        ))}
      </ul>
    </Menu>
  );
}
