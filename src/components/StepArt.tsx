import { MARK } from "./logoData";

/**
 * Ilustrace ke čtyřem krokům spolupráce. Kreslené v barvách značky:
 * tmavé linky (ink), oranžové akcenty (ember), béžové plochy (sand/paper).
 * Akcenty se jemně vznášejí (třída .step-float, vypne se při omezení pohybu).
 */
const INK = "#0B0B0C";
const EMBER = "#FF4D00";
const SAND = "#ECE8E1";
const WHITE = "#FFFFFF";
const line = { stroke: INK, strokeWidth: 2.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

/** 01 Úvodní hovor — online schůzka a bublina s nápadem */
function Call() {
  return (
    <>
      <rect x="34" y="40" width="150" height="104" rx="12" {...line} fill={WHITE} />
      <path d="M34 58h150" {...line} />
      <circle cx="46" cy="49" r="2.6" fill={EMBER} />
      <circle cx="55" cy="49" r="2.6" fill={INK} opacity=".25" />
      <rect x="44" y="68" width="62" height="64" rx="8" fill={SAND} />
      <rect x="112" y="68" width="62" height="64" rx="8" fill={SAND} />
      <circle cx="75" cy="92" r="10" {...line} />
      <path d="M59 124c3-11 9-16 16-16s13 5 16 16" {...line} />
      <circle cx="143" cy="92" r="10" {...line} />
      <path d="M127 124c3-11 9-16 16-16s13 5 16 16" {...line} />
      <g className="step-float">
        <path d="M164 22h44a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10h-26l-12 10v-10h-6a10 10 0 0 1-10-10V32a10 10 0 0 1 10-10Z" fill={EMBER} />
        <circle cx="173" cy="42" r="3.2" fill={WHITE} />
        <circle cx="186" cy="42" r="3.2" fill={WHITE} />
        <circle cx="199" cy="42" r="3.2" fill={WHITE} />
      </g>
    </>
  );
}

/** 02 Návrh na míru — skica rozvržení, tužka a štítek s pevnou cenou */
function Plan() {
  return (
    <>
      <rect x="40" y="26" width="118" height="140" rx="10" {...line} fill={WHITE} />
      <rect x="54" y="42" width="90" height="34" rx="6" fill={SAND} />
      <path d="M54 92h90M54 104h64M54 116h76" {...line} opacity=".35" />
      <rect x="54" y="130" width="40" height="22" rx="6" fill={EMBER} opacity=".15" />
      <path d="M61 141l6 6 12-12" stroke={EMBER} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <g className="step-float">
        <path d="M150 140l52-52 14 14-52 52-19 5z" fill={EMBER} />
        <path d="M202 88l7-7a6 6 0 0 1 9 0l5 5a6 6 0 0 1 0 9l-7 7z" fill={INK} />
        <path d="M150 140l-5 19 19-5" fill={SAND} />
      </g>
      <g transform="rotate(-8 186 48)">
        <rect x="160" y="34" width="56" height="28" rx="14" fill={INK} />
        <text x="188" y="53" textAnchor="middle" fill={WHITE} fontSize="13" fontWeight="700" fontFamily="ui-sans-serif, system-ui">Kč ✓</text>
      </g>
    </>
  );
}

/** 03 Realizace — okno s kódem, posuvník průběhu a ozubené kolo */
function Build() {
  return (
    <>
      <rect x="26" y="34" width="160" height="116" rx="12" {...line} fill={WHITE} />
      <path d="M26 52h160" {...line} />
      <circle cx="38" cy="43" r="2.6" fill={EMBER} />
      <circle cx="47" cy="43" r="2.6" fill={INK} opacity=".25" />
      <path d="M46 72l-10 9 10 9M70 72l10 9-10 9M64 68l-12 26" {...line} />
      <path d="M92 72h70M92 84h52M92 96h62" {...line} opacity=".3" />
      <rect x="42" y="116" width="128" height="10" rx="5" fill={SAND} />
      <rect x="42" y="116" width="86" height="10" rx="5" fill={EMBER} />
      <g className="step-float-spin" style={{ transformOrigin: "196px 132px" }}>
        <path
          d="M196 114l5 1 2 7 6 3 6-4 4 4-4 6 3 6 7 2v6l-7 2-3 6 4 6-4 4-6-4-6 3-2 7h-6l-2-7-6-3-6 4-4-4 4-6-3-6-7-2v-6l7-2 3-6-4-6 4-4 6 4 6-3 2-7z"
          fill={INK}
        />
        <circle cx="196" cy="132" r="7" fill={WHITE} />
      </g>
    </>
  );
}

/** 04 Spuštění a péče — raketová zápalka z loga letí vzhůru po rostoucí křivce */
function Launch() {
  return (
    <>
      <path d="M30 150h180" {...line} opacity=".2" />
      <path d="M30 150V40" {...line} opacity=".2" />
      <rect x="44" y="122" width="18" height="28" rx="4" fill={SAND} />
      <rect x="72" y="108" width="18" height="42" rx="4" fill={SAND} />
      <rect x="100" y="92" width="18" height="58" rx="4" fill={SAND} />
      <rect x="128" y="72" width="18" height="78" rx="4" fill={EMBER} opacity=".25" />
      <path d="M44 128C80 120 110 104 150 70" stroke={EMBER} strokeWidth="3" strokeLinecap="round" strokeDasharray="2 7" fill="none" />
      <g className="step-float">
        <svg x="140" y="22" width="70" height="70" viewBox="0 0 48 48">
          <path transform={`translate(${MARK.flame.x} ${MARK.flame.y}) rotate(${MARK.flame.rot})`} d={MARK.flame.d} fill={EMBER} />
          <line x1={MARK.shaft[0]} y1={MARK.shaft[1]} x2={MARK.shaft[2]} y2={MARK.shaft[3]} stroke={INK} strokeWidth={5.2} strokeLinecap="round" />
          <polygon points={MARK.head} fill={INK} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
        </svg>
      </g>
      <path d="M196 106v8M192 110h8M60 50v6M57 53h6" stroke={EMBER} strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
}

const ART = [Call, Plan, Build, Launch];

export function StepArt({ index, title }: { index: number; title: string }) {
  const Art = ART[index] ?? Call;
  return (
    <svg viewBox="0 0 240 180" className="w-full h-full" role="img" aria-label={`Ilustrace: ${title}`}>
      <Art />
    </svg>
  );
}
