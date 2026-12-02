import { RootDocument, rootMetadata } from "@/components/RootDocument";

export { viewport } from "@/components/RootDocument";
export const metadata = rootMetadata("cs");

/** Česká verze webu (a administrace): <html lang="cs">. */
export default function CsRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="cs">{children}</RootDocument>;
}
