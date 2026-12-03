import type { Metadata } from "next";
import { RootDocument } from "@/components/RootDocument";
import { NotFoundPage } from "@/views/Company";

export const metadata: Metadata = { title: { absolute: "Stránka nenalezena | liftdigi" }, robots: { index: false }, metadataBase: new URL("https://www.liftdigi.cz") };

/** 404 pro adresy, které na webu neexistují (web má dvě kořenové šablony: cs a en). */
export default function GlobalNotFound() {
  return (
    <RootDocument locale="cs">
      <NotFoundPage />
    </RootDocument>
  );
}
