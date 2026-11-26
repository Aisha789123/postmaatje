import type { Analysis } from "@/lib/analysis";
import type { LanguageCode } from "@/lib/languages";
import { mockTexts } from "./mock-texts";
import type { AiProvider } from "./types";

// Fixed example output, used in tests and when no AI is configured.
// The deadline moves with the current date so it always shows up as "soon".
export const mock: AiProvider = {
  analyze: async (_pages, language) => exampleAnalysis(language),
  translate: async (_analysis, language) => exampleAnalysis(language),
};

const draft =
  "Geachte heer, mevrouw,\n\nIk heb uw aanmaning ontvangen over de aanslag inkomstenbelasting 2025 (betalingskenmerk 1234 5678 9012 3456). Ik kan het bedrag van € 312,00 niet in één keer betalen. Ik vraag u om een betalingsregeling.\n\nIk kan per maand [bedrag] betalen.\n\nMet vriendelijke groet,\n\n[je naam]\n[je adres]";

export function exampleAnalysis(language: LanguageCode): Analysis {
  const texts = mockTexts[language];
  const deadline = new Date(Date.now() + 12 * 24 * 60 * 60 * 1000);
  const written = deadline.toLocaleDateString("nl-NL", { dateStyle: "long", timeZone: "UTC" });

  return {
    readable: true,
    sender: texts.sender,
    category: "tax",
    subject: texts.subject,
    summary: texts.summary,
    urgency: "urgent",
    steps: texts.steps,
    facts: [
      {
        kind: "deadline",
        label: texts.labels.deadline,
        value: written,
        date: deadline.toISOString().slice(0, 10),
        quote: `Betaal het bedrag uiterlijk ${written}.`,
      },
      {
        kind: "amount",
        label: texts.labels.amount,
        value: "€ 312,00",
        date: null,
        quote: "U moet nog € 312,00 betalen.",
      },
      {
        kind: "reference",
        label: texts.labels.reference,
        value: "1234 5678 9012 3456",
        date: null,
        quote: "Vermeld bij uw betaling het betalingskenmerk 1234 5678 9012 3456.",
      },
      {
        kind: "iban",
        label: texts.labels.iban,
        value: "NL12 BANK 0123 4567 89",
        date: null,
        quote: "Maak het bedrag over naar NL12 BANK 0123 4567 89.",
      },
    ],
    ifIgnored: texts.ifIgnored,
    help: [
      { id: "sender", reason: texts.reasons.sender },
      { id: "debt_help", reason: texts.reasons.debt_help },
    ],
    draft,
  };
}
