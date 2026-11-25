"use client";

import { useState } from "react";
import { downloadFile } from "@/lib/download";
import { CopyButton } from "./copy-button";
import { useI18n } from "./i18n";
import { Icon } from "./icon";

export function DraftLetter({ draft }: { draft: string }) {
  const { t } = useI18n();
  const [text, setText] = useState(draft);

  return (
    <section className="panel space-y-4" aria-labelledby="draft-title">
      <h2 id="draft-title" className="text-2xl font-bold">
        {t.result.draftTitle}
      </h2>
      <p>{t.result.draftText}</p>
      <label htmlFor="draft" className="sr-only">
        {t.result.draftLabel}
      </label>
      <textarea
        id="draft"
        lang="nl"
        dir="ltr"
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={12}
        className="field font-normal"
      />
      <div className="flex flex-wrap gap-3">
        <CopyButton text={text} />
        <button
          type="button"
          className="button-quiet"
          onClick={() => downloadFile("antwoord.txt", text, "text/plain;charset=utf-8")}
        >
          <Icon name="download" />
          {t.result.download}
        </button>
      </div>
    </section>
  );
}
