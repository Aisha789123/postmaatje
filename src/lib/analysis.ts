import { z } from "zod";

export const urgencies = ["calm", "attention", "urgent"] as const;
export const categories = [
  "tax",
  "benefits",
  "municipality",
  "uwv",
  "debt",
  "care",
  "insurance",
  "housing",
  "other",
] as const;
export const factKinds = ["deadline", "amount", "reference", "iban", "other"] as const;

// The AI may only point to these. Names and descriptions live in the message files,
// so the app never shows phone numbers or websites the model made up.
export const helpOptions = [
  "legal_aid",
  "digital_government",
  "debt_help",
  "social_team",
  "sender",
  "trusted_person",
] as const;

const isoDate = /^\d{4}-\d{2}-\d{2}$/;

export const factSchema = z.object({
  kind: z.enum(factKinds),
  label: z.string(),
  value: z.string(),
  date: z.string().nullable(),
  quote: z.string(),
});

export const analysisSchema = z.object({
  readable: z.boolean(),
  sender: z.string(),
  category: z.enum(categories),
  subject: z.string(),
  summary: z.string(),
  urgency: z.enum(urgencies),
  steps: z.array(z.string()),
  facts: z.array(factSchema),
  ifIgnored: z.string(),
  help: z.array(z.object({ id: z.enum(helpOptions), reason: z.string() })),
  draft: z.string().nullable(),
});

export type Analysis = z.infer<typeof analysisSchema>;
export type Fact = z.infer<typeof factSchema>;
export type Category = (typeof categories)[number];
export type Urgency = (typeof urgencies)[number];
export type HelpOption = (typeof helpOptions)[number];

// Models sometimes return "15 maart 2026" or an impossible date. A wrong deadline is worse
// than none, so anything that is not a real YYYY-MM-DD date is dropped.
export function parseAnalysis(data: unknown): Analysis {
  // Explanations saved before "category" existed get "other".
  const analysis = analysisSchema.parse({ category: "other", ...(data as object) });
  return {
    ...analysis,
    facts: analysis.facts.map((fact) => ({ ...fact, date: validDate(fact.date) })),
  };
}

function validDate(value: string | null): string | null {
  if (!value || !isoDate.test(value)) return null;
  const date = new Date(`${value}T00:00:00Z`);
  return date.toISOString().startsWith(value) ? value : null;
}

export function deadlinesOf(analysis: Analysis): Fact[] {
  return analysis.facts
    .filter((fact) => fact.kind === "deadline" && fact.date)
    .sort((a, b) => a.date!.localeCompare(b.date!));
}
