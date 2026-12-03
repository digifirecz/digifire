"use client";
import { LogoMark } from "./Logo";
import { useI18n } from "../lib/site";
import { EU_VIEWBOX, EU_PATH, EU_CZ_PATH, EU_BRNO } from "./euMapData";

/** Mapka Evropy pro anglickou verzi: Česko zvýrazněné, Brno s „bublinou“ s logem (stejný styl jako CzMap). */
export function EuMap({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  const B = EU_BRNO;
  const pin = { r: 34, lift: 70 };
  return (
    <figure className={className}>
      <svg viewBox={EU_VIEWBOX} className="w-full h-auto" style={{ maskImage: "radial-gradient(ellipse 50% 52% at 52% 50%, #000 50%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 50% 52% at 52% 50%, #000 50%, transparent 100%)" }} role="img" aria-label={t.contact.mapTitle}>
        <path d={EU_PATH} fill="#2A2A2D" stroke="#E9E4DC" strokeWidth={2} strokeLinejoin="round" />
        <path d={EU_CZ_PATH} fill="#FF4D00" fillOpacity={0.9} stroke="#E9E4DC" strokeWidth={2.5} strokeLinejoin="round" />
        <line x1={B.x} y1={B.y - pin.lift + pin.r} x2={B.x} y2={B.y - 8} stroke="#FFFFFF" strokeWidth={3} />
        <circle cx={B.x} cy={B.y} r={8} fill="#FFFFFF" stroke="#0B0B0C" strokeWidth={3} />
        <circle cx={B.x} cy={B.y - pin.lift} r={pin.r} fill="#FFFFFF" stroke="#FF4D00" strokeOpacity={0.35} strokeWidth={4} />
        <svg x={B.x - 25 - 3} y={B.y - pin.lift - 25 + 3.5} width={50} height={50} viewBox="0 0 48 48">
          <LogoMark className="" tone="dark" />
        </svg>
        <text x={B.x + pin.r + 14} y={B.y - pin.lift + 10} fill="#FFFFFF" fontSize={32} fontWeight={700} fontFamily="var(--font-grotesk), sans-serif"
          paintOrder="stroke" stroke="#0B0B0C" strokeWidth={6} strokeLinejoin="round">Brno</text>
      </svg>
    </figure>
  );
}
