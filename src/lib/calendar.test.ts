import { describe, expect, it } from "vitest";
import { buildIcs } from "./calendar";

const event = {
  uid: "abc",
  date: "2026-12-31",
  title: "Betalen voor: Belastingdienst",
  description: "Regel 1\nRegel 2; met komma, en puntkomma",
};

describe("buildIcs", () => {
  it("creates an all-day event with a reminder", () => {
    const ics = buildIcs([event], new Date("2026-11-26T10:00:00Z"));
    expect(ics).toContain("DTSTART;VALUE=DATE:20261231");
    expect(ics).toContain("DTEND;VALUE=DATE:20270101");
    expect(ics).toContain("DTSTAMP:20261126T100000Z");
    expect(ics).toContain("TRIGGER:-P1D");
    expect(ics.split("\r\n").at(-1)).toBe("");
  });

  it("escapes special characters", () => {
    expect(buildIcs([event])).toContain("Regel 1\\nRegel 2\\; met komma\\, en puntkomma");
  });

  it("folds long lines without splitting characters", () => {
    const title = "Herinnering: الضرائب ".repeat(10);
    const ics = buildIcs([{ ...event, title }]);
    for (const line of ics.split("\r\n")) {
      expect(new TextEncoder().encode(line).length).toBeLessThanOrEqual(75);
    }
    expect(ics.replace(/\r\n /g, "")).toContain(`SUMMARY:${title}`);
  });
});
