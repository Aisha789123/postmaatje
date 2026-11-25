import { describe, expect, it } from "vitest";
import { daysUntil, fill, formatDaysUntil } from "./format";

describe("fill", () => {
  it("replaces known placeholders and leaves the rest", () => {
    expect(fill("{done} van {total} gedaan, {x}", { done: 1, total: 3 })).toBe(
      "1 van 3 gedaan, {x}",
    );
  });
});

describe("daysUntil", () => {
  const now = new Date(2026, 10, 26, 23, 30);

  it("counts calendar days from today", () => {
    expect(daysUntil("2026-11-26", now)).toBe(0);
    expect(daysUntil("2026-11-27", now)).toBe(1);
    expect(daysUntil("2026-11-20", now)).toBe(-6);
  });

  it("formats in the given language", () => {
    expect(formatDaysUntil("2026-11-27", "nl", now)).toBe("morgen");
    expect(formatDaysUntil("2026-11-29", "en", now)).toBe("in 3 days");
  });
});
