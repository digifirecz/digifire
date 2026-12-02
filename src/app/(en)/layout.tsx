import { RootDocument, rootMetadata } from "@/components/RootDocument";
import { SiteProvider } from "@/lib/site";
import { getSiteData } from "@/lib/site-data";

export { viewport } from "@/components/RootDocument";
export const metadata = rootMetadata("en");

/** English version of the site: <html lang="en">, content from content.en.ts. */
export default async function EnRootLayout({ children }: { children: React.ReactNode }) {
  const data = await getSiteData("en");
  return (
    <RootDocument locale="en">
      <SiteProvider data={data}>{children}</SiteProvider>
    </RootDocument>
  );
}
