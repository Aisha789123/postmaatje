import type { Messages } from "@/messages";
import { fill } from "./format";
import { maxFileMb, maxPages } from "./limits";

export function errorText(t: Messages, code: unknown): string {
  const template =
    typeof code === "string" && code in t.errors
      ? t.errors[code as keyof Messages["errors"]]
      : t.common.error;
  return fill(template, { max: maxPages, mb: maxFileMb });
}
