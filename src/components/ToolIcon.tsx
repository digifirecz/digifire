import {
  siFacebook, siInstagram, siTiktok, siYoutube, siMeta, siGoogleads, siGoogleanalytics,
  siGoogletagmanager, siGooglesearchconsole, siLooker, siWordpress, siWoocommerce,
  siShopify, siMake, siZapier, siClaude, siFigma, type SimpleIcon,
} from "simple-icons";
import { FileBarChart } from "lucide-react";

const ICONS: Record<string, SimpleIcon> = {
  Facebook: siFacebook, Instagram: siInstagram, TikTok: siTiktok, "TikTok Ads": siTiktok, YouTube: siYoutube,
  "Meta Ads": siMeta, "Google Ads": siGoogleads, "Google Analytics 4": siGoogleanalytics,
  "Google Tag Manager": siGoogletagmanager, "Search Console": siGooglesearchconsole, "Looker Studio": siLooker,
  WordPress: siWordpress, WooCommerce: siWoocommerce, Shopify: siShopify, Make: siMake, Zapier: siZapier,
  Claude: siClaude, Figma: siFigma,
};

// Značky, které v otevřených knihovnách nejsou → zkratka v barvě značky
const MONO: Record<string, { text: string; color: string }> = {
  LinkedIn: { text: "in", color: "#0A66C2" }, "LinkedIn Ads": { text: "in", color: "#0A66C2" },
  Sklik: { text: "S", color: "#CC0000" }, "Power BI": { text: "BI", color: "#E8A800" },
  Shoptet: { text: "S", color: "#0B0B0C" }, OpenAI: { text: "AI", color: "#0B0B0C" },
  Canva: { text: "C", color: "#00C4CC" }, Adobe: { text: "A", color: "#FA0F00" },
};

export function ToolIcon({ name, className = "w-5 h-5" }: { name: string; className?: string }) {
  const icon = ICONS[name];
  if (icon) {
    return (
      <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill={`#${icon.hex}`} aria-hidden="true">
        <path d={icon.path} />
      </svg>
    );
  }
  const mono = MONO[name];
  if (mono) {
    return (
      <span aria-hidden="true" className={`${className} shrink-0 rounded-[5px] inline-flex items-center justify-center text-white font-display font-bold text-[10px] leading-none`}
        style={{ background: mono.color }}>
        {mono.text}
      </span>
    );
  }
  return <FileBarChart className={`${className} shrink-0 text-ember`} aria-hidden="true" />;
}
