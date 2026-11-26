import { describe, expect, it, vi } from "vitest";
import { analyzeLetter } from "./ai";
import { exampleAnalysis, mock } from "./ai/mock";
import { isBsn, redactBsn, redactBsnDeep } from "./bsn";
import { readLetterForm } from "./letter-input";

describe("isBsn", () => {
  it("accepts numbers that pass the 11-proef", () => {
    expect(isBsn("111222333")).toBe(true);
    expect(isBsn("123456782")).toBe(true);
  });

  it("rejects other numbers", () => {
    expect(isBsn("123456789")).toBe(false);
    expect(isBsn("000000000")).toBe(false);
    expect(isBsn("12345678")).toBe(false);
    expect(isBsn("1234567820")).toBe(false);
  });
});

describe("redactBsn", () => {
  it.each([
    ["Uw BSN is 123456782.", "Uw BSN is [BSN]."],
    ["BSN: 1234.56.782", "BSN: [BSN]"],
    ["BSN 123 456 782 staat op uw pas", "BSN [BSN] staat op uw pas"],
    ["burgerservicenummer 111-222-333", "burgerservicenummer [BSN]"],
    ["123456782 en 111222333", "[BSN] en [BSN]"],
  ])("replaces the BSN in %j", (text, expected) => {
    expect(redactBsn(text)).toBe(expected);
  });

  it.each([
    "Kenmerk 123456789",
    "Betalingskenmerk 1234 5678 9012 3456",
    "Rekening NL86 INGB 0002 4455 88",
    "Bel 0612345678 of 020 123 4567",
    "Dossier 1234567820",
    "Dossier 9123456782",
    "Bedrag € 123.456.782,00",
    "Datum 2026-12-07",
  ])("leaves %j alone", (text) => {
    expect(redactBsn(text)).toBe(text);
  });
});

describe("redactBsnDeep", () => {
  it("removes a BSN from every text in an explanation", () => {
    const analysis = exampleAnalysis("nl");
    analysis.summary = "Dit gaat over BSN 123456782.";
    analysis.facts[2] = {
      ...analysis.facts[2],
      value: "123456782",
      quote: "Uw burgerservicenummer: 1234.56.782",
    };
    analysis.steps = ["Noem je BSN 123 456 782 aan de telefoon."];

    const redacted = redactBsnDeep(analysis);

    expect(JSON.stringify(redacted)).not.toMatch(/123\D?456\D?782|1234\.56\.782/);
    expect(redacted.summary).toBe("Dit gaat over BSN [BSN].");
    expect(redacted.facts[2].value).toBe("[BSN]");
    expect(redacted.steps[0]).toBe("Noem je BSN [BSN] aan de telefoon.");
    expect(redacted.facts[0].date).toBe(analysis.facts[0].date);
    expect(redacted.urgency).toBe("urgent");
  });
});

describe("the AI layer", () => {
  it("never passes a BSN in pasted text to the AI", async () => {
    const form = new FormData();
    form.append("language", "nl");
    form.append("text", "Uw burgerservicenummer is 1234.56.782. U moet betalen.");
    const { pages } = await readLetterForm(form);
    expect(pages).toEqual([
      { type: "text", text: "Uw burgerservicenummer is [BSN]. U moet betalen." },
    ]);
  });

  it("removes a BSN that the AI returns anyway", async () => {
    const leaked = { ...exampleAnalysis("nl"), summary: "Je BSN is 111222333." };
    vi.spyOn(mock, "analyze").mockResolvedValueOnce(leaked);
    const analysis = await analyzeLetter([{ type: "text", text: "brief" }], "nl");
    expect(analysis.summary).toBe("Je BSN is [BSN].");
  });
});
