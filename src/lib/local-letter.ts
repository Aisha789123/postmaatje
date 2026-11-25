import type { Analysis } from "./analysis";
import type { LanguageCode } from "./languages";

// Without an account the last letter lives only in this browser. When storage is blocked
// (private mode on some phones) it is kept in memory for this visit.
export type LocalLetter = {
  original: LanguageCode;
  explanations: Partial<Record<LanguageCode, Analysis>>;
  doneSteps: number[];
};

const key = "postmaatje:letter";
const listeners = new Set<() => void>();
let fallback: string | null = null;

export function subscribeLocalLetter(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function readLocalLetter(): string | null {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export function parseLocalLetter(raw: string | null): LocalLetter | null {
  return raw ? (JSON.parse(raw) as LocalLetter) : null;
}

export function saveLocalLetter(letter: LocalLetter) {
  fallback = JSON.stringify(letter);
  try {
    localStorage.setItem(key, fallback);
  } catch {
    // Kept in memory only.
  }
  listeners.forEach((listener) => listener());
}

export function clearLocalData() {
  fallback = null;
  try {
    localStorage.clear();
    sessionStorage.clear();
  } catch {
    // Nothing stored, nothing to clear.
  }
  listeners.forEach((listener) => listener());
}
