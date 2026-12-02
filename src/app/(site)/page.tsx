import Home from "../../views/Home";
import { pageMetadata } from "../../seo";

export const metadata = pageMetadata("/");

export default function Page() {
  return <Home />;
}
