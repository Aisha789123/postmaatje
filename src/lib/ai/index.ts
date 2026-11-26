import type { Analysis } from "@/lib/analysis";
import { redactBsnDeep } from "@/lib/bsn";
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
// A BSN is removed from the answer, whatever the model returned: it is never stored or shown.
async function run(request: () => Promise<Analysis>): Promise<Analysis> {
  try {
    return redactBsnDeep(await request());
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
