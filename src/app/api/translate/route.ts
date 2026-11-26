import { z } from "zod";
import { translateAnalysis } from "@/lib/ai";
import { parseAnalysis } from "@/lib/analysis";
import { errorResponse } from "@/lib/api";
import { languages } from "@/lib/languages";

export const maxDuration = 300;

const bodySchema = z.object({
  explanation: z.unknown().transform(parseAnalysis),
  language: z.enum(languages.map((language) => language.code)),
});

export async function POST(request: Request) {
  try {
    const { explanation, language } = bodySchema.parse(await request.json());
    return Response.json({ explanation: await translateAnalysis(explanation, language), language });
  } catch (error) {
    return errorResponse(error);
  }
}
