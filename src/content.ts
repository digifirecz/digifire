// Centrální obsah webu digifire. Texty upravujte zde.

export type IconName =
  | "Compass" | "BrainCircuit" | "Globe" | "ShoppingCart" | "MousePointerClick" | "Cloud"
  | "Users" | "Database" | "Workflow" | "ShieldCheck" | "TrendingUp" | "UsersRound"
  | "Zap" | "Factory" | "Landmark" | "ShoppingBag" | "HeartPulse" | "Truck";

export interface Service {
  slug: string;
  icon: IconName;
  category: "Strategie" | "Experience" | "Technologie" | "Růst";
  title: string;
  short: string;
  intro: string;
  deliverables: { title: string; text: string }[];
  outcomes: string[];
  stack: string[];
}

export const company = {
  name: "digifire",
  legal: "digifire s.r.o.",
  tagline: "Digitální růst, který hoří dlouho.",
  email: "hello@digifire.cz",
  phone: "+420 777 000 000",
  offices: [
    { city: "Praha", address: "Karlín, Praha 8", note: "Centrála" },
    { city: "Brno", address: "Brno-střed", note: "Vývojové centrum" },
    { city: "Bratislava", address: "Staré Mesto", note: "Obchod & delivery" },
  ],
};

export const stats = [
  { value: "70+", label: "specialistů", note: "strategie, design, vývoj, data" },
  { value: "12 let", label: "na trhu", note: "od roku 2014" },
  { value: "240+", label: "dodaných projektů", note: "v 9 zemích Evropy" },
  { value: "3", label: "kanceláře", note: "Praha, Brno, Bratislava" },
];

