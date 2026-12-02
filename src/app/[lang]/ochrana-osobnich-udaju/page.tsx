import { PrivacyPage } from "@/views/Company";
import { pageMetadata } from "@/seo";
import { pathFor, type Locale } from "@/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return pageMetadata(pathFor((await params).lang as Locale, "privacy"));
}

export default function Page() {
  return <PrivacyPage />;
}
