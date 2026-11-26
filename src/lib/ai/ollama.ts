import { extractText } from "unpdf";
import { z } from "zod";
import { analysisSchema, parseAnalysis } from "@/lib/analysis";
import { redactBsn } from "@/lib/bsn";
import { AiError, today, type AiProvider, type LetterPage } from "./types";
import { analyzeRequest, systemPrompt, translateRequest } from "./prompt";

type Message = { role: "system" | "user"; content: string; images?: string[] };

const responseSchema = z.object({ message: z.object({ content: z.string() }) });

export const ollama: AiProvider = {
  async analyze(pages, language) {
    const texts = await Promise.all(pages.map(pageText));
    const images = pages.flatMap((page) =>
      page.type === "image" ? [page.data.toString("base64")] : [],
    );
    const letter = texts.filter(Boolean).join("\n\n");
    return chat({
      role: "user",
      content: `${letter}\n\n${analyzeRequest(language, today())}`,
      images,
    });
  },
  translate: (analysis, language) =>
    chat({ role: "user", content: translateRequest(analysis, language) }),
};

async function chat(message: Message) {
  const response = await fetch(`${process.env.OLLAMA_URL || "http://localhost:11434"}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: process.env.OLLAMA_MODEL || "qwen2.5vl:7b",
      stream: false,
      format: z.toJSONSchema(analysisSchema),
      options: { temperature: 0 },
      messages: [{ role: "system", content: systemPrompt }, message],
    }),
  });
  if (!response.ok) throw new AiError("failed");
  const { message: reply } = responseSchema.parse(await response.json());
  return parseAnalysis(JSON.parse(reply.content));
}

// Local vision models cannot read PDFs, so we use the text layer. Scanned PDFs have none.
async function pageText(page: LetterPage): Promise<string> {
  if (page.type === "text") return page.text;
  if (page.type === "image") return "";
  const { text } = await extractText(new Uint8Array(page.data), { mergePages: true });
  if (!text.trim()) throw new AiError("pdfWithoutText");
  return redactBsn(text);
}