export const services: Service[] = [
  {
    slug: "digitalni-strategie",
    icon: "Compass",
    category: "Strategie",
    title: "Digitální strategie & architektura",
    short: "Roadmapa, která propojí byznys cíle s technologiemi a rozpočtem.",
    intro:
      "Než se napíše první řádek kódu, potřebujete vědět, kam a proč jdete. Pomáháme vedení firem zmapovat současný stav, vybrat správné platformy a sestavit realistickou roadmapu digitální transformace — s jasnými prioritami, náklady a měřitelnými cíli.",
    deliverables: [
      { title: "Digitální audit", text: "Analýza procesů, systémů, dat a zákaznické cesty. Pojmenujeme slabá místa i rychlé výhry." },
      { title: "Cílová architektura", text: "Návrh systémové krajiny — CMS, commerce, CRM, ERP, integrace a datové toky." },
      { title: "Výběr platforem", text: "Nezávislé srovnání dodavatelů a technologií včetně TCO a rizik vendor lock-inu." },
      { title: "Roadmapa & business case", text: "Etapy, rozpočet, KPI a governance. Dokument, který obhájíte před představenstvem." },
    ],
    outcomes: ["Jasné priority na 12–36 měsíců", "Kratší a levnější implementace", "Shoda IT a byznysu"],
    stack: ["Enterprise architektura", "TOGAF", "Design thinking", "OKR"],
  },
  {
    slug: "ai-a-data",
    icon: "BrainCircuit",
    category: "Technologie",
    title: "AI & data",
    short: "Praktická umělá inteligence, která šetří čas a peníze — ne jen prezentace.",
    intro:
      "AI má smysl tehdy, když řeší konkrétní problém. Identifikujeme procesy s nejvyšší návratností, postavíme datové základy a nasadíme AI řešení do provozu — od inteligentních asistentů přes automatizaci dokumentů po prediktivní analytiku. Postaráme se i o governance a adopci v týmech.",
    deliverables: [
      { title: "AI discovery workshop", text: "Během 2 týdnů najdeme a ohodnotíme use-casy podle dopadu a proveditelnosti." },
      { title: "GenAI asistenti & agenti", text: "Chatboti nad firemními znalostmi, AI agenti pro zákaznickou podporu, obchod i interní procesy." },
      { title: "Datové platformy", text: "Data lake/warehouse, ETL pipeline, datová kvalita a jednotný pohled na zákazníka." },
      { title: "Analytika & predikce", text: "Dashboardy, forecasting poptávky, churn modely a doporučovací systémy." },
    ],
    outcomes: ["Až 40 % úspora času v rutinních procesech", "Rozhodování nad daty v reálném čase", "Bezpečné AI v souladu s AI Act"],
    stack: ["Azure OpenAI", "Claude", "Databricks", "Snowflake", "Power BI", "Python"],
  },
  {
    slug: "weby-a-portaly",
    icon: "Globe",
    category: "Experience",
    title: "Weby & portály",
    short: "Rychlé, bezpečné a snadno spravovatelné weby pro firmy, které rostou.",
    intro:
      "Navrhujeme a vyvíjíme korporátní weby, zákaznické portály a multisite řešení. Stavíme na moderních headless CMS a architektuře, která zvládne vysokou návštěvnost, desítky jazykových mutací i náročné integrace. Váš marketing pak publikuje bez čekání na IT.",
    deliverables: [
      { title: "Korporátní & produktové weby", text: "Od informační architektury po spuštění. Důraz na výkon, SEO a přístupnost (WCAG)." },
      { title: "Zákaznické portály", text: "Samoobsluha, přihlášení, dokumenty, objednávky a napojení na interní systémy." },
      { title: "Headless CMS", text: "Implementace Storyblok, Contentful, Sitecore nebo Strapi podle vašich potřeb." },
      { title: "Péče & rozvoj", text: "SLA podpora, monitoring, bezpečnostní aktualizace a průběžná optimalizace." },
    ],
    outcomes: ["Core Web Vitals v zelených číslech", "Rychlejší publikace obsahu", "Nižší náklady na provoz"],
    stack: ["Next.js", "React", "Storyblok", "Contentful", "Sitecore", "Vercel"],
  },
  {
    slug: "e-commerce",
    icon: "ShoppingCart",
    category: "Experience",
    title: "E-commerce",
    short: "B2C i B2B obchody, které prodávají — a škálují s vámi.",
    intro:
      "Stavíme e-shopy a B2B objednávkové portály na předních commerce platformách i na míru. Řešíme celý ekosystém — katalog, ceny, sklady, platby, logistiku a napojení na ERP — a zákaznický zážitek, který zvyšuje konverze i průměrnou hodnotu objednávky.",
    deliverables: [
      { title: "Commerce strategie", text: "Výběr platformy, obchodní model, omnichannel a mezinárodní expanze." },
      { title: "Implementace platforem", text: "Shopify Plus, commercetools, SAP Commerce, Shopware nebo composable řešení." },
      { title: "B2B portály", text: "Individuální ceníky, rychlé objednávky, schvalovací workflow a self-service." },
      { title: "Optimalizace konverzí", text: "A/B testování, personalizace, checkout a vyhledávání produktů." },
    ],
    outcomes: ["Vyšší konverzní poměr", "Automatizované objednávkové procesy", "Připravenost na nové trhy"],
    stack: ["Shopify Plus", "commercetools", "SAP Commerce", "Shopware", "Algolia", "Stripe"],
  },
  {
    slug: "ux-design",
    icon: "MousePointerClick",
    category: "Experience",
    title: "UX výzkum & design",
    short: "Rozhraní, kterým uživatelé rozumí na první pohled.",
    intro:
      "Dobrý design začíná u lidí. Výzkumem zjistíme, co vaši zákazníci a zaměstnanci skutečně potřebují, a převedeme to do intuitivních rozhraní a škálovatelných design systémů. Každé rozhodnutí podložíme daty a testováním.",
    deliverables: [
      { title: "Uživatelský výzkum", text: "Rozhovory, kontextová pozorování, analýza dat a mapování zákaznické cesty." },
      { title: "UX audit", text: "Heuristická analýza a usability testy s konkrétními doporučeními a prioritami." },
      { title: "UI design & prototypy", text: "Wireframy, vizuální design a klikací prototypy pro rychlé ověření nápadů." },
      { title: "Design systémy", text: "Knihovna komponent ve Figmě i v kódu pro konzistentní a rychlý vývoj." },
    ],
    outcomes: ["Méně chyb a dotazů na podporu", "Vyšší spokojenost (NPS)", "Rychlejší vývoj díky komponentám"],
    stack: ["Figma", "Maze", "Hotjar", "Storybook", "WCAG 2.2"],
  },
  {
    slug: "aplikace-na-miru",
    icon: "Cloud",
    category: "Technologie",
    title: "Cloudové aplikace na míru",
    short: "Webové a mobilní aplikace postavené pro výkon, bezpečnost a růst.",
    intro:
      "Když krabicové řešení nestačí, vyvineme aplikaci přesně pro váš proces. Pracujeme cloud-native, s automatizovaným testováním a CI/CD, takže nové funkce nasazujete často a bez stresu. Pomůžeme i s modernizací legacy systémů a migrací do cloudu.",
    deliverables: [
      { title: "Webové aplikace", text: "Interní nástroje, klientské zóny a SaaS produkty od MVP po enterprise škálu." },
      { title: "Mobilní aplikace", text: "Nativní i cross-platform aplikace pro iOS a Android." },
      { title: "Cloud migrace", text: "Přesun do Azure, AWS nebo GCP včetně optimalizace nákladů (FinOps)." },
      { title: "DevOps & provoz", text: "Infrastruktura jako kód, CI/CD, monitoring a 24/7 dohled." },
    ],
    outcomes: ["Rychlejší time-to-market", "Nižší náklady na infrastrukturu", "Stabilní provoz s SLA"],
    stack: ["TypeScript", ".NET", "Java", "React Native", "Kubernetes", "Azure", "AWS"],
  },
  {
    slug: "crm-a-automatizace",
    icon: "Users",
    category: "Růst",
    title: "CRM & marketing automation",
    short: "Jeden pohled na zákazníka napříč obchodem, marketingem a servisem.",
    intro:
      "Implementujeme a rozvíjíme CRM systémy, které vaše týmy opravdu používají. Propojíme obchod, marketing i zákaznický servis, nastavíme automatizované kampaně a lead scoring a postaráme se, aby data o zákaznících byla čistá a využitelná.",
    deliverables: [
      { title: "Implementace CRM", text: "Salesforce, Microsoft Dynamics 365 nebo HubSpot — návrh, konfigurace, migrace dat." },
      { title: "Marketing automation", text: "Customer journeys, e-mailové a SMS kampaně, segmentace a lead nurturing." },
      { title: "Zákaznický servis", text: "Omnichannel kontaktní centrum, ticketing a znalostní báze." },
      { title: "Adopce & školení", text: "Change management, aby systém nebyl jen drahá databáze kontaktů." },
    ],
    outcomes: ["Kratší obchodní cyklus", "Vyšší retence zákazníků", "Měřitelný ROI marketingu"],
    stack: ["Salesforce", "Dynamics 365", "HubSpot", "Braze", "Segment"],
  },
  {
    slug: "produktova-data-pim",
    icon: "Database",
    category: "Technologie",
    title: "Produktová data (PIM)",
    short: "Správná produktová data na všech kanálech — jednou a pořádně.",
    intro:
      "Nekonzistentní produktová data stojí prodeje i čas. Zavedeme PIM a DAM systémy, které sjednotí informace o produktech, obrázky a dokumenty, a automaticky je distribuují na web, e-shop, marketplace i do tištěných katalogů.",
    deliverables: [
      { title: "Datový model", text: "Návrh struktury produktů, atributů, kategorií a vztahů." },
      { title: "Implementace PIM/DAM", text: "Akeneo, Pimcore, Salsify nebo inRiver včetně migrace dat." },
      { title: "Syndikace", text: "Automatické feedy pro marketplace, distributory a srovnávače." },
      { title: "Datová kvalita", text: "Pravidla úplnosti, workflow schvalování a obohacování pomocí AI." },
    ],
    outcomes: ["Rychlejší uvedení produktů na trh", "Méně vratek díky přesným informacím", "Jeden zdroj pravdy"],
    stack: ["Akeneo", "Pimcore", "Salsify", "inRiver", "Bynder"],
  },
  {
    slug: "integrace-a-erp",
    icon: "Workflow",
    category: "Technologie",
    title: "Systémová integrace & ERP",
    short: "Systémy, které spolu mluví. Bez ručního přepisování dat.",
    intro:
      "Propojujeme e-commerce, CRM, PIM, sklady a účetnictví s ERP systémy tak, aby data proudila automaticky a spolehlivě. Navrhujeme API-first architekturu a integrační platformy, které vydrží růst i výměnu jednotlivých systémů.",
    deliverables: [
      { title: "Integrační architektura", text: "API strategie, event-driven integrace a middleware." },
      { title: "Napojení ERP", text: "SAP S/4HANA, Microsoft Dynamics, Helios, Abra a další." },
      { title: "iPaaS řešení", text: "MuleSoft, Azure Integration Services, Boomi nebo vlastní integrační vrstva." },
      { title: "Monitoring integrací", text: "Přehled o každé zprávě, alerty a automatické opakování při výpadku." },
    ],
    outcomes: ["Konec ručního přepisování", "Data v reálném čase", "Snadná výměna systémů"],
    stack: ["SAP", "MuleSoft", "Azure Integration", "Kafka", "REST / GraphQL"],
  },
  {
    slug: "kyberneticka-bezpecnost",
    icon: "ShieldCheck",
    category: "Technologie",
    title: "Kybernetická bezpečnost",
    short: "Ochrana dat, systémů a reputace — v souladu s NIS2.",
    intro:
      "Bezpečnost není jednorázový projekt. Prověříme vaše aplikace a infrastrukturu, pomůžeme splnit požadavky NIS2 a nového zákona o kybernetické bezpečnosti a zabudujeme bezpečnost přímo do vývojového procesu.",
    deliverables: [
      { title: "Penetrační testy", text: "Testování webů, aplikací, API a cloudové infrastruktury." },
      { title: "NIS2 & compliance", text: "Gap analýza, bezpečnostní politiky a příprava na audit." },
      { title: "DevSecOps", text: "Automatické skenování kódu, závislostí a kontejnerů v CI/CD." },
      { title: "Incident response", text: "Plán reakce na incidenty, cvičení a podpora při řešení." },
    ],
    outcomes: ["Nižší riziko úniku dat", "Splněné regulatorní požadavky", "Důvěra zákazníků"],
    stack: ["OWASP", "ISO 27001", "NIS2", "Microsoft Defender", "Snyk"],
  },
  {
    slug: "vykonnostni-marketing",
    icon: "TrendingUp",
    category: "Růst",
    title: "Výkonnostní marketing & SEO",
    short: "Návštěvnost, která se mění v poptávky a objednávky.",
    intro:
      "Spojujeme data, obsah a technologie do marketingu, který se dá měřit. Staráme se o SEO, PPC, sociální sítě i analytiku — a hlavně o to, aby každá investovaná koruna měla jasnou návratnost.",
    deliverables: [
      { title: "SEO & obsah", text: "Technické SEO, obsahová strategie a optimalizace pro AI vyhledávače (GEO)." },
      { title: "PPC kampaně", text: "Google Ads, Sklik, Meta a LinkedIn s důrazem na ROAS." },
      { title: "Analytika & měření", text: "GA4, server-side tracking, atribuční modely a reporting." },
      { title: "CRO", text: "Optimalizace konverzí landing pages a formulářů na základě testů." },
    ],
    outcomes: ["Vyšší organická návštěvnost", "Nižší cena za akvizici", "Transparentní reporting"],
    stack: ["GA4", "Google Ads", "Sklik", "Meta Ads", "Looker Studio", "Semrush"],
  },
  {
    slug: "dedikovane-tymy",
    icon: "UsersRound",
    category: "Strategie",
    title: "Dedikované týmy & outsourcing",
    short: "Seniorní specialisté, kteří rozšíří váš tým během pár týdnů.",
    intro:
      "Potřebujete zrychlit vývoj nebo pokrýt chybějící expertízu? Sestavíme dedikovaný tým nebo doplníme ten váš o vývojáře, designéry, analytiky či projektové manažery. Fungujeme jako přirozená součást vaší organizace — s vlastním řízením kvality.",
    deliverables: [
      { title: "Dedikovaný tým", text: "Kompletní scrum tým pod naším vedením s jasnými výstupy." },
      { title: "Team augmentation", text: "Jednotliví specialisté do vašeho týmu na měsíce i roky." },
      { title: "Nearshore delivery", text: "Kapacity z Brna a Bratislavy ve stejném časovém pásmu." },
      { title: "Build–Operate–Transfer", text: "Vybudujeme tým, rozjedeme ho a předáme do vaší správy." },
    ],
    outcomes: ["Start do 2–4 týdnů", "Flexibilní kapacita", "Bez náboru a fluktuace"],
    stack: ["Scrum", "Kanban", "SAFe", "Jira", "Confluence"],
  },
];

