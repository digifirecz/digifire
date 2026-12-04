// Obsah webu liftdigi. Texty upravujte zde.
// Hodnoty označené TODO doplňte skutečnými údaji.

export type IconName =
  | "Megaphone" | "Globe" | "Smartphone" | "PenTool" | "Target" | "Shirt" | "BarChart"
  | "Compass" | "Rocket" | "Flame" | "Handshake"
  | "MousePointerClick" | "Zap" | "ShieldCheck" | "LayoutGrid" | "TrendingUp"
  | "Workflow" | "LifeBuoy" | "RefreshCw";

export interface Service {
  slug: string;
  icon: IconName;
  title: string;
  short: string;
  intro: string;
  image?: string; // cesta v /public, např. "/img/web.jpg"
  deliverables: { title: string; text: string }[];
  outcomes: string[];
  stack: string[];
}

export const company = {
  name: "liftdigi",
  legal: "Filip Machala, IČO 19927827, Valtická 4143/3, 628 00 Brno",
  tagline: "Posouváme digitální projekty výš",
  email: "info@liftdigi.cz",
  phone: "+420 731 363 763",
  city: "Brno",
  address: "Brno", // TODO: doplňte ulici, např. "Ulice 123, 602 00 Brno"
  area: "Online po celé ČR",
  // Prázdný odkaz = ikona se na webu nezobrazí (dokud profil nevznikne).
  social: {
    facebook: "https://www.facebook.com/liftdigicz",
    instagram: "https://www.instagram.com/liftdigicz/",
    linkedin: "https://www.linkedin.com/company/liftdigi/",
    youtube: "https://www.youtube.com/@liftdigi",
  },
};

/** Fotky v /public/img — když soubor chybí, zobrazí se decentní zástupný blok. */
export const images = {
  hero: "/img/tym.jpg",
  merch: "/img/merch.jpg",
  social: "/img/socialni-site.jpg",
  web: "/img/web.jpg",
};

