import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Caveat } from "next/font/google";
import "../index.css";
import { SITE, pages } from "../seo";
import { company, services } from "../content";

// Fonty se hostují přímo z digifire.cz (rychlejší, bez dotazů na Google, bez posunu rozvržení).
const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"], variable: "--font-grotesk", display: "swap" });
const caveat = Caveat({ subsets: ["latin", "latin-ext"], weight: "500", variable: "--font-caveat", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: pages["/"].title, template: "%s | digifire" },
  description: pages["/"].description,
  applicationName: "digifire",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "digifire", locale: "cs_CZ", url: "/", title: pages["/"].title, description: pages["/"].description },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0B0B0C" };

// Strukturovaná data pro Google: kdo jsme, kde působíme, co nabízíme.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      name: "digifire",
      url: `${SITE}/`,
      logo: `${SITE}/logo.svg`,
      image: `${SITE}/opengraph-image`,
      slogan: company.tagline,
      description: pages["/"].description,
      address: { "@type": "PostalAddress", addressLocality: "Brno", addressCountry: "CZ" },
      areaServed: { "@type": "Country", name: "Česká republika" },
      knowsLanguage: ["cs", "en"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Služby digifire",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.short, url: `${SITE}/sluzby/${s.slug}` },
        })),
      },
    },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "digifire", inLanguage: "cs-CZ", publisher: { "@id": `${SITE}/#organization` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="cs" className={`${inter.variable} ${grotesk.variable} ${caveat.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
