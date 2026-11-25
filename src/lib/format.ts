import type { LanguageCode } from "./languages";

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

export function formatDate(iso: string, language: LanguageCode): string {
  return new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString(language, {
    dateStyle: "long",
    timeZone: "UTC",
  });
}

export function daysUntil(iso: string, now = new Date()): number {
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((Date.parse(`${iso.slice(0, 10)}T00:00:00Z`) - today) / 86_400_000);
}

export function formatDaysUntil(iso: string, language: LanguageCode, now = new Date()): string {
  return new Intl.RelativeTimeFormat(language, { numeric: "auto" }).format(
    daysUntil(iso, now),
    "day",
  );
}