export const services: Service[] = [
  {
    slug: "weby-a-e-shopy",
    image: "/img/sluzby/weby-a-e-shopy.jpg",
    icon: "Globe",
    title: "Weby a e-shopy",
    short: "Weby, e-shopy i B2B portály na míru, které přivádějí zákazníky.",
    intro: "Navrhneme, postavíme a spustíme web nebo e-shop, který se rychle načítá a snadno ho upravíte i sami.",
    deliverables: [
      { title: "UX a návrh na míru", text: "Zjistíme, co vaši zákazníci potřebují, a navrhneme intuitivní web bez šablony z katalogu." },
      { title: "Vývoj a spuštění", text: "Rychlý a bezpečný web, který funguje na mobilu a dobře se umisťuje v Googlu." },
      { title: "E-shopy a B2B", text: "E-shopy pro zákazníky i objednávkové portály pro firemní odběratele s vlastními ceníky." },
      { title: "Rychlost a přístupnost", text: "Ladíme rychlost a přístupnost, aby nikdo nečekal a web zvládl používat každý." },
    ],
    outcomes: ["Web, který přivádí poptávky", "Snadná správa obsahu", "Rychlost a dobré pozice v Googlu"],
    stack: ["PHP", "JavaScript", "React", "Vue", "Next.js", "WordPress", "WooCommerce", "Shoptet", "Shopify", "Figma"],
  },
  {
    slug: "aplikace",
    image: "/img/sluzby/aplikace.jpg",
    icon: "Smartphone",
    title: "Aplikace a systémy na míru",
    short: "Webové a mobilní aplikace, MVP pro startupy i interní systémy pro firmy.",
    intro: "Nápad převedeme do aplikace nebo systému, který vám ušetří práci. Začneme malou verzí, kterou rychle ověříte u skutečných uživatelů.",
    deliverables: [
      { title: "MVP pro startupy", text: "První funkční verze produktu, se kterou ověříte nápad u zákazníků i investorů." },
      { title: "Rezervace a objednávky", text: "Rezervační, objednávkové a klientské systémy přesně podle vašeho procesu." },
      { title: "Interní nástroje", text: "Administrace, evidence a portály, které nahradí tabulky a ruční práci." },
      { title: "Mobilní aplikace", text: "Aplikace pro iOS a Android, od prototypu po zveřejnění v obchodech." },
    ],
    outcomes: ["Rychlé ověření nápadu", "Méně ruční práce", "Systém, který roste s vámi"],
    stack: ["React", "Vue", "Next.js", "PHP", "JavaScript", "Webové aplikace", "iOS", "Android", "Figma"],
  },
  {
    slug: "modernizace-a-redesign",
    icon: "RefreshCw",
    title: "Modernizace a redesign",
    image: "/img/sluzby/modernizace-a-redesign.jpg",
    short: "Starý web nebo aplikaci převedeme na moderní technologie i vzhled.",
    intro: "Zastaralý web, pomalá aplikace nebo systém, do kterého se bojíte sáhnout? Převedeme ho na moderní technologie, osvěžíme design a zachováme to, co funguje, včetně pozic v Googlu.",
    deliverables: [
      { title: "Audit a plán", text: "Projdeme kód, rychlost, bezpečnost i SEO a navrhneme, co přepsat a co zachovat." },
      { title: "Přepis na moderní technologie", text: "Starý kód převedeme na současné technologie, aby byl rychlý, bezpečný a dal se snadno rozvíjet." },
      { title: "Redesign", text: "Nový moderní vzhled a pohodlné ovládání na mobilu i počítači, v duchu vaší značky." },
      { title: "Bezpečný přechod", text: "Přesuneme obsah i data, nastavíme přesměrování a ohlídáme, abyste nepřišli o návštěvníky ani pozice v Googlu." },
    ],
    outcomes: ["Rychlejší a bezpečnější web", "Moderní vzhled, který prodává", "Snadnější správa a další rozvoj"],
    stack: ["Next.js", "React", "Vue", "PHP", "WordPress", "Figma", "Vercel"],
  },
  {
    slug: "integrace-a-ai",
    image: "/img/sluzby/integrace-a-ai.jpg",
    icon: "Workflow",
    title: "API integrace a AI automatizace",
    short: "Propojíme vaše systémy přes API a rutinní práci předáme automatizaci a AI.",
    intro: "Data se nemusí přepisovat ručně. Propojíme e-shop, účetnictví, sklad i CRM a nasadíme AI asistenty tam, kde vám ušetří nejvíc času.",
    deliverables: [
      { title: "API integrace", text: "Propojíme e-shop, účetnictví, sklad, platby, dopravce i CRM. Data tečou sama." },
      { title: "Automatizace procesů", text: "Faktury, objednávky, notifikace a reporty běží bez ručního klikání." },
      { title: "AI chatboti a asistenti", text: "Chatbot na web nebo interní asistent, který odpovídá z vašich podkladů." },
      { title: "AI v každodenní práci", text: "Pomůžeme vybrat a nastavit AI nástroje, které se vám skutečně vyplatí." },
    ],
    outcomes: ["Úspora hodin ruční práce", "Méně chyb při přepisování", "Rychlejší odpovědi zákazníkům"],
    stack: ["REST API", "Make", "Zapier", "OpenAI", "Claude", "Webhooky", "PHP", "JavaScript"],
  },
  {
    slug: "socialni-site",
    image: "/img/sluzby/socialni-site.jpg",
    icon: "Megaphone",
    title: "Sociální sítě",
    short: "Obsah a správa Instagramu, Facebooku, TikToku i LinkedInu.",
    intro: "Plán, tvorba i správa obsahu. Vy schvalujete, my se staráme o zbytek.",
    deliverables: [
      { title: "Strategie a plán obsahu", text: "Komu, o čem a jak často. Měsíční plán, který dává smysl a dá se dodržet." },
      { title: "Tvorba příspěvků", text: "Grafika, fotky, krátká videa a reels. Texty, které zní jako vy." },
      { title: "Správa a komunita", text: "Publikování, odpovědi na zprávy a komentáře, přehled o tom, co se o vás říká." },
      { title: "Měsíční report", text: "Jednoduše: co fungovalo, co ne a co zkusíme příště." },
    ],
    outcomes: ["Pravidelný obsah bez starostí", "Víc sledujících, kteří kupují", "Profil, za který se nestydíte"],
    stack: ["Instagram", "Facebook", "TikTok", "LinkedIn", "Canva", "CapCut"],
  },
  {
    slug: "online-marketing",
    image: "/img/sluzby/online-marketing.jpg",
    icon: "Target",
    title: "Online marketing",
    short: "Reklama, SEO a e-mail marketing, které přivádějí zákazníky.",
    intro: "Zákazníky přivedeme tam, kde vás hledají: v Googlu, na sítích i v jejich e-mailu. Vše měříme, aby každá koruna pracovala.",
    deliverables: [
      { title: "Reklama na sítích a v Googlu", text: "Meta, Google Ads, Sklik, TikTok, YouTube i LinkedIn s přesným cílením." },
      { title: "SEO", text: "Lepší pozice ve vyhledávání: technika webu, obsah a klíčová slova." },
      { title: "E-mail marketing", text: "Newslettery a automatické e-maily, které vrací zákazníky zpět." },
      { title: "Měření a ladění", text: "Kampaně průběžně ladíme a jasně ukážeme, co vám přinesly." },
    ],
    outcomes: ["Víc poptávek a objednávek", "Rozpočet pod kontrolou", "Jasný přehled o návratnosti"],
    stack: ["Meta Ads", "Google Ads", "Sklik", "TikTok Ads", "YouTube", "LinkedIn Ads", "Search Console", "Mailchimp", "Ecomail"],
  },
  {
    slug: "design-a-branding",
    image: "/img/sluzby/design-a-branding.jpg",
    icon: "PenTool",
    title: "Design a branding",
    short: "Logo, vizuální identita a podklady, které drží pohromadě.",
    intro: "Logo s příběhem a vizuální styl, který funguje všude: na webu, sítích, v prezentaci i na vizitce.",
    deliverables: [
      { title: "Logo a příběh značky", text: "Nejen obrázek. Logo, které něco znamená a dá se nakreslit i tužkou." },
      { title: "Vizuální styl", text: "Barvy, písma, fotky a ikonky, které spolu drží." },
      { title: "Tiskoviny a merch", text: "Vizitky, letáky, prezentace, ale i trička, hrnky nebo samolepky. Navrhneme i zajistíme výrobu." },
      { title: "Grafický manuál", text: "Jednoduchý návod, jak se značkou zacházet, aby vypadala všude stejně." },
    ],
    outcomes: ["Značka, která je poznat", "Jednotný vzhled všude", "Podklady připravené k použití"],
    stack: ["Figma", "Canva", "Illustrator", "Photoshop", "InDesign"],
  },
  {
    slug: "reporty-a-data",
    image: "/img/sluzby/reporty-a-data.jpg",
    icon: "BarChart",
    title: "Reporty a data",
    short: "Dashboardy a reporty, které ukážou, co funguje.",
    intro: "Data z e-shopu, webu, reklam i tabulek spojíme do jednoho přehledu, který se aktualizuje sám.",
    deliverables: [
      { title: "Propojení zdrojů", text: "E-shop, web, reklamy, sítě, CRM i tabulky na jednom místě." },
      { title: "Dashboardy na míru", text: "Grafy a čísla, která opravdu potřebujete. Nic navíc." },
      { title: "Pravidelné reporty", text: "Týdenní nebo měsíční přehled rovnou do e-mailu, srozumitelně okomentovaný." },
      { title: "Doporučení", text: "Nejen čísla, ale i co z nich plyne a co udělat dál." },
    ],
    outcomes: ["Rozhodování podle dat, ne podle pocitu", "Žádné ruční skládání tabulek", "Přehled kdykoli z mobilu"],
    stack: ["Looker Studio", "Power BI", "Google Analytics 4", "Google Sheets", "Excel", "Reporty na míru"],
  },
  {
    slug: "sprava-a-podpora",
    image: "/img/sluzby/sprava-a-podpora.jpg",
    icon: "LifeBuoy",
    title: "Správa a podpora",
    short: "Hosting, aktualizace, bezpečnost a rozvoj. Postaráme se, aby vše běželo.",
    intro: "Po spuštění nekončíme. Za měsíční paušál hlídáme, aktualizujeme a vylepšujeme, a když potřebujete poradit, jsme na telefonu.",
    deliverables: [
      { title: "Hosting a provoz", text: "Rychlý a spolehlivý hosting, domény a e-maily na jednom místě." },
      { title: "Aktualizace a zálohy", text: "Pravidelné aktualizace a zálohy, aby web ani data nebyly v ohrožení." },
      { title: "Bezpečnost a dohled", text: "Monitoring dostupnosti, ochrana proti útokům a rychlá reakce na problém." },
      { title: "Úpravy a konzultace", text: "Drobné změny, rozvoj a rady, kdykoli je potřebujete." },
    ],
    outcomes: ["Klid a žádné výpadky", "Web vždy aktuální", "Jeden kontakt na všechno technické"],
    stack: ["Hosting", "SSL", "Zálohy", "Monitoring", "Cloudflare", "Vercel"],
  },
];


