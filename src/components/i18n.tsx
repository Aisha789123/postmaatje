"use client";

import { createContext, use } from "react";
import type { LanguageCode } from "@/lib/languages";
import type { Messages } from "@/messages";

const I18nContext = createContext<{ language: LanguageCode; t: Messages } | null>(null);

export function I18nProvider({
  language,
  t,
  children,
}: {
  language: LanguageCode;
  t: Messages;
  children: React.ReactNode;
}) {
  return <I18nContext value={{ language, t }}>{children}</I18nContext>;
}

export function useI18n() {
  const value = use(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
