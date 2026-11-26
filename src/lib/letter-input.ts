import type { ImageType, LetterPage } from "./ai";
import { redactBsn } from "./bsn";
import { maxFileMb, maxPages } from "./limits";
import { isLanguageCode, type LanguageCode } from "./languages";

const imageTypes: string[] = ["image/jpeg", "image/png", "image/webp"] satisfies ImageType[];

export class InputError extends Error {
  constructor(readonly code: "empty" | "tooMany" | "tooBig" | "wrongType" | "invalid") {
    super(`Invalid letter input: ${code}`);
  }
}

export async function readLetterForm(
  form: FormData,
): Promise<{ pages: LetterPage[]; language: LanguageCode }> {
  const language = form.get("language");
  if (!isLanguageCode(language)) throw new InputError("invalid");

  const files = form.getAll("files").filter((value) => value instanceof File && value.size > 0);
  const text = String(form.get("text") ?? "").trim();
  if (files.length === 0 && !text) throw new InputError("empty");
  if (files.length > maxPages) throw new InputError("tooMany");

  const pages = await Promise.all((files as File[]).map(toPage));
  if (text) pages.push({ type: "text", text: redactBsn(text.slice(0, 50_000)) });
  return { pages, language };
}

async function toPage(file: File): Promise<LetterPage> {
  if (file.size > maxFileMb * 1024 * 1024) throw new InputError("tooBig");
  const data = Buffer.from(await file.arrayBuffer());
  if (file.type === "application/pdf") return { type: "pdf", data };
  if (imageTypes.includes(file.type))
    return { type: "image", mediaType: file.type as ImageType, data };
  throw new InputError("wrongType");
}