/** Dvě cesty: kdo k nám přichází a co dostane. */
export const paths = [
  {
    tag: "Začínáte",
    title: "Rozjíždíte nový projekt",
    text: "Máte nápad nebo firmu a chcete začít online. Zařídíme všechno od značky po první zákazníky.",
    cta: "Chci rozjet projekt",
  },
  {
    tag: "Už běžíte",
    title: "Posilujete to, co funguje",
    text: "Projekt běží, ale některá oblast vázne. Převezmeme jen to, co potřebujete posílit.",
    cta: "Potřebuji posílit",
  },
];

/** Příběh značky ve 4 krocích. */
export const story = [
  { step: "01", title: "Zápalka", text: "Máte nápad, firmu nebo produkt. Potenciál tam je, jen to ještě nehoří." },
  { step: "02", title: "Škrt", text: "Ozvete se. Probereme cíle, navrhneme plán a jdeme na to." },
  { step: "03", title: "Plamen", text: "Web běží, sítě žijí a reklamy přivádějí zákazníky." },
  { step: "04", title: "Oheň", text: "Nenecháme to vyhasnout. Staráme se, zlepšujeme a rozvíjíme dál." },
];

/** Pruh s čísly pod úvodem. Jen pravdivé údaje; až budou projekty, přidejte např. { value: "12", unit: "", label: "dokončených projektů" }. */
export const stats = [
  { value: "4", unit: "+", label: "roky praxe v IT" },
  { value: "9", unit: "", label: "oblastí digitálu" },
  { value: "24", unit: " h", label: "na odpověď" },
  { value: "0", unit: " Kč", label: "za úvodní konzultaci" },
];

