import { SiteProvider } from "../../lib/site";
import { getSiteData } from "../../lib/site-data";

/** Veřejný web: obsah z adminu se načte na serveru a obnovuje se každou minutu. */
export default async function SiteRootLayout({ children }: { children: React.ReactNode }) {
  const data = await getSiteData();
  return <SiteProvider data={data}>{children}</SiteProvider>;
}
