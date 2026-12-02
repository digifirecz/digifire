import { ogImage } from "@/lib/og-image";

// Anglický náhledový obrázek pro sdílení (/en/og-image.png). Vygeneruje se při sestavení.
export const dynamic = "force-static";

export function GET() {
  return ogImage("en");
}
