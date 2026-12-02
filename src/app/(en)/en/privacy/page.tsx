import { PrivacyPage } from "@/views/Company";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("/en/privacy");

export default function Page() {
  return <PrivacyPage />;
}
