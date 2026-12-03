import type { Metadata } from "next";
import AdminShell from "@/admin/AdminShell";

export const metadata: Metadata = { title: { absolute: "Přihlášení | liftdigi Hub" }, robots: { index: false, follow: false } };

export default function Page() {
  return <AdminShell />;
}
