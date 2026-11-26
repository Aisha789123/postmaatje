import type { Category } from "@/lib/analysis";

// The admin area is only used by the team, so it is Dutch only.
export const adminText = {
  title: "Beheer",
  nav: { overview: "Overzicht", users: "Gebruikers", messages: "Berichten", log: "Logboek" },
  privacy:
    "Je ziet hier alleen totalen en accountgegevens. De inhoud van brieven, uitleg, bedragen, datums en bestanden is nooit zichtbaar.",
  stats: {
    accounts: "Accounts",
    letters: "Brieven",
    perDay: "Brieven per dag (laatste 14 dagen)",
    perWeek: "Brieven per week (laatste 8 weken)",
    languages: "Talen van de uitleg",
    categories: "Soort afzender",
    none: "Nog geen gegevens.",
  },
  categories: {
    tax: "Belastingdienst",
    benefits: "Toeslagen",
    municipality: "Gemeente",
    uwv: "UWV",
    debt: "Incasso of deurwaarder",
    care: "Zorg",
    insurance: "Verzekering",
    housing: "Wonen",
    other: "Overig",
  } satisfies Record<Category, string>,
  users: {
    email: "E-mail",
    joined: "Aangemeld",
    active: "Laatst actief",
    letters: "Brieven",
    status: "Status",
    actions: "Acties",
    admin: "Beheerder",
    blocked: "Geblokkeerd",
    activeStatus: "Actief",
    never: "Nooit",
    you: "Dit ben jij",
    block: "Blokkeer",
    blockConfirm:
      "Deze gebruiker kan dan niet meer inloggen. Je kunt dit later weer ongedaan maken.",
    unblock: "Deblokkeer",
    delete: "Verwijder",
    deleteConfirm:
      "Het account wordt verwijderd met alle brieven, datums en bestanden. Dit kun je niet terugdraaien.",
  },
  messages: {
    empty: "Er zijn geen berichten.",
    contact: "Contact",
    organization: "Voor organisaties",
    from: "Van",
    received: "Ontvangen",
    handled: "Afgehandeld",
    markHandled: "Markeer als afgehandeld",
    reopen: "Zet terug op open",
    open: "Open",
  },
  log: {
    empty: "Nog geen acties.",
    when: "Wanneer",
    who: "Wie",
    what: "Wat",
    target: "Waarop",
    actions: {
      "user.block": "Gebruiker geblokkeerd",
      "user.unblock": "Gebruiker gedeblokkeerd",
      "user.delete": "Gebruiker verwijderd",
      "message.handled": "Bericht afgehandeld",
      "message.reopened": "Bericht heropend",
    } as Record<string, string>,
  },
};
