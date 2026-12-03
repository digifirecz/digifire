"use client";
import Link from "next/link";
import { MARK } from "./logoData";
import { Icon } from "./ui";
import { contents } from "../i18n";
import { useI18n } from "../lib/site";
import type { Strings } from "../strings";

/** Štítky služeb kolem zápalky: [česká adresa služby, popisek, pozice, zpoždění vznášení] */
const CHIPS: [string, keyof Strings["heroChips"], string, string][] = [
  ["weby-a-e-shopy", "web", "right-[-10%] top-[26%]", "0s"],
  ["design-a-branding", "design", "left-[26%] top-[-4%]", "-1.2s"],
  ["socialni-site", "social", "left-[-6%] top-[52%]", "-2.4s"],
  ["reporty-a-data", "data", "right-[-4%] top-[58%]", "-0.6s"],
  ["online-marketing", "ads", "left-[22%] bottom-[2%]", "-1.8s"],
];

/**
 * Úvodní vizuál: velká „raketová zápalka“ z loga kreslená obrysem.
 * Obrys se při načtení dokreslí, plamen jemně plápolá, kolem se vznášejí štítky služeb (odkazy).
 * Vše čisté SVG + CSS → nic nestahuje, funguje i bez JavaScriptu.
 */
export function HeroMark() {
  const { c, t, servicePath } = useI18n();
  return (
    <div className="relative w-full aspect-square">
      {/* teplá záře za plamenem */}
      <div className="absolute left-[8%] bottom-[10%] w-[55%] h-[55%] rounded-full bg-ember/30 blur-[70px] hero-glow" aria-hidden />

      <svg viewBox="0 0 48 48" className="relative w-full h-full overflow-visible" aria-hidden>
        {/* plamen (plný, plápolá) */}
        <g transform={`translate(${MARK.flame.x} ${MARK.flame.y}) rotate(${MARK.flame.rot})`}>
          <g className="hero-flame">
            <path d={MARK.flame.d} fill="#FF4D00" />
            <path d={MARK.flame.d} transform="scale(0.55) translate(0 1.5)" fill="#FFB020" opacity="0.9" />
          </g>
        </g>
        {/* šipka obrysem: dvojitá linka = dutá násada, obrys hrotu */}
        <g className="hero-draw" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <line x1={MARK.shaft[0]} y1={MARK.shaft[1]} x2={MARK.shaft[2]} y2={MARK.shaft[3]} stroke="white" strokeWidth={5.2} pathLength={1} />
          <line x1={MARK.shaft[0]} y1={MARK.shaft[1]} x2={MARK.shaft[2]} y2={MARK.shaft[3]} stroke="#0B0B0C" strokeWidth={3.9} pathLength={1} className="hero-draw-inner" />
          <polygon points={MARK.head} stroke="white" strokeWidth={0.65} pathLength={1} />
        </g>
      </svg>

      {CHIPS.map(([csSlug, label, pos, delay]) => {
        // služby jsou v obou jazycích ve stejném pořadí
        const i = contents.cs.services.findIndex((x) => x.slug === csSlug);
        const s = c.services[i];
        if (!s) return null;
        return (
          <Link
            key={csSlug}
            href={servicePath(s.slug)}
            className={`hero-chip absolute ${pos} inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-ember/60 hover:bg-ember/15`}
            style={{ animationDelay: delay }}
          >
            <span className="w-6 h-6 rounded-full bg-ember/15 text-ember flex items-center justify-center"><Icon name={s.icon} className="w-3.5 h-3.5" /></span>
            {t.heroChips[label]}
          </Link>
        );
      })}
    </div>
  );
}
