// Definice sekcí administrace. Každá sekce = jedna tabulka v Supabase + pole formuláře.

export type FieldType = "text" | "textarea" | "number" | "select" | "date" | "checkbox" | "list" | "ref" | "url";

export interface Field {
  key: string;
  label: string;
  type: FieldType;
  options?: string[];     // pro select
  ref?: string;           // pro ref: název tabulky
  refLabel?: string;      // pro ref: pole, které se zobrazí
  required?: boolean;
  placeholder?: string;
  hint?: string;
  wide?: boolean;         // přes celou šířku formuláře
}

export interface Section {
  id: string;             // název tabulky v Supabase
  title: string;
  singular: string;
  addLabel: string;       // text tlačítka „Přidat …“ (4. pád)
  newTitle: string;       // nadpis formuláře pro nový záznam
  group: "firma" | "web";
  description: string;
  fields: Field[];
  columns: string[];      // pole zobrazená v seznamu
  sortBy: string;
  sortDir?: "asc" | "desc";
  readonly?: boolean;     // nelze přidávat (např. poptávky z webu)
}

export const JOB_STATUSES = ["Poptávka", "Nabídka", "Realizace", "Hotovo", "Zrušeno"];
export const LEAD_STATUSES = ["new", "contacted", "closed"];
export const SERVICES_LIST = [
  "Weby a e-shopy", "Aplikace a systémy na míru", "API integrace a AI automatizace", "Sociální sítě",
  "Online marketing", "Design a branding", "Reporty a data", "Správa a podpora", "Jiné",
];

