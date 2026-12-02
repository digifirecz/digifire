import { ogImage, size, contentType } from "@/lib/og-image";

export const alt = "digifire — Zapalujeme digitální projekty";
export { size, contentType };

export default function Image() {
  return ogImage("cs");
}
