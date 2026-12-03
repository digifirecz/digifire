import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk, Caveat } from "next/font/google";
import "../index.css";
import { SITE, pages, languageAlternates } from "../seo";
import { contents, pathFor, servicePath, type Locale } from "../i18n";

// Fonty se hostují přímo z liftdigi.cz (rychlejší, bez dotazů na Google, bez posunu rozvržení).
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"], variable: "--font-grotesk", display: "swap" });
const caveat = Caveat({ subsets: ["latin", "latin-ext"], weight: "500", variable: "--font-caveat", display: "swap", preload: false });

/** Výchozí metadata celé jazykové verze (stránky si je doplní vlastními). */
export function rootMetadata(locale: Locale): Metadata {
  const home = pathFor(locale, "home");
  const p = pages[home];
  return {
    metadataBase: new URL(SITE),
    title: { default: p.title, template: "%s | liftdigi" },
    description: p.description,
    applicationName: "liftdigi",
    alternates: { canonical: home, languages: languageAlternates(home) },
    openGraph: { type: "website", siteName: "liftdigi", locale: locale === "en" ? "en_US" : "cs_CZ", url: home, title: p.title, description: p.description },
    twitter: { card: "summary_large_image" },
    icons: { icon: "/favicon.svg" },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = { themeColor: "#0B0B0C" };

// Strukturovaná data pro Google: kdo jsme, kde působíme, co nabízíme.
function jsonLd(locale: Locale) {
  const c = contents[locale];
  const home = pathFor(locale, "home");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE}/#organization`,
        name: "liftdigi",
        url: `${SITE}/`,
        logo: `${SITE}/logo.svg`,
        image: `${SITE}/opengraph-image`,
        slogan: c.company.tagline,
        description: pages[home].description,
        address: { "@type": "PostalAddress", addressLocality: "Brno", addressCountry: "CZ" },
        areaServed: { "@type": "Country", name: locale === "en" ? "Czech Republic" : "Česká republika" },
        knowsLanguage: ["cs", "en"],
        // Profily na sítích → Google je propojí s firmou
        sameAs: Object.values(c.company.social).filter(Boolean),
        email: c.company.email,
        // telefon záměrně ne: je jen pro lidi na webu, ne pro roboty
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: locale === "en" ? "liftdigi services" : "Služby liftdigi",
          itemListElement: c.services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.title, description: s.short, url: `${SITE}${servicePath(locale, s.slug)}` },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}${locale === "en" ? "/en" : ""}/#website`,
        url: `${SITE}${home === "/" ? "/" : home}`,
        name: "liftdigi",
        inLanguage: locale === "en" ? "en" : "cs-CZ",
        publisher: { "@id": `${SITE}/#organization` },
      },
    ],
  };
}

// Spustí se hned při načtení HTML (ještě před stažením JavaScriptu aplikace):
// prvky .reveal se ukážou, jakmile se dostanou do zorného pole.
// Na dotykových zařízeních se nepoužívá: telefon je první vteřiny zaneprázdněný načítáním a obsah by zůstal skrytý.
const revealScript = `(function(){var d=document.documentElement;
if(matchMedia('(pointer: coarse)').matches||innerWidth<768)return;
d.classList.add('js');
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.remove('js');return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -40px 0px'});
var t=0;function scan(){t=0;document.querySelectorAll('.reveal:not(.is-in):not([data-ro])').forEach(function(el){el.setAttribute('data-ro','');io.observe(el)})}
function later(){if(!t)t=requestAnimationFrame(scan)}
new MutationObserver(later).observe(d,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',scan);})();`;

/** Kostra HTML dokumentu, společná pro českou i anglickou verzi (liší se jen jazykem). */
export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} suppressHydrationWarning className={`${inter.variable} ${grotesk.variable} ${caveat.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(locale)) }} />
        {children}
      </body>
    </html>
  );
}
