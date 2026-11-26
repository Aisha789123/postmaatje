"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import type { LanguageCode } from "@/lib/languages";
import {
  parseLocalLetter,
  readLocalLetter,
  saveLocalLetter,
  subscribeLocalLetter,
} from "@/lib/local-letter";
import { errorText } from "@/lib/errors";
import { toggle } from "@/lib/steps";
import { Explanation } from "./explanation";
import { useI18n } from "./i18n";

export function LocalResult() {
  const { language: uiLanguage, t } = useI18n();
  const raw = useSyncExternalStore(subscribeLocalLetter, readLocalLetter, () => undefined);
  const letter = useMemo(() => (raw === undefined ? null : parseLocalLetter(raw)), [raw]);
  const [chosen, setChosen] = useState<LanguageCode | null>(null);
  const [translating, setTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (raw === undefined) return null;
  const language =
    chosen ?? (letter?.explanations[uiLanguage] ? uiLanguage : (letter?.original ?? null));
  if (!letter || !language) {
    return (
      <div className="panel space-y-4">
        <p className="text-lg">{t.result.missing}</p>
        <Link href="/upload" className="button">
          {t.nav.upload}
        </Link>
      </div>
    );
  }

  async function changeLanguage(code: LanguageCode) {
    if (!letter) return;
    setError(null);
    if (letter.explanations[code]) return setChosen(code);
    setTranslating(true);
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ explanation: letter.explanations[letter.original], language: code }),
    }).catch(() => null);
    setTranslating(false);
    if (!response?.ok) return setError(errorText(t, null));
    const data = await response.json();
    saveLocalLetter({
      ...letter,
      explanations: { ...letter.explanations, [code]: data.explanation },
    });
    setChosen(code);
  }

  return (
    <div className="space-y-6">
      {error && (
        <p role="alert" className="alert">
          {error}
        </p>
      )}
      <Explanation
        explanation={letter.explanations[language]!}
        language={language}
        doneSteps={letter.doneSteps}
        translating={translating}
        onToggleStep={(index) =>
          saveLocalLetter({ ...letter, doneSteps: toggle(letter.doneSteps, index) })
        }
        onLanguage={changeLanguage}
      />
      <section className="notice space-y-3 lg:w-[calc((100%-1.5rem)*2/3)]">
        <p className="text-lg">{t.result.keep}</p>
        <Link href="/register" className="button-quiet">
          {t.result.keepButton}
        </Link>
      </section>
      <Link href="/upload" className="button w-full sm:w-auto">
        {t.result.another}
      </Link>
    </div>
  );
}
