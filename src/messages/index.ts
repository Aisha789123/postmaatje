import type { LanguageCode } from "@/lib/languages";
import { ar } from "./ar";
import { en } from "./en";
import { nl, type Messages } from "./nl";
import { pl } from "./pl";
import { so } from "./so";
import { ti } from "./ti";
import { tr } from "./tr";
import { uk } from "./uk";

export type { Messages };

export const messages: Record<LanguageCode, Messages> = { nl, en, ar, tr, so, ti, pl, uk };
