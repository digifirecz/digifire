import { RootDocument, rootMetadata } from "@/components/RootDocument";

export { viewport } from "@/components/RootDocument";
export const metadata = rootMetadata("cs");

/** Administrace (Hub) a přihlášení: samostatná kostra, česky. */
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="cs">{children}</RootDocument>;
}
