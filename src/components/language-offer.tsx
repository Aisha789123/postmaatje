"use client";

import { useRouter } from "next/navigation";
import { useSyncExternalStore, useTransition } from "react";
import { setLanguage } from "@/app/actions";
import { defaultLanguage, getLanguage, isLanguageCode, type LanguageCode } from "@/lib/languages";
import type { Messages } from "@/messages";

type Offers = Record<LanguageCode, Messages["languageOffer"]>;

// Shown on a first visit when the browser prefers another supported language. The website
// stays Dutch until someone says yes; both answers are remembered in the language cookie.
export function LanguageOffer({ offers }: { offers: Offers }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const code = useSyncExternalStore(subscribeNothing, browserLanguage, () => null);
  if (!code) return null;

  const offer = offers[code];
  const { dir } = getLanguage(code);

  function answer(choice: LanguageCode) {
    startTransition(async () => {
      await setLanguage(choice);
      router.refresh();
    });
  }

  return (
    <div lang={code} dir={dir} className="border-b border-line bg-primary-soft">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-3 px-4 py-3">
        <p className="flex-1 font-bold">{offer.question}</p>
        <button
          type="button"
          className="button min-h-11 px-5 text-base"
          disabled={pending}
          onClick={() => answer(code)}
        >
          {offer.yes}
        </button>
        <button
          type="button"
          className="button-quiet min-h-11 px-5"
          disabled={pending}
          onClick={() => answer(defaultLanguage)}
        >
          {offer.no}
        </button>
      </div>
    </div>
  );
}

function subscribeNothing() {
  return () => {};
}

function browserLanguage(): LanguageCode | null {
  for (const tag of navigator.languages) {
    const code = tag.split("-")[0].toLowerCase();
    if (code === defaultLanguage) return null;
    if (isLanguageCode(code)) return code;
  }
  return null;
}
