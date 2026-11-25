import { claude } from "./claude";
import { mock } from "./mock";
import { ollama } from "./ollama";

export * from "./types";

export function providerName(): "claude" | "ollama" | "mock" {
  const name = process.env.AI_PROVIDER;
  if (name === "claude" && process.env.ANTHROPIC_API_KEY) return "claude";
  if (name === "ollama") return "ollama";
  return "mock";
}

export function getProvider() {
  return { claude, ollama, mock }[providerName()];
}