export const industries = [
  {
    icon: "Zap" as IconName,
    title: "Energetika & utility",
    text: "Zákaznické portály, chytré měření, automatizace obsluhy a AI pro predikci spotřeby. Pomáháme energetikám zvládnout transformaci trhu i rostoucí očekávání zákazníků.",
    points: ["Samoobslužné portály", "Predikce spotřeby", "Digitalizace obsluhy"],
  },
  {
    icon: "ShoppingBag" as IconName,
    title: "E-commerce & retail",
    text: "Omnichannel nákupní zážitek, který propojuje e-shop, kamenné prodejny a věrnostní programy. Personalizace a data, která zvyšují hodnotu každého zákazníka.",
    points: ["Composable commerce", "Personalizace", "Věrnostní programy"],
  },
  {
    icon: "Factory" as IconName,
    title: "Výroba & průmysl",
    text: "B2B portály pro distributory, produktová data, propojení s ERP a datová analytika z výroby. Pomáháme výrobcům prodávat digitálně a rozhodovat chytřeji.",
    points: ["B2B objednávky", "PIM & katalogy", "Průmyslová analytika"],
  },
  {
    icon: "Landmark" as IconName,
    title: "Finance & pojišťovnictví",
    text: "Bezpečné digitální kanály, onboarding klientů, automatizace back-office a AI pro detekci podvodů. Vše v souladu s DORA, NIS2 a regulací ČNB.",
    points: ["Digitální onboarding", "Automatizace procesů", "Regulatorní soulad"],
  },
  {
    icon: "HeartPulse" as IconName,
    title: "Zdravotnictví & farmacie",
    text: "Pacientské portály, objednávkové systémy a správa odborného obsahu s důrazem na ochranu citlivých dat a přístupnost.",
    points: ["Pacientské portály", "Ochrana dat", "Přístupnost"],
  },
  {
    icon: "Truck" as IconName,
    title: "Logistika & distribuce",
    text: "Sledování zásilek, portály pro dopravce a partnery a optimalizace tras pomocí dat. Méně telefonátů, více automatizace.",
    points: ["Partnerské portály", "Tracking", "Optimalizace tras"],
  },
];

