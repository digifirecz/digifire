import { ServicesPage } from "@/views/Services";
import { pageMetadata } from "@/seo";

export const metadata = pageMetadata("/en/services");

export default function Page() {
  return <ServicesPage />;
}
