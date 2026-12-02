import { MARK, WORD_PATH, WORD_VIEWBOX } from "./logoData";

/**
 * Symbol digifire — „Raketová zápalka“: šipka růstu, kterou zezadu pohání plamen.
 * Příběh: přijdeme, zapálíme a váš projekt letí vzhůru. My jsme palivo.
 */
export function LogoMark({
  className = "w-9 h-9",
  tone = "light",
  fire = "#FF4D00",
}: { className?: string; tone?: "light" | "dark" | "current"; fire?: string }) {
  const ink = tone === "light" ? "#FFFFFF" : tone === "dark" ? "#0B0B0C" : "currentColor";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path transform={`translate(${MARK.flame.x} ${MARK.flame.y}) rotate(${MARK.flame.rot})`} d={MARK.flame.d} fill={fire} />
      <line x1={MARK.shaft[0]} y1={MARK.shaft[1]} x2={MARK.shaft[2]} y2={MARK.shaft[3]} stroke={ink} strokeWidth={5.2} strokeLinecap="round" />
      <polygon points={MARK.head} fill={ink} stroke={ink} strokeWidth={1.6} strokeLinejoin="round" />
    </svg>
  );
}

/** Nápis digifire (Space Grotesk Bold převedený na křivky). */
export function Wordmark({ className = "h-6 w-auto", gradient = false, title = "digifire" }: { className?: string; gradient?: boolean; title?: string }) {
  const vb = WORD_VIEWBOX.split(" ").map(Number);
  // Rámeček jen od vrchu písmen po účaří (bez dotahu „g“) → nápis sedí opticky na střed vedle ikony.
  const box = `${vb[0]} ${vb[1]} ${vb[2]} ${-vb[1]}`;
  return (
    <svg viewBox={box} overflow="visible" className={className} role="img" aria-label={title || undefined} aria-hidden={title ? undefined : true}>
      {gradient && (
        <defs>
          <linearGradient id="wm-grad" gradientUnits="userSpaceOnUse" x1={vb[0]} y1="0" x2={vb[0] + vb[2]} y2="0">
            <stop offset="0" stopColor="#FF3D00" />
            <stop offset="1" stopColor="#FFA21F" />
          </linearGradient>
        </defs>
      )}
      <path d={WORD_PATH} fill={gradient ? "url(#wm-grad)" : "currentColor"} />
    </svg>
  );
}

/** Logo = symbol + nápis. */
export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-0 ${dark ? "text-ink" : "text-white"} ${className}`}>
      <LogoMark className="w-11 h-11 -ml-1.5 -mr-0.5 translate-y-[3px]" tone="current" />
      <Wordmark className="h-[19px] w-auto" />
    </span>
  );
}