export const process = [
  { step: "01", image: "/img/kroky/krok-1.jpg", title: "Úvodní hovor", text: "Probereme cíle a představy. Zdarma a nezávazně." },
  { step: "02", image: "/img/kroky/krok-2.jpg", title: "Návrh", text: "Do týdne dostanete plán šitý na vaše potřeby, termín a pevnou cenu." },
  { step: "03", image: "/img/kroky/krok-3.jpg", title: "Realizace", text: "Průběžně ukazujeme výsledky. Poslední slovo máte vy." },
  { step: "04", image: "/img/kroky/krok-4.jpg", title: "Spuštění", text: "Spustíme a dál měříme a ladíme, aby to rostlo." },
];

export const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "Zap", title: "Snadné a rychlé", text: "Intuitivní ovládání a rychlé načítání. Bez návodu, bez čekání." },
  { icon: "ShieldCheck", title: "Bezpečné a spolehlivé", text: "Zabezpečení a ochrana dat od prvního řádku kódu. Otestované na mobilu, tabletu i počítači." },
  { icon: "BarChart", title: "Měřitelné výsledky", text: "Vše měříme a reportujeme. Každá koruna jde tam, kde přináší nejvíc." },
  { icon: "Handshake", title: "Zákazník na prvním místě", text: "Nasloucháme a co slíbíme, splníme. Vše řešíte s jedním člověkem." },
]

