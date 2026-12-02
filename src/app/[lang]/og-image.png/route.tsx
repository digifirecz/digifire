import { ogImage } from "@/lib/og-image";
import type { Locale } from "@/i18n";

// Anglický náhledový obrázek pro sdílení: /en/og-image.png (česká verze je /opengraph-image).
export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: "en" }];

export async function GET(_: Request, { params }: { params: Promise<{ lang: string }> }) {
  return ogImage((await params).lang as Locale);
}
