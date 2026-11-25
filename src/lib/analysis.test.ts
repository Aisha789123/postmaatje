import { describe, expect, it } from "vitest";
import { mock } from "./ai/mock";
import { analysisSchema, deadlinesOf, parseAnalysis, type Analysis } from "./analysis";

async function example(): Promise<Analysis> {
  return mock.analyze([], "nl");
}

describe("parseAnalysis", () => {
  it("accepts the mock output", async () => {
    expect(analysisSchema.safeParse(await example()).success).toBe(true);
  });

  it("rejects unknown help ids", async () => {
    const analysis = { ...(await example()), help: [{ id: "call_0800", reason: "" }] };
    expect(() => parseAnalysis(analysis)).toThrow();
  });

  it("drops dates that are not real YYYY-MM-DD dates", async () => {
    const analysis = await example();
    const facts = ["15 maart 2026", "2026-02-30", "2026-03-15"].map((date) => ({
      ...analysis.facts[0],
      date,
    }));
    const parsed = parseAnalysis({ ...analysis, facts });
    expect(parsed.facts.map((fact) => fact.date)).toEqual([null, null, "2026-03-15"]);
  });
});

describe("deadlinesOf", () => {
  it("returns dated deadlines, earliest first", async () => {
    const analysis = await example();
    const base = analysis.facts[0];
    const facts = [
      { ...base, date: "2026-05-01" },
      { ...base, kind: "amount" as const, date: "2026-01-01" },
      { ...base, date: null },
      { ...base, date: "2026-04-01" },
    ];
    expect(deadlinesOf({ ...analysis, facts }).map((fact) => fact.date)).toEqual([
      "2026-04-01",
      "2026-05-01",
    ]);
  });
});
