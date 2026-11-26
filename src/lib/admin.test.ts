import { describe, expect, it } from "vitest";
import { adminEmails, fillPeriods } from "./admin";

describe("adminEmails", () => {
  it("reads a comma separated list", () => {
    expect(adminEmails(" Aisha@Example.com, beheer@example.com ,,")).toEqual([
      "aisha@example.com",
      "beheer@example.com",
    ]);
  });

  it("is empty when nothing is set", () => {
    expect(adminEmails("")).toEqual([]);
  });
});

describe("fillPeriods", () => {
  it("lists every period, with zero where nothing happened", () => {
    const counts = new Map([
      ["2026-11-24", 2],
      ["2026-11-26", 5],
    ]);
    expect(fillPeriods(counts, new Date("2026-11-26T00:00:00Z"), 3, 1)).toEqual([
      { period: "2026-11-24", count: 2 },
      { period: "2026-11-25", count: 0 },
      { period: "2026-11-26", count: 5 },
    ]);
  });
});
