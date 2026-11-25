export const languages = [
  { code: "nl", name: "Nederlands", english: "Dutch", speech: "nl-NL", dir: "ltr" },
  { code: "en", name: "English", english: "English", speech: "en-GB", dir: "ltr" },
  { code: "ar", name: "العربية", english: "Arabic", speech: "ar", dir: "rtl" },
  { code: "tr", name: "Türkçe", english: "Turkish", speech: "tr-TR", dir: "ltr" },
  { code: "so", name: "Soomaali", english: "Somali", speech: "so-SO", dir: "ltr" },
  { code: "ti", name: "ትግርኛ", english: "Tigrinya", speech: "ti-ER", dir: "ltr" },
  { code: "pl", name: "Polski", english: "Polish", speech: "pl-PL", dir: "ltr" },
  { code: "uk", name: "Українська", english: "Ukrainian", speech: "uk-UA", dir: "ltr" },
] as const;

export type Language = (typeof languages)[number];
export type LanguageCode = Language["code"];

export const defaultLanguage: LanguageCode = "nl";

export function isLanguageCode(value: unknown): value is LanguageCode {
  return languages.some((language) => language.code === value);
}

export function getLanguage(code: LanguageCode): Language {
  return languages.find((language) => language.code === code)!;
}
