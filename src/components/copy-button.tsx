"use client";

import { useState } from "react";
import { useI18n } from "./i18n";
import { Icon } from "./icon";

export function CopyButton({ text, label }: { text: string; label?: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button type="button" onClick={copy} className="button-quiet">
      <Icon name={copied ? "check" : "copy"} />
      <span aria-live="polite">{copied ? t.result.copied : (label ?? t.result.copy)}</span>
    </button>
  );
}
