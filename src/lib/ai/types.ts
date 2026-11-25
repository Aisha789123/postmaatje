import type { Analysis } from "@/lib/analysis";
import type { LanguageCode } from "@/lib/languages";

export type ImageType = "image/jpeg" | "image/png" | "image/webp";

export type LetterPage =
  | { type: "image"; mediaType: ImageType; data: Buffer }
  | { type: "pdf"; data: Buffer }
  | { type: "text"; text: string };

export interface AiProvider {
  analyze(pages: LetterPage[], language: LanguageCode): Promise<Analysis>;
  translate(analysis: Analysis, language: LanguageCode): Promise<Analysis>;
}

export class AiError extends Error {
  constructor(readonly code: "failed" | "pdf_without_text") {
    super(`AI request failed: ${code}`);
  }
}

export function today(): string {
  return new Date().toISOString().slice(0, 10);
}