// Ilustrativní reference — nahraďte skutečnými projekty a klienty.
export const cases = [
  {
    slug: "energeticky-portal",
    client: "Dodavatel energií",
    industry: "Energetika",
    title: "Samoobslužný portál pro 400 000 domácností",
    summary: "Nový zákaznický portál a AI asistent převzali většinu běžných požadavků, které dříve řešilo call centrum.",
    metrics: [
      { value: "−38 %", label: "hovorů na call centrum" },
      { value: "4,7/5", label: "hodnocení aplikace" },
    ],
    services: ["UX výzkum & design", "Weby & portály", "AI & data"],
    color: "from-[#FF4D00] to-[#FF9A1F]",
  },
  {
    slug: "b2b-portal-vyrobce",
    client: "Výrobce průmyslových komponent",
    industry: "Výroba",
    title: "B2B e-commerce pro distributory ve 14 zemích",
    summary: "Objednávkový portál napojený na SAP a PIM nahradil e-maily a faxy. Distributoři objednávají 24/7 s individuálními ceníky.",
    metrics: [
      { value: "62 %", label: "objednávek online do 1 roku" },
      { value: "3×", label: "rychlejší zpracování" },
    ],
    services: ["E-commerce", "Systémová integrace & ERP", "Produktová data (PIM)"],
    color: "from-[#1F1F22] to-[#3A3A40]",
  },
  {
    slug: "retail-personalizace",
    client: "Retailový řetězec",
    industry: "Retail",
    title: "Personalizace napříč e-shopem a prodejnami",
    summary: "Jednotná zákaznická data a doporučovací engine propojily věrnostní program s online i offline nákupy.",
    metrics: [
      { value: "+21 %", label: "průměrná hodnota košíku" },
      { value: "+34 %", label: "opakované nákupy" },
    ],
    services: ["CRM & marketing automation", "AI & data", "E-commerce"],
    color: "from-[#FF9A1F] to-[#FFC56B]",
  },
  {
    slug: "pojistovna-onboarding",
    client: "Pojišťovna",
    industry: "Finance",
    title: "Online sjednání pojištění za 6 minut",
    summary: "Přepracovaný onboarding s bankovní identitou a automatickým underwritingem nahradil papírové formuláře.",
    metrics: [
      { value: "6 min", label: "průměrná doba sjednání" },
      { value: "+48 %", label: "online prodejů" },
    ],
    services: ["Cloudové aplikace na míru", "UX výzkum & design", "Kybernetická bezpečnost"],
    color: "from-[#2B2118] to-[#FF4D00]",
  },
];

