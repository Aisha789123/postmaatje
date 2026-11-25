import { describe, expect, it } from "vitest";
import { messages } from ".";

function placeholders(value: unknown, path = ""): Record<string, string[]> {
  if (typeof value === "string") return { [path]: (value.match(/\{\w+\}/g) ?? []).sort() };
  if (Array.isArray(value) || (value && typeof value === "object")) {
    return Object.entries(value).reduce(
      (all, [key, child]) => ({ ...all, ...placeholders(child, `${path}.${key}`) }),
      {},
    );
  }
  return {};
}

describe("messages", () => {
  const dutch = placeholders(messages.nl);

  it.each(Object.keys(messages))("%s has every text with the same placeholders", (code) => {
    expect(placeholders(messages[code as keyof typeof messages])).toEqual(dutch);
  });
});
