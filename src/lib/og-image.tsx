import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { MARK, WORD_PATH, WORD_VIEWBOX } from "@/components/logoData";
import type { Locale } from "@/i18n";

const TEXT = {
  cs: { a: "Posouváme", b: "digitální projekty výš", sub: "Weby · aplikace · sociální sítě · reklama · design · data" },
  en: { a: "Lifting", b: "digital projects higher", sub: "Websites · apps · social media · ads · design · data" },
};

// Náhledový obrázek při sdílení odkazu (Facebook, LinkedIn, WhatsApp, Slack…)
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (file: string) => readFile(join(process.cwd(), "node_modules/@fontsource/space-grotesk/files", file));

export async function ogImage(locale: Locale) {
  const t = TEXT[locale];
  const [bold, boldExt, medium, mediumExt] = await Promise.all([
    font("space-grotesk-latin-700-normal.woff"),
    font("space-grotesk-latin-ext-700-normal.woff"),
    font("space-grotesk-latin-500-normal.woff"),
    font("space-grotesk-latin-ext-500-normal.woff"),
  ]);
  const vb = WORD_VIEWBOX.split(" ").map(Number);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80,
          background: "radial-gradient(circle at 88% 8%, rgba(255,77,0,0.42) 0%, rgba(255,77,0,0) 48%), #0B0B0C",
          fontFamily: "Space Grotesk",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <svg viewBox="0 0 48 48" width={96} height={96}>
            <path transform={`translate(${MARK.flame.x} ${MARK.flame.y}) rotate(${MARK.flame.rot})`} d={MARK.flame.d} fill="#FF4D00" />
            <line x1={MARK.shaft[0]} y1={MARK.shaft[1]} x2={MARK.shaft[2]} y2={MARK.shaft[3]} stroke="#fff" strokeWidth={5.2} strokeLinecap="round" />
            <polygon points={MARK.head} fill="#fff" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
          </svg>
          <svg viewBox={`${vb[0]} ${vb[1]} ${vb[2]} ${vb[3]}`} width={210} height={(210 * vb[3]) / vb[2]} style={{ marginTop: 12 }}>
            <path d={WORD_PATH} fill="#fff" />
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#FF4D00", fontSize: 108, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>{t.a}</div>
          <div style={{ color: "#fff", fontSize: 108, fontWeight: 700, letterSpacing: -5, lineHeight: 1.05 }}>{t.b}</div>
          <div style={{ marginTop: 34, color: "rgba(255,255,255,0.62)", fontSize: 32, fontWeight: 500 }}>{t.sub}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: bold, weight: 700, style: "normal" },
        { name: "Space Grotesk", data: boldExt, weight: 700, style: "normal" },
        { name: "Space Grotesk", data: medium, weight: 500, style: "normal" },
        { name: "Space Grotesk", data: mediumExt, weight: 500, style: "normal" },
      ],
    },
  );
}
