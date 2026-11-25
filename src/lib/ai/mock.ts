import type { Analysis } from "@/lib/analysis";
import type { AiProvider } from "./types";

// Fixed example output, used in tests and when no AI is configured.
// The deadline moves with the current date so it always shows up as "soon".
export const mock: AiProvider = {
  analyze: async (_pages, language) => example(language === "en" ? "en" : "nl"),
  translate: async (analysis, language) => (language === "en" ? example("en") : analysis),
};

function example(language: "nl" | "en"): Analysis {
  const deadline = new Date(Date.now() + 12 * 24 * 60 * 60 * 1000);
  const iso = deadline.toISOString().slice(0, 10);
  const written = deadline.toLocaleDateString("nl-NL", { dateStyle: "long", timeZone: "UTC" });
  const facts: Analysis["facts"] = [
    {
      kind: "deadline",
      label: language === "nl" ? "Betalen voor" : "Pay before",
      value: written,
      date: iso,
      quote: `Betaal het bedrag uiterlijk ${written}.`,
    },
    {
      kind: "amount",
      label: language === "nl" ? "Bedrag" : "Amount",
      value: "€ 312,00",
      date: null,
      quote: "U moet nog € 312,00 betalen.",
    },
    {
      kind: "reference",
      label: language === "nl" ? "Betalingskenmerk" : "Payment reference",
      value: "1234 5678 9012 3456",
      date: null,
      quote: "Vermeld bij uw betaling het betalingskenmerk 1234 5678 9012 3456.",
    },
    {
      kind: "iban",
      label: language === "nl" ? "Rekeningnummer" : "Account number (IBAN)",
      value: "NL12 BANK 0123 4567 89",
      date: null,
      quote: "Maak het bedrag over naar NL12 BANK 0123 4567 89.",
    },
  ];
  const draft =
    "Geachte heer, mevrouw,\n\nIk heb uw aanmaning ontvangen over de aanslag inkomstenbelasting 2025 (betalingskenmerk 1234 5678 9012 3456). Ik kan het bedrag van € 312,00 niet in één keer betalen. Ik vraag u om een betalingsregeling.\n\nIk kan per maand [bedrag] betalen.\n\nMet vriendelijke groet,\n\n[je naam]\n[je adres]";

  if (language === "en") {
    return {
      readable: true,
      sender: "Belastingdienst (Tax Administration)",
      subject: "Reminder: income tax 2025 not paid",
      summary:
        "The Tax Administration says you have not yet paid your income tax bill for 2025. You still have to pay € 312.00.",
      urgency: "urgent",
      steps: [
        "Check if you have already paid this amount.",
        "Pay € 312.00 to the account number in the letter.",
        "Use the payment reference when you pay.",
        "Can you not pay it all at once? Ask for a payment plan.",
      ],
      facts,
      ifIgnored:
        "If you do not pay on time, you will get a demand with extra costs. After that, a bailiff can come.",
      help: [
        { id: "sender", reason: "Call or write to them if you think the amount is wrong." },
        { id: "debt_help", reason: "Get help if you have more bills you cannot pay." },
      ],
      draft,
    };
  }

  return {
    readable: true,
    sender: "Belastingdienst",
    subject: "Herinnering: inkomstenbelasting 2025 niet betaald",
    summary:
      "De Belastingdienst zegt dat je de rekening voor je inkomstenbelasting 2025 nog niet hebt betaald. Je moet nog € 312,00 betalen.",
    urgency: "urgent",
    steps: [
      "Kijk of je dit bedrag al hebt betaald.",
      "Betaal € 312,00 naar het rekeningnummer in de brief.",
      "Zet het betalingskenmerk bij je betaling.",
      "Kun je niet alles in één keer betalen? Vraag een betalingsregeling aan.",
    ],
    facts,
    ifIgnored:
      "Als je niet op tijd betaalt, krijg je een dwangbevel met extra kosten. Daarna kan er een deurwaarder komen.",
    help: [
      { id: "sender", reason: "Bel of schrijf als je denkt dat het bedrag niet klopt." },
      {
        id: "debt_help",
        reason: "Vraag hulp als je meer rekeningen hebt die je niet kunt betalen.",
      },
    ],
    draft,
  };
}
