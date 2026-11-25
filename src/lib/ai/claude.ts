import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { analysisSchema, parseAnalysis } from "@/lib/analysis";
import { AiError, today, type AiProvider, type LetterPage } from "./types";
import { analyzeRequest, systemPrompt, translateRequest } from "./prompt";

type Content = Anthropic.Beta.BetaContentBlockParam[];

export const claude: AiProvider = {
  analyze: (pages, language) =>
    ask([...pages.map(toBlock), { type: "text", text: analyzeRequest(language, today()) }]),
  translate: (analysis, language) =>
    ask([{ type: "text", text: translateRequest(analysis, language) }]),
};

async function ask(content: Content) {
  const response = await new Anthropic().beta.messages.parse({
    model: process.env.CLAUDE_MODEL || "claude-opus-5-5",
    max_tokens: 16000,
    system: systemPrompt,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { format: betaZodOutputFormat(analysisSchema), effort: "medium" },
    messages: [{ role: "user", content }],
  });
  if (response.stop_reason === "refusal" || !response.parsed_output) throw new AiError("failed");
  return parseAnalysis(response.parsed_output);
}

function toBlock(page: LetterPage): Content[number] {
  switch (page.type) {
    case "image":
      return {
        type: "image",
        source: { type: "base64", media_type: page.mediaType, data: page.data.toString("base64") },
      };
    case "pdf":
      return {
        type: "document",
        source: {
          type: "base64",
          media_type: "application/pdf",
          data: page.data.toString("base64"),
        },
      };
    case "text":
      return { type: "text", text: page.text };
  }
}