export const process = [
  { step: "01", title: "Objevujeme", text: "Workshopy, výzkum a analýza. Pochopíme váš byznys, uživatele i technické prostředí." },
  { step: "02", title: "Navrhujeme", text: "Architektura, UX a prototyp. Ověříme řešení dřív, než do něj investujete naplno." },
  { step: "03", title: "Dodáváme", text: "Agilní vývoj ve dvoutýdenních sprintech. Výsledky vidíte průběžně, ne až na konci." },
  { step: "04", title: "Rozvíjíme", text: "Provoz, měření a optimalizace. Digitální produkt není hotový spuštěním — teprve začíná." },
];

export const values = [
  { title: "Výsledky před výstupy", text: "Neměříme se počtem obrazovek nebo hodin, ale dopadem na vaše čísla." },
  { title: "Seniorní týmy", text: "Na projektu pracují lidé, kteří to už dělali. Žádné učení na váš účet." },
  { title: "Nezávislé doporučení", text: "Nejsme vázáni na jednoho dodavatele. Doporučíme to, co je nejlepší pro vás." },
  { title: "Transparentnost", text: "Otevřený backlog, jasné náklady a pravidelné demo. Bez překvapení." },
];

export const testimonials = [
  {
    quote: "digifire nám nedodal jen portál, ale změnil způsob, jakým komunikujeme se zákazníky. Tým fungoval jako součást naší firmy.",
    name: "Ředitel zákaznických služeb",
    company: "Dodavatel energií",
  },
  {
    quote: "Konečně partner, který rozumí jak technologiím, tak byznysu. B2B portál se zaplatil za necelý rok.",
    name: "Obchodní ředitel",
    company: "Výrobce průmyslových komponent",
  },
];

export const techLogos = [
  "Salesforce", "Microsoft", "SAP", "Shopify", "commercetools", "Akeneo",
  "Storyblok", "Databricks", "AWS", "Google Cloud", "HubSpot", "Vercel",
];