export const sections: Section[] = [
  // ---------------- FIRMA ----------------
  {
    id: "leads", title: "Poptávky", singular: "poptávka", addLabel: "poptávku", newTitle: "Nová poptávka", group: "firma", readonly: true,
    description: "Zprávy z kontaktního formuláře na webu.",
    fields: [
      { key: "name", label: "Jméno", type: "text" },
      { key: "email", label: "E-mail", type: "text" },
      { key: "phone", label: "Telefon", type: "text" },
      { key: "company", label: "Firma", type: "text" },
      { key: "status", label: "Stav", type: "select", options: LEAD_STATUSES },
      { key: "message", label: "Zpráva", type: "textarea", wide: true },
    ],
    columns: ["name", "company", "status", "created_at"], sortBy: "created_at", sortDir: "desc",
  },
  {
    id: "customers", title: "Klienti", singular: "klient", addLabel: "klienta", newTitle: "Nový klient", group: "firma",
    description: "Firmy a lidé, pro které pracujete.",
    fields: [
      { key: "name", label: "Název / jméno", type: "text", required: true },
      { key: "contact", label: "Kontaktní osoba", type: "text" },
      { key: "email", label: "E-mail", type: "text" },
      { key: "phone", label: "Telefon", type: "text" },
      { key: "ico", label: "IČO", type: "text" },
      { key: "web", label: "Web", type: "url" },
      { key: "note", label: "Poznámka", type: "textarea", wide: true },
    ],
    columns: ["name", "contact", "email", "phone"], sortBy: "name",
  },
  {
    id: "jobs", title: "Zakázky", singular: "zakázka", addLabel: "zakázku", newTitle: "Nová zakázka", group: "firma",
    description: "Projekty od poptávky po dokončení, včetně částky a fakturace.",
    fields: [
      { key: "title", label: "Název zakázky", type: "text", required: true },
      { key: "customer_id", label: "Klient", type: "ref", ref: "customers", refLabel: "name" },
      { key: "status", label: "Stav", type: "select", options: JOB_STATUSES, required: true },
      { key: "services", label: "Služby", type: "list", hint: "oddělte čárkou", placeholder: "Weby a e-shopy, Online marketing" },
      { key: "price", label: "Cena (Kč)", type: "number" },
      { key: "date", label: "Datum (podpis / zahájení)", type: "date" },
      { key: "deadline", label: "Termín dokončení", type: "date" },
      { key: "invoiced", label: "Vyfakturováno", type: "checkbox" },
      { key: "paid", label: "Zaplaceno", type: "checkbox" },
      { key: "note", label: "Poznámka", type: "textarea", wide: true },
    ],
    columns: ["title", "customerId", "status", "price", "deadline"], sortBy: "date", sortDir: "desc",
  },
  {
    id: "tasks", title: "Úkoly", singular: "úkol", addLabel: "úkol", newTitle: "Nový úkol", group: "firma",
    description: "Co je potřeba udělat a do kdy.",
    fields: [
      { key: "title", label: "Úkol", type: "text", required: true },
      { key: "job_id", label: "Zakázka", type: "ref", ref: "jobs", refLabel: "title" },
      { key: "due", label: "Termín", type: "date" },
      { key: "priority", label: "Priorita", type: "select", options: ["Nízká", "Střední", "Vysoká"] },
      { key: "done", label: "Hotovo", type: "checkbox" },
      { key: "note", label: "Poznámka", type: "textarea", wide: true },
    ],
    columns: ["title", "jobId", "due", "priority", "done"], sortBy: "due",
  },
  {
    id: "notes", title: "Poznámky", singular: "poznámka", addLabel: "poznámku", newTitle: "Nová poznámka", group: "firma",
    description: "Poznámky ke klientům a odkazy na podklady. Hesla sem nepatří, na ty použijte správce hesel.",
    fields: [
      { key: "title", label: "Nadpis", type: "text", required: true },
      { key: "customer_id", label: "Klient", type: "ref", ref: "customers", refLabel: "name" },
      { key: "links", label: "Odkazy", type: "list", hint: "oddělte čárkou" },
      { key: "body", label: "Text", type: "textarea", wide: true },
    ],
    columns: ["title", "customerId", "updated_at"], sortBy: "updated_at", sortDir: "desc",
  },
  {
    id: "pricing", title: "Ceník", singular: "položka ceníku", addLabel: "položku", newTitle: "Nová položka ceníku", group: "firma",
    description: "Interní ceník jako podklad pro nabídky. Na webu se nezobrazuje.",
    fields: [
      { key: "name", label: "Položka", type: "text", required: true },
      { key: "category", label: "Služba", type: "select", options: SERVICES_LIST },
      { key: "price", label: "Cena", type: "text", placeholder: "např. od 15 000 Kč" },
      { key: "unit", label: "Jednotka", type: "text", placeholder: "projekt, měsíc, hodina…" },
      { key: "position", label: "Pořadí", type: "number" },
      { key: "note", label: "Poznámka", type: "textarea", wide: true },
    ],
    columns: ["name", "category", "price", "unit"], sortBy: "position",
  },

  // ---------------- WEB ----------------
  {
    id: "portfolio", title: "Portfolio", singular: "projekt", addLabel: "projekt", newTitle: "Nový projekt", group: "web",
    description: "Projekty na stránce Portfolio a na úvodní stránce. Ukázkové projekty se označí „Ukázkový projekt“.",
    fields: [
      { key: "title", label: "Nadpis projektu", type: "text", required: true },
      { key: "kind", label: "Typ", type: "select", options: ["ukázka", "klient"], required: true, hint: "ukázka = demo projekt" },
      { key: "client", label: "Klient / název firmy", type: "text", required: true },
      { key: "category", label: "Kategorie", type: "text", placeholder: "Web a sociální sítě" },
      { key: "text", label: "Krátký popis", type: "textarea", wide: true },
      { key: "did", label: "Co jsme dělali", type: "list", hint: "oddělte čárkou", wide: true },
      { key: "result", label: "Výsledek", type: "text", placeholder: "+40 % poptávek" },
      { key: "image", label: "Obrázek (cesta nebo URL)", type: "url", placeholder: "/img/reference/kavarna.jpg" },
      { key: "url", label: "Odkaz na živý web", type: "url" },
      { key: "position", label: "Pořadí", type: "number" },
    ],
    columns: ["title", "client", "kind", "position"], sortBy: "position",
  },
  {
    id: "testimonials", title: "Recenze", singular: "recenze", addLabel: "recenzi", newTitle: "Nová recenze", group: "web",
    description: "Jen skutečné recenze se souhlasem klienta.",
    fields: [
      { key: "quote", label: "Citace", type: "textarea", required: true, wide: true },
      { key: "name", label: "Jméno", type: "text", required: true },
      { key: "role", label: "Funkce", type: "text" },
      { key: "company", label: "Firma", type: "text" },
      { key: "photo", label: "Fotka (cesta nebo URL)", type: "url" },
      { key: "position", label: "Pořadí", type: "number" },
    ],
    columns: ["name", "company", "position"], sortBy: "position",
  },
  {
    id: "client_logos", title: "Loga klientů", singular: "logo", addLabel: "logo", newTitle: "Nové logo", group: "web",
    description: "Řada „Důvěřují nám“ pod úvodem webu.",
    fields: [
      { key: "name", label: "Název firmy", type: "text", required: true },
      { key: "logo", label: "Logo (cesta nebo URL)", type: "url", hint: "bez loga se zobrazí název" },
      { key: "position", label: "Pořadí", type: "number" },
    ],
    columns: ["name", "logo", "position"], sortBy: "position",
  },
  {
    id: "faq", title: "Časté otázky", singular: "otázka", addLabel: "otázku", newTitle: "Nová otázka", group: "web",
    description: "Otázky na stránce Kontakt. Pokud žádné nepřidáte, zobrazí se výchozí.",
    fields: [
      { key: "q", label: "Otázka", type: "text", required: true, wide: true },
      { key: "a", label: "Odpověď", type: "textarea", required: true, wide: true },
      { key: "position", label: "Pořadí", type: "number" },
    ],
    columns: ["q", "position"], sortBy: "position",
  },
];

/** Kontakty a odkazy — site_settings, klíč „contact“. */
export const contactFields: Field[] = [
  { key: "email", label: "E-mail", type: "text" },
  { key: "phone", label: "Telefon", type: "text" },
  { key: "legal", label: "Obchodní jméno / IČO", type: "text", placeholder: "liftdigi · IČO 12345678" },
  { key: "address", label: "Adresa", type: "text", placeholder: "Ulice 1, 602 00 Brno" },
  { key: "area", label: "Působnost", type: "text", placeholder: "Online po celé ČR" },
  { key: "facebook", label: "Facebook", type: "url" },
  { key: "instagram", label: "Instagram", type: "url" },
  { key: "youtube", label: "YouTube", type: "url" },
  { key: "linkedin", label: "LinkedIn", type: "url" },
];
