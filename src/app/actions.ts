"use server";

import { cookies } from "next/headers";
import { languageCookie } from "@/lib/i18n";
import { isLanguageCode } from "@/lib/languages";

export async function setLanguage(code: string) {
  if (!isLanguageCode(code)) return;
  (await cookies()).set(languageCookie, code, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    path: "/",
  });
}
