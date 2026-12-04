// Případové studie (stránka projektu v portfoliu: /portfolio/<slug>, /en/portfolio/<slug>).
// Obrázky v /public/img/portfolio/<slug>/. Jen poctivé údaje – u ukázkových projektů žádná vymyšlená čísla o výsledcích.
import type { Locale } from "./i18n";

export interface CaseStudy {
  slug: string;
  kind: "ukázka" | "klient";
  name: string;
  /** Odkaz na živý web nebo demo */
  demoUrl: string;
  /** Použité služby (české slugy z content.ts) */
  services: string[];
  colors: { name: string; hex: string; dark?: boolean }[];
  fonts: string[];
  images: {
    hero: string;          // web na počítači
    phones: string[];      // web na mobilu (2–3)
    /** Celostránkové snímky pro přepínač zařízení (posouvají se v rámečku) */
    devices?: { desktop: string; tablet: string; mobile: string };
    logo: string;          // logo na tmavém podkladu
    logoLight?: string;    // logo na světlém podkladu
    profile?: string;      // profilovka na sítě
    social: string[];      // příspěvky na sítě (4:5)
    cover?: string;        // titulní fotka FB
    print: { src: string; alt: string }[]; // samolepky, polep auta…
    /** Fotky značky v reálu (mockupy: polep na autě…) */
    photos?: { src: string; alt: string; w: number; h: number }[];
  };
  /** Napodobený profil na sítích (i když účet ještě neexistuje) */
  socialProfile?: { handle: string; bio: string[]; category: string; highlights?: { label: string; image: string }[] };
  /** Animované stories (HTML stránky 540×960 ze šablony webu) – přehrávají se jako video */
  stories?: string[];
  text: Record<Locale, {
    eyebrow: string;
    title: string;
    lead: string;
    tags: string[];
    facts: { label: string; value: string }[];
    brief: { title: string; text: string };
    solution: { title: string; points: string[] };
    mobile: { title: string; text: string };
    brand: { title: string; text: string };
    social: { title: string; text: string };
    print: { title: string; text: string };
    values: { title: string; items: { title: string; text: string }[] };
    note: string;
    ctaTitle: string;
    ctaDemo: string;
    ctaContact: string;
  }>;
}

const img = (f: string) => `/img/portfolio/prutok/${f}`;

