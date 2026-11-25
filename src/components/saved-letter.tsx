"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorText } from "@/lib/errors";
import { fill } from "@/lib/format";
import type { LanguageCode } from "@/lib/languages";
import type { LetterView } from "@/lib/letters";
import { statuses, type Status } from "@/lib/status";
import { toggle } from "@/lib/steps";
import { Explanation } from "./explanation";
import { useI18n } from "./i18n";

export function SavedLetter({ letter: initial }: { letter: LetterView }) {
  const { t } = useI18n();
  const router = useRouter();
  const [letter, setLetter] = useState(initial);
  const [translating, setTranslating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const url = `/api/letters/${letter.id}`;

  async function save(changes: Partial<Pick<LetterView, "status" | "doneSteps">>) {
    setLetter((current) => ({ ...current, ...changes }));
    const response = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changes),
    }).catch(() => null);
    setError(response?.ok ? null : errorText(t, null));
  }

  function toggleStep(index: number) {
    const doneSteps = toggle(letter.doneSteps, index);
    save(letter.status === "NEW" ? { doneSteps, status: "IN_PROGRESS" } : { doneSteps });
  }

  async function changeLanguage(language: LanguageCode) {
    setTranslating(true);
    const response = await fetch(`${url}?language=${language}`).catch(() => null);
    setTranslating(false);
    if (!response?.ok) return setError(errorText(t, null));
    setLetter(await response.json());
  }

  async function remove() {
    if (!confirm(t.result.deleteConfirm)) return;
    await fetch(url, { method: "DELETE" });
    router.push("/letters");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      {error && (
        <p role="alert" className="alert">
          {error}
        </p>
      )}
      <Explanation
        explanation={letter.explanation}
        language={letter.language}
        doneSteps={letter.doneSteps}
        translating={translating}
        onToggleStep={toggleStep}
        onLanguage={changeLanguage}
      />
      <section className="panel space-y-4">
        <label className="block">
          <span className="label text-xl">{t.result.status}</span>
          <select
            value={letter.status}
            onChange={(event) => save({ status: event.target.value as Status })}
            className="field"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {t.result.statuses[status]}
              </option>
            ))}
          </select>
        </label>
        {letter.files.length > 0 && (
          <div>
            <h2 className="mb-2 text-xl font-bold">{t.result.files}</h2>
            <ul className="space-y-1">
              {letter.files.map((file, index) => (
                <li key={file.id}>
                  <a href={`${url}/files/${file.id}`} target="_blank" className="link">
                    {fill(t.result.file, { n: index + 1 })}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        <button
          type="button"
          onClick={remove}
          className="button-quiet border-urgent text-urgent hover:bg-urgent-soft"
        >
          {t.result.delete}
        </button>
      </section>
    </div>
  );
}
