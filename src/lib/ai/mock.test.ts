import { describe, expect, it } from "vitest";
import { analysisSchema } from "@/lib/analysis";
import { languages } from "@/lib/languages";
import { mock } from "./mock";
import { mockTexts } from "./mock-texts";

describe("mock", () => {
  it.each(languages.map((language) => language.code))(
    "explains fully in %s",
    async (code) => {
      const analysis = await mock.analyze([{ type: "text", text: "brief" }], code);
      expect(analysisSchema.safeParse(analysis).success).toBe(true);
      expect(analysis.summary).toBe(mockTexts[code].summary);
      expect(analysis.steps).toEqual(mockTexts[code].steps);
      expect(analysis.ifIgnored).toBe(mockTexts[code].ifIgnored);
      expect(analysis.facts.map((fact) => fact.label)).toEqual(
        Object.values(mockTexts[code].labels),
      );
      expect(analysis.help.map((item) => item.reason)).toEqual(
        Object.values(mockTexts[code].reasons),
      );
    },
  );

  it("translates into the requested language and keeps the quotes", async () => {
    const dutch = await mock.analyze([], "nl");
    const turkish = await mock.translate(dutch, "tr");
    expect(turkish.summary).toBe(mockTexts.tr.summary);
    expect(turkish.facts.map((fact) => fact.quote)).toEqual(dutch.facts.map((fact) => fact.quote));
  });

  it("uses different text for every language", () => {
    const summaries = new Set(Object.values(mockTexts).map((texts) => texts.summary));
    expect(summaries.size).toBe(languages.length);
  });
});
