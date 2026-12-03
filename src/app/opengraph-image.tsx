import { ogImage, size, contentType } from "@/lib/og-image";

export const alt = "liftdigi — Posouváme digitální projekty výš";
export { size, contentType };

export default function Image() {
  return ogImage("cs");
}
