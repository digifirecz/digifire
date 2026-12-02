import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pages, notFound, SITE } from "../seo";

function setMeta(attr: "name" | "property", key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.content = value;
}

/** Při změně stránky přepíše titulek, popis, kanonickou adresu a sdílecí meta značky. */
export function useSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname.startsWith("/admin") || pathname === "/login") {
      document.title = "digifire Hub";
      setMeta("name", "robots", "noindex, nofollow");
      return;
    }
    const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : "/";
    const meta = pages[path] ?? notFound;
    const url = SITE + (path === "/" ? "/" : path);
    document.title = meta.title;
    setMeta("name", "description", meta.description);
    setMeta("name", "robots", meta.noindex ? "noindex" : "index, follow");
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", url);
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
    link.href = url;
  }, [pathname]);
}
