"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { readLocalLetter, subscribeLocalLetter } from "@/lib/local-letter";
import { useI18n } from "./i18n";

export function LocalLetterLink() {
  const { t } = useI18n();
  const stored = useSyncExternalStore(subscribeLocalLetter, readLocalLetter, () => null);
  if (!stored) return null;
  return (
    <Link href="/result" className="button-quiet">
      {t.letters.local}
    </Link>
  );
}
