import type { LanguageCode } from "@/lib/languages";

type MockTexts = {
  sender: string;
  subject: string;
  summary: string;
  steps: string[];
  labels: { deadline: string; amount: string; reference: string; iban: string };
  ifIgnored: string;
  reasons: { sender: string; debt_help: string };
};

// The example letter from the mock provider, written out in every supported language.
export const mockTexts: Record<LanguageCode, MockTexts> = {
  nl: {
    sender: "Belastingdienst",
    subject: "Herinnering: inkomstenbelasting 2025 niet betaald",
    summary:
      "De Belastingdienst zegt dat je de rekening voor je inkomstenbelasting 2025 nog niet hebt betaald. Je moet nog € 312,00 betalen.",
    steps: [
      "Kijk of je dit bedrag al hebt betaald.",
      "Betaal € 312,00 naar het rekeningnummer in de brief.",
      "Zet het betalingskenmerk bij je betaling.",
      "Kun je niet alles in één keer betalen? Vraag een betalingsregeling aan.",
    ],
    labels: {
      deadline: "Betalen voor",
      amount: "Bedrag",
      reference: "Betalingskenmerk",
      iban: "Rekeningnummer",
    },
    ifIgnored:
      "Als je niet op tijd betaalt, krijg je een dwangbevel met extra kosten. Daarna kan er een deurwaarder komen.",
    reasons: {
      sender: "Bel of schrijf als je denkt dat het bedrag niet klopt.",
      debt_help: "Vraag hulp als je meer rekeningen hebt die je niet kunt betalen.",
    },
  },
  en: {
    sender: "Belastingdienst (Tax Administration)",
    subject: "Reminder: income tax 2025 not paid",
    summary:
      "The Tax Administration says you have not yet paid your income tax bill for 2025. You still have to pay € 312.00.",
    steps: [
      "Check if you have already paid this amount.",
      "Pay € 312.00 to the account number in the letter.",
      "Use the payment reference when you pay.",
      "Can you not pay it all at once? Ask for a payment plan.",
    ],
    labels: {
      deadline: "Pay before",
      amount: "Amount",
      reference: "Payment reference",
      iban: "Account number (IBAN)",
    },
    ifIgnored:
      "If you do not pay on time, you will get a demand with extra costs. After that, a bailiff can come.",
    reasons: {
      sender: "Call or write to them if you think the amount is wrong.",
      debt_help: "Get help if you have more bills you cannot pay.",
    },
  },
  ar: {
    sender: "Belastingdienst (مصلحة الضرائب)",
    subject: "تذكير: لم تدفع ضريبة الدخل لعام 2025",
    summary:
      "تقول مصلحة الضرائب إنك لم تدفع بعد فاتورة ضريبة الدخل لعام 2025. ما زال عليك دفع 312,00 يورو.",
    steps: [
      "تحقق إن كنت قد دفعت هذا المبلغ من قبل.",
      "ادفع 312,00 يورو إلى رقم الحساب المذكور في الرسالة.",
      "اكتب رقم الدفع (betalingskenmerk) عند الدفع.",
      "لا تستطيع دفع المبلغ كله مرة واحدة؟ اطلب خطة تقسيط.",
    ],
    labels: {
      deadline: "ادفع قبل",
      amount: "المبلغ",
      reference: "رقم الدفع",
      iban: "رقم الحساب (IBAN)",
    },
    ifIgnored:
      "إذا لم تدفع في الوقت المحدد، ستصلك مطالبة رسمية مع تكاليف إضافية. بعد ذلك قد يأتي محضر قضائي.",
    reasons: {
      sender: "اتصل أو اكتب لهم إذا كنت تعتقد أن المبلغ غير صحيح.",
      debt_help: "اطلب المساعدة إذا كانت لديك فواتير أخرى لا تستطيع دفعها.",
    },
  },
  tr: {
    sender: "Belastingdienst (Vergi Dairesi)",
    subject: "Hatırlatma: 2025 gelir vergisi ödenmedi",
    summary:
      "Vergi Dairesi, 2025 gelir vergisi faturanızı henüz ödemediğinizi söylüyor. Hâlâ 312,00 € ödemeniz gerekiyor.",
    steps: [
      "Bu tutarı daha önce ödeyip ödemediğinizi kontrol edin.",
      "312,00 €'yu mektuptaki hesap numarasına ödeyin.",
      "Ödeme yaparken ödeme numarasını (betalingskenmerk) yazın.",
      "Hepsini bir kerede ödeyemiyor musunuz? Taksitli ödeme isteyin.",
    ],
    labels: {
      deadline: "Son ödeme tarihi",
      amount: "Tutar",
      reference: "Ödeme numarası",
      iban: "Hesap numarası (IBAN)",
    },
    ifIgnored:
      "Zamanında ödemezseniz ek masraflı bir ödeme emri alırsınız. Daha sonra icra memuru gelebilir.",
    reasons: {
      sender: "Tutarın yanlış olduğunu düşünüyorsanız arayın veya yazın.",
      debt_help: "Ödeyemediğiniz başka faturalarınız da varsa yardım isteyin.",
    },
  },
  so: {
    sender: "Belastingdienst (Xafiiska Canshuurta)",
    subject: "Xusuusin: canshuurta dakhliga 2025 lama bixin",
    summary:
      "Xafiiska Canshuurtu wuxuu leeyahay weli ma aadan bixin biilka canshuurta dakhliga ee 2025. Weli waxaad bixinaysaa € 312,00.",
    steps: [
      "Hubi in aad horey u bixisay lacagtan.",
      "Bixi € 312,00 lambarka akoonka ee ku qoran warqadda.",
      "Ku qor lambarka lacag bixinta (betalingskenmerk) marka aad bixinayso.",
      "Ma bixin kartaa dhammaan hal mar? Codso qorshe lacag bixin.",
    ],
    labels: {
      deadline: "Bixi ka hor",
      amount: "Lacagta",
      reference: "Lambarka lacag bixinta",
      iban: "Lambarka akoonka (IBAN)",
    },
    ifIgnored:
      "Haddii aadan waqtiga ku bixin, waxaad heli doontaa amar lacag bixin oo leh kharash dheeraad ah. Kadib deurwaarder ayaa iman kara.",
    reasons: {
      sender: "Wac ama u qor haddii aad u malaynayso in lacagtu khaldan tahay.",
      debt_help: "Codso caawimaad haddii aad leedahay biilal kale oo aadan bixin karin.",
    },
  },
  ti: {
    sender: "Belastingdienst (ቤት ጽሕፈት ግብሪ)",
    subject: "መዘኻኸሪ: ግብሪ ኣታዊ 2025 ኣይተኸፍለን",
    summary: "ቤት ጽሕፈት ግብሪ ሕሳብ ግብሪ ኣታዊ 2025 ገና ከም ዘይከፈልካ ይብል። ገና € 312,00 ክትከፍል ኣለካ።",
    steps: [
      "ነዚ መጠን ድሮ ከፊልካዮ እንተ ኾንካ ኣረጋግጽ።",
      "€ 312,00 ናብቲ ኣብ ደብዳቤ ዘሎ ቁጽሪ ሕሳብ ክፈል።",
      "ክትከፍል ከለኻ ቁጽሪ ክፍሊት (betalingskenmerk) ጽሓፍ።",
      "ኩሉ ብሓንሳብ ክትከፍል ኣይትኽእልን? ብክፋል ንምኽፋል ሕተት።",
    ],
    labels: {
      deadline: "ቅድሚ እዚ ክፈል",
      amount: "መጠን",
      reference: "ቁጽሪ ክፍሊት",
      iban: "ቁጽሪ ሕሳብ (IBAN)",
    },
    ifIgnored:
      "ብግዜኡ እንተ ዘይከፊልካ፡ ተወሳኺ ወጻኢ ዘለዎ ትእዛዝ ክፍሊት ክመጸካ እዩ። ድሕሪኡ deurwaarder ክመጽእ ይኽእል።",
    reasons: {
      sender: "እቲ መጠን ጌጋ እዩ ኢልካ እንተ ሓሰብካ ደውል ወይ ጸሓፍ።",
      debt_help: "ክትከፍሎም ዘይትኽእል ካልኦት ሕሳባት እንተ ኣለዉኻ ሓገዝ ሕተት።",
    },
  },
  pl: {
    sender: "Belastingdienst (urząd skarbowy)",
    subject: "Przypomnienie: niezapłacony podatek dochodowy za 2025",
    summary:
      "Urząd skarbowy pisze, że nie zapłaciłeś jeszcze rachunku za podatek dochodowy za 2025 rok. Musisz jeszcze zapłacić 312,00 €.",
    steps: [
      "Sprawdź, czy już zapłaciłeś tę kwotę.",
      "Zapłać 312,00 € na numer konta podany w liście.",
      "Przy płatności podaj numer płatności (betalingskenmerk).",
      "Nie możesz zapłacić wszystkiego naraz? Poproś o rozłożenie na raty.",
    ],
    labels: {
      deadline: "Zapłać do",
      amount: "Kwota",
      reference: "Numer płatności",
      iban: "Numer konta (IBAN)",
    },
    ifIgnored:
      "Jeśli nie zapłacisz na czas, dostaniesz nakaz zapłaty z dodatkowymi kosztami. Potem może przyjść komornik.",
    reasons: {
      sender: "Zadzwoń lub napisz, jeśli uważasz, że kwota jest błędna.",
      debt_help: "Poproś o pomoc, jeśli masz więcej rachunków, których nie możesz zapłacić.",
    },
  },
  uk: {
    sender: "Belastingdienst (податкова служба)",
    subject: "Нагадування: податок на доходи за 2025 рік не сплачено",
    summary:
      "Податкова служба пише, що ви ще не сплатили рахунок за податок на доходи за 2025 рік. Вам ще потрібно сплатити 312,00 €.",
    steps: [
      "Перевірте, чи ви вже сплатили цю суму.",
      "Сплатіть 312,00 € на номер рахунку з листа.",
      "Під час оплати вкажіть платіжний код (betalingskenmerk).",
      "Не можете сплатити все одразу? Попросіть про розстрочку.",
    ],
    labels: {
      deadline: "Сплатити до",
      amount: "Сума",
      reference: "Платіжний код",
      iban: "Номер рахунку (IBAN)",
    },
    ifIgnored:
      "Якщо ви не сплатите вчасно, отримаєте вимогу з додатковими витратами. Після цього може прийти судовий виконавець.",
    reasons: {
      sender: "Зателефонуйте або напишіть, якщо вважаєте, що сума неправильна.",
      debt_help: "Попросіть допомоги, якщо маєте ще рахунки, які не можете сплатити.",
    },
  },
};