export const caseStudies: CaseStudy[] = [
  {
    slug: "prutok",
    kind: "ukázka",
    name: "Průtok",
    demoUrl: "/ukazky/prutok",
    services: ["weby-a-e-shopy", "design-a-branding", "socialni-site"],
    colors: [
      { name: "Tmavá", hex: "#0B1F1E", dark: true },
      { name: "Tyrkysová", hex: "#0F766E", dark: true },
      { name: "Žlutá", hex: "#FBBF24" },
      { name: "Světlá", hex: "#F8FAFC" },
    ],
    fonts: ["Outfit", "Inter"],
    socialProfile: {
      handle: "prutok.odpady", bio: ["🚰 Čištění odpadů a kanalizací", "⏰ Nonstop 24/7 · Brno a okolí", "📞 Cena předem do telefonu"], category: "Instalatér",
      highlights: [
        { label: "Služby", image: img("hl-sluzby.png") },
        { label: "Před/po", image: img("hl-predpo.png") },
        { label: "Kontakt", image: img("hl-kontakt.png") },
      ],
    },
    stories: [5, 1, 2, 3, 4].map((i) => `/ukazky/prutok/export/social/story-${i}/index.html`),
    images: {
      hero: img("web-d1.jpg"),
      phones: [img("web-m1.jpg"), img("web-m2.jpg"), img("web-m3.jpg")],
      devices: { desktop: img("full-desktop.jpg"), tablet: img("full-tablet.jpg"), mobile: img("full-mobil.jpg") },
      logo: img("logo.png"),
      logoLight: img("logo-svetla.png"),
      profile: img("profil.png"),
      // Grafika i fotky z práce střídavě, aby profil působil živě a důvěryhodně
      social: ["feed-1", "foto-post-1", "feed-2", "feed-3", "feed-5", "foto-post-2", "feed-4", "foto-post-3", "feed-6", "feed-7", "feed-8", "feed-9"].map((f) => img(`${f}.jpg`)),
      cover: img("fb-cover.jpg"),
      print: [
        { src: img("auto-bok.png"), alt: "Polep na bok auta" },
        { src: img("sklo.png"), alt: "Samolepka na zadní sklo" },
        { src: img("kulata.png"), alt: "Kulatá samolepka" },
      ],
      photos: [
        { src: img("foto-dodavka.jpg"), alt: "Polep na boku dodávky", w: 1600, h: 900 },
        { src: img("foto-dodavka-2.jpg"), alt: "Polep z druhé strany", w: 1400, h: 788 },
        { src: img("foto-dodavka-zad.jpg"), alt: "Polep na zadních dveřích", w: 1400, h: 1050 },
      ],
    },
    text: {
      cs: {
        eyebrow: "Ukázkový projekt · Web a značka",
        title: "Průtok: řemeslník, kterému se dá věřit na první pohled",
        lead: "Firma na čištění odpadů a kanalizací v Brně, která začíná od nuly. Cílem bylo, aby člověk s ucpaným odpadem během pár vteřin poznal, že je na správném místě, firmě věřil a hned zavolal.",
        tags: ["Web", "Logo a značka", "Brand manuál", "Sociální sítě", "Polep auta"],
        facts: [
          { label: "Obor", value: "Čištění odpadů a kanalizací" },
          { label: "Pro koho", value: "Domácnosti a firmy v Brně" },
          { label: "Cíl webu", value: "Telefonát" },
          { label: "Typ", value: "Fiktivní firma, ukázka" },
        ],
        brief: {
          title: "Zadání",
          text: "Malý řemeslník často nemá web vůbec, nebo jen starou stránku, na které zákazník nenajde to hlavní: kdy přijede, kolik to stojí a jestli se mu dá věřit. A zákazník s ucpaným odpadem nemá čas číst.",
        },
        solution: {
          title: "Co jsme udělali",
          points: [
            "Logo a vizuální styl, který působí profesionálně a dá se použít všude: web, auto, vizitka, sítě.",
            "Web s jedním jasným cílem: zavolat. Telefon je vidět všude, na mobilu je tlačítko stále po ruce.",
            "Místo vymyšlených hvězdiček konkrétní garance: cena předem, úklid po práci, faktura a záruka.",
            "Užitečné rady „co dělat, než přijedeme“ na samostatné stránce. Budují důvěru a pomáhají ve vyhledávání.",
            "12 příspěvků (grafika i fotky z práce), stories, profilovka a titulní fotka, připravené ke zveřejnění.",
            "Polep auta a samolepky ve stejném stylu, aby se firma dala poznat i na ulici.",
          ],
        },
        mobile: { title: "Na počítači, tabletu i mobilu", text: "Většina lidí hledá řemeslníka v telefonu, často v nouzi. Proto krátké texty, velká tlačítka a telefon vždy na jedno klepnutí. Vyzkoušejte si web na všech zařízeních." },
        brand: { title: "Logo a barvy", text: "Symbol nekonečného toku (odpad zase teče) v tyrkysové barvě, která působí čistě a důvěryhodně. Žlutá upoutá pozornost na tlačítkách a na autě." },
        social: { title: "Sociální sítě", text: "Ucelená sada příspěvků se stejným vizuálem: služby, garance a kontakt, proložené fotkami z práce. Ukazují skutečné lidi a řemeslo, takže profil působí živě a důvěryhodně hned od začátku." },
        print: { title: "Doplňky značky", text: "Polep auta, samolepka na sklo i kulatá samolepka na zařízení u zákazníka. Auto je nejlevnější reklama řemeslníka: telefon čitelný z dálky a stejné barvy jako na webu." },
        values: {
          title: "Jak jsme přemýšleli",
          items: [
            { title: "Snadné a rychlé", text: "Jedno hlavní tlačítko, krátké texty, rychlé načítání i na slabém signálu." },
            { title: "Poctivé", text: "Žádné falešné recenze ani čísla. Důvěru budují konkrétní sliby, které firma umí dodržet." },
            { title: "Zákazník na prvním místě", text: "Web odpovídá na otázky návštěvníka: kdy přijedete, kolik to stojí, co mám dělat teď." },
            { title: "Měřitelné", text: "U skutečného klienta měříme kliky na telefon a poptávky, abychom věděli, co funguje." },
          ],
        },
        note: "Průtok je fiktivní firma. Projekt ukazuje, jak bychom postupovali u skutečného klienta.",
        ctaTitle: "Chcete podobný web a značku?",
        ctaDemo: "Prohlédnout demo webu",
        ctaContact: "Chci podobný projekt",
      },
      en: {
        eyebrow: "Showcase project · Website & brand",
        title: "Průtok: a tradesman you can trust at first glance",
        lead: "A drain and sewer cleaning business in Brno, starting from scratch. The goal: someone with a blocked drain should know within seconds they are in the right place, trust the business and call right away.",
        tags: ["Website", "Logo & brand", "Brand guidelines", "Social media", "Vehicle wrap"],
        facts: [
          { label: "Industry", value: "Drain and sewer cleaning" },
          { label: "Audience", value: "Households and businesses in Brno" },
          { label: "Website goal", value: "A phone call" },
          { label: "Type", value: "Fictional company, showcase" },
        ],
        brief: {
          title: "The brief",
          text: "Small tradespeople often have no website at all, or an old one where customers can't find the essentials: when will you come, how much will it cost, and can I trust you. And someone with a blocked drain has no time to read.",
        },
        solution: {
          title: "What we did",
          points: [
            "A logo and visual style that looks professional and works everywhere: website, van, business card, social media.",
            "A website with one clear goal: a call. The phone number is visible everywhere, with a sticky call button on mobile.",
            "Instead of made-up stars, concrete guarantees: price upfront, cleaning up afterwards, invoice and warranty.",
            "Helpful “what to do before we arrive” tips on a separate page. They build trust and help with search.",
            "12 social media posts (graphics and job photos), stories, a profile picture and a cover photo, ready to publish.",
            "A vehicle wrap and stickers in the same style, so the business is recognisable on the street too.",
          ],
        },
        mobile: { title: "On desktop, tablet and mobile", text: "Most people look for a tradesman on their phone, often in an emergency. Hence short copy, big buttons and the phone number always one tap away. Try the website on every device." },
        brand: { title: "Logo & colours", text: "An infinite-flow symbol (the drain flows again) in a teal that feels clean and trustworthy. Yellow draws attention to buttons and the van." },
        social: { title: "Social media", text: "A consistent set of posts with the same look: services, guarantees and contact, mixed with photos from the job. Real people and real craft make the profile feel alive and trustworthy from day one." },
        print: { title: "Brand extras", text: "A vehicle wrap, a rear-window sticker and a round sticker for the customer's appliances. A van is a tradesman's cheapest advert: a phone number readable from afar, in the same colours as the website." },
        values: {
          title: "How we thought about it",
          items: [
            { title: "Simple and fast", text: "One main button, short copy, fast loading even on a weak signal." },
            { title: "Honest", text: "No fake reviews or numbers. Trust comes from concrete promises the business can keep." },
            { title: "Customer first", text: "The website answers the visitor's questions: when will you come, what will it cost, what should I do now." },
            { title: "Measurable", text: "For a real client we track phone taps and enquiries, so we know what works." },
          ],
        },
        note: "Průtok is a fictional company. The project shows how we would approach a real client.",
        ctaTitle: "Want a similar website and brand?",
        ctaDemo: "View the demo website",
        ctaContact: "I want a similar project",
      },
    },
  },
];

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
