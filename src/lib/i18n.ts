import { cookies } from "next/headers";
import { messages } from "@/messages";
import { defaultLanguage, isLanguageCode, type LanguageCode } from "./languages";

export const languageCookie = "lang";

export async function getLanguageCode(): Promise<LanguageCode> {
  const value = (await cookies()).get(languageCookie)?.value;
  return isLanguageCode(value) ? value : defaultLanguage;
}

export async function getMessages() {
  return messages[await getLanguageCode()];
}

export async function requestLanguage(request: Request): Promise<LanguageCode> {
  const value = new URL(request.url).searchParams.get("language");
  return isLanguageCode(value) ? value : getLanguageCode();
}

export async function hasChosenLanguage(): Promise<boolean> {
  return (await cookies()).has(languageCookie);
}
