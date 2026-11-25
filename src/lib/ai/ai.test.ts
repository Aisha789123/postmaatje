import { afterEach, describe, expect, it, vi } from "vitest";
import { mock } from "./mock";
import { ollama } from "./ollama";
import { translateRequest } from "./prompt";
import { providerName } from ".";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("providerName", () => {
  it("uses mock when nothing is set", () => {
    vi.stubEnv("AI_PROVIDER", "");
    expect(providerName()).toBe("mock");
  });

  it("falls back to mock when claude has no key", () => {
    vi.stubEnv("AI_PROVIDER", "claude");
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    expect(providerName()).toBe("mock");
  });

  it("uses claude with a key", () => {
    vi.stubEnv("AI_PROVIDER", "claude");
    vi.stubEnv("ANTHROPIC_API_KEY", "test");
    expect(providerName()).toBe("claude");
  });

  it("uses ollama", () => {
    vi.stubEnv("AI_PROVIDER", "ollama");
    expect(providerName()).toBe("ollama");
  });
});

describe("mock", () => {
  it("translates to English", async () => {
    const dutch = await mock.analyze([{ type: "text", text: "brief" }], "nl");
    const english = await mock.translate(dutch, "en");
    expect(english.summary).toMatch(/Tax Administration/);
    expect(english.facts.map((fact) => fact.quote)).toEqual(dutch.facts.map((fact) => fact.quote));
  });
});

describe("ollama", () => {
  it("sends the letter text and parses the JSON reply", async () => {
    const expected = await mock.analyze([], "nl");
    const fetch = vi.fn(async (_url: string, _init: RequestInit) =>
      Response.json({ message: { content: JSON.stringify(expected) } }),
    );
    vi.stubGlobal("fetch", fetch);

    const result = await ollama.analyze([{ type: "text", text: "Geachte heer Jansen" }], "tr");

    expect(result).toEqual(expected);
    const body = JSON.parse(fetch.mock.calls[0][1].body as string);
    expect(body.messages[1].content).toContain("Geachte heer Jansen");
    expect(body.messages[1].content).toContain("Turkish");
    expect(body.format.type).toBe("object");
  });

  it("fails on an error response", async () => {
    vi.stubGlobal("fetch", async () => new Response("", { status: 500 }));
    await expect(ollama.translate(await mock.analyze([], "nl"), "en")).rejects.toThrow();
  });
});

describe("translateRequest", () => {
  it("includes the explanation and keeps quotes", async () => {
    const request = translateRequest(await mock.analyze([], "nl"), "ar");
    expect(request).toContain("Arabic");
    expect(request).toContain("Betaal het bedrag uiterlijk");
  });
});