/** Nástroje a platformy, se kterými pracujeme — po skupinách. */
export const tools: { group: string; items: string[] }[] = [
  { group: "Sociální sítě", items: ["Facebook", "Instagram", "TikTok", "LinkedIn", "YouTube"] },
  { group: "Reklama", items: ["Meta Ads", "Google Ads", "Sklik", "TikTok Ads", "LinkedIn Ads"] },
  { group: "Data a reporty", items: ["Google Analytics 4", "Google Tag Manager", "Search Console", "Looker Studio", "Power BI", "Reporty na míru"] },
  { group: "Weby a e-shopy", items: ["WordPress", "WooCommerce", "Shoptet", "Shopify"] },
  { group: "Automatizace a AI", items: ["Make", "Zapier", "OpenAI", "Claude"] },
  { group: "Design", items: ["Figma", "Canva", "Adobe"] },
];

/**
 * Loga klientů — zobrazí se pod úvodem, jakmile pole nebude prázdné.
 * Logo uložte do /public/img/klienti/ (SVG nebo PNG, ideálně jednobarevné).
 * Příklad: { name: "Kavárna U Mostu", logo: "/img/klienti/u-mostu.svg" }
 */
export const clients: { name: string; logo?: string }[] = [];

/**
 * Reference — zobrazí se na úvodní stránce i na /reference, jakmile pole nebude prázdné.
 * kind: "ukázka" = demo projekt (na webu se označí „Ukázkový projekt“), "klient" = skutečná zakázka.
 * Příklad:
 * { kind: "ukázka", client: "Kavárna U Mostu", category: "Web a sociální sítě",
 *   title: "Web, který plní stoly", text: "Návrh webu s rezervacemi a vizuálem pro Instagram.",
 *   image: "/img/reference/kavarna.jpg", url: "https://demo.liftdigi.cz/kavarna",
 *   did: ["Návrh webu", "Rezervační systém", "Šablony pro Instagram"], result: "Rezervace online 24/7" }
 */
export type Reference = {
  kind: "ukázka" | "klient";
  client: string;
  category: string;
  title: string;
  text: string;
  image?: string;
  url?: string;
  did: string[];
  result?: string;
  /** Stránka projektu v portfoliu (src/case-studies.ts) – karta pak vede na ni */
  slug?: string;
  /** Použité služby (české slugy z `services`) – filtr v portfoliu */
  services?: string[];
};
export const references: Reference[] = [
  {
    kind: "ukázka", client: "Průtok", category: "Web a značka pro řemeslníka", slug: "prutok",
    services: ["weby-a-e-shopy", "design-a-branding", "socialni-site"],
    title: "Řemeslník, kterému se dá věřit na první pohled",
    text: "Firma na čištění odpadů v Brně. Chtěli jsme, aby jí lidé v nouzi na první pohled věřili a hned zavolali.",
    image: "/img/portfolio/prutok/web-d1.jpg",
    did: ["Logo a brand manuál", "Web pro mobil", "9 příspěvků na sítě", "Polep auta a samolepky"],
  },
];

/**
 * Recenze klientů — jen skutečné, se souhlasem klienta. Zobrazí se, jakmile pole nebude prázdné.
 * Příklad: { quote: "…", name: "Jana Nováková", role: "majitelka", company: "Kavárna U Mostu", photo: "/img/recenze/jana.jpg" }
 */
export const testimonials: { quote: string; name: string; role: string; company: string; photo?: string }[] = [];

export const faq = [
  { q: "Kolik to stojí?", a: "Podle rozsahu. Po úvodním hovoru dostanete pevnou cenu, která platí, dokud se nezmění zadání." },
  { q: "Musím objednat všechno?", a: "Ne. Začněte jednou službou a další přidejte, až budete chtít." },
  { q: "Jak dlouho to trvá?", a: "Záleží na rozsahu, proto konkrétní termín dostanete v nabídce šité na míru. Jisté je, že domluva i práce jsou svižné: žádné dlouhé čekání ani zbytečné protahování." },
  { q: "Musíme se potkat osobně?", a: "Ne. Sídlíme v Brně a s klienty po celé ČR pracujeme online. Osobně přijedeme, když to dává smysl." },
  { q: "Co když budu chtít změny?", a: "Výsledky ukazujeme průběžně, takže změny řešíme hned, ne až na konci." },
];
