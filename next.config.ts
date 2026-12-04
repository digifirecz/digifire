import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Klíče Supabase: na Vercelu jsou uložené pod názvy VITE_*, Next je potřebuje jako NEXT_PUBLIC_*.
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.VITE_SUPABASE_URL ?? "",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.VITE_SUPABASE_ANON_KEY ?? "",
  },
  async redirects() {
    return [
      // Technická adresa Vercelu nemá konkurovat hlavní doméně ve vyhledávání.
      { source: "/:path*", has: [{ type: "host", value: "digifire-three.vercel.app" }], destination: "https://www.liftdigi.cz/:path*", permanent: true },
      // Původní značka digifire → nová doména liftdigi (Google tak převede vše, co web získal).
      { source: "/:path*", has: [{ type: "host", value: "www.digifire.cz" }], destination: "https://www.liftdigi.cz/:path*", permanent: true },
      { source: "/:path*", has: [{ type: "host", value: "digifire.cz" }], destination: "https://www.liftdigi.cz/:path*", permanent: true },
      // liftdigi.com je pro zahraničí → úvod vede na anglickou verzi, ostatní adresy beze změny na hlavní doménu.
      ...["liftdigi.com", "www.liftdigi.com"].flatMap((host) => [
        { source: "/", has: [{ type: "host" as const, value: host }], destination: "https://www.liftdigi.cz/en", permanent: true },
        { source: "/:path+", has: [{ type: "host" as const, value: host }], destination: "https://www.liftdigi.cz/:path+", permanent: true },
      ]),
      { source: "/o-nas", destination: "/", permanent: true },
      { source: "/reference", destination: "/portfolio", permanent: true },
      // Interní adresy (/cs/…, /en/sluzby…) nemají být vidět → přesměrovat na veřejné (žádný duplicitní obsah).
      { source: "/cs", destination: "/", permanent: true },
      { source: "/cs/:path*", destination: "/:path*", permanent: true },
      { source: "/en/sluzby", destination: "/en/services", permanent: true },
      { source: "/en/sluzby/:slug", destination: "/en/services/:slug", permanent: true },
      { source: "/en/kontakt", destination: "/en/contact", permanent: true },
      { source: "/en/ochrana-osobnich-udaju", destination: "/en/privacy", permanent: true },
    ];
  },
  // Veřejné adresy → interní stránky src/app/[lang]/… (čeština bez předpony, angličtina pod /en s anglickými adresami).
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/cs" },
        { source: "/sluzby", destination: "/cs/sluzby" },
        { source: "/sluzby/:slug", destination: "/cs/sluzby/:slug" },
        { source: "/portfolio", destination: "/cs/portfolio" },
        { source: "/portfolio/:slug", destination: "/cs/portfolio/:slug" },
        { source: "/kontakt", destination: "/cs/kontakt" },
        { source: "/ochrana-osobnich-udaju", destination: "/cs/ochrana-osobnich-udaju" },
        { source: "/en/services", destination: "/en/sluzby" },
        { source: "/en/services/:slug", destination: "/en/sluzby/:slug" },
        { source: "/en/contact", destination: "/en/kontakt" },
        { source: "/en/privacy", destination: "/en/ochrana-osobnich-udaju" },
        // Ukázkové weby (statické, sestavené ze šablony) v public/ukazky/<web>/
        { source: "/ukazky/:site([a-z0-9-]+)", destination: "/ukazky/:site/index.html" },
        { source: "/ukazky/:site([a-z0-9-]+)/:page([a-z0-9-]+)", destination: "/ukazky/:site/:page/index.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  poweredByHeader: false,
  // Web má kořenové šablony pro web a pro administraci → společná stránka 404 pro neexistující adresy.
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2678400 },
};

export default nextConfig;
