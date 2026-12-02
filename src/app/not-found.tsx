import type { Metadata } from "next";
import { NotFoundPage } from "../views/Company";

export const metadata: Metadata = { title: { absolute: "Stránka nenalezena | digifire" }, robots: { index: false }, alternates: { canonical: null } };

export default function NotFound() {
  return <NotFoundPage />;
}
