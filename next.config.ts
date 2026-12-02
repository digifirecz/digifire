import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Klíče Supabase: na Vercelu jsou uložené pod názvy VITE_*, Next je potřebuje jako NEXT_PUBLIC_*.
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.VITE_SUPABASE_URL ?? "",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.VITE_SUPABASE_ANON_KEY ?? "",
  },
  async redirects() {
    return [
      { source: "/o-nas", destination: "/", permanent: true },
      { source: "/reference", destination: "/portfolio", permanent: true },
    ];
  },
  poweredByHeader: false,
  // Web má dvě kořenové šablony (cs a en) → společná stránka 404 pro neexistující adresy.
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"], minimumCacheTTL: 2678400 },
};

export default nextConfig;
