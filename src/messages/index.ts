import type { LanguageCode } from "@/lib/languages";
import { nl, type Messages } from "./nl";

export type { Messages };

export const messages: Record<LanguageCode, Messages> = {
  nl,
  en: nl,
  ar: nl,
  tr: nl,
  so: nl,
  ti: nl,
  pl: nl,
  uk: nl,
};
