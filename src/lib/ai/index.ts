import type { Analysis } from "@/lib/analysis";
import type { LanguageCode } from "@/lib/languages";
import { claude } from "./claude";
import { mock } from "./mock";
import { ollama } from "./ollama";
import { AiError, type LetterPage } from "./types";

export * from "./types";

export function providerName(): "claude" | "ollama" | "mock" {
  const name = process.env.AI_PROVIDER;
  if (name === "claude" && process.env.ANTHROPIC_API_KEY) return "claude";
  if (name === "ollama") return "ollama";
  return "mock";
}

export function getProvider() {
  return { claude, ollama, mock }[providerName()];
}

// Provider errors can contain request details, so only the error name is logged.
async function run<T>(request: () => Promise<T>): Promise<T> {
  try {
    return await request();
  } catch (error) {
    if (error instanceof AiError) throw error;
    console.error("AI request failed:", error instanceof Error ? error.name : "unknown error");
    throw new AiError("failed");
  }
}

export function analyzeLetter(pages: LetterPage[], language: LanguageCode) {
  return run(() => getProvider().analyze(pages, language));
}

export function translateAnalysis(analysis: Analysis, language: LanguageCode) {
  return run(() => getProvider().translate(analysis, language));
}
