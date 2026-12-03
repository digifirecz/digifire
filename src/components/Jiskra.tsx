"use client";
import { useI18n } from "../lib/site";
import { motion } from "motion/react";

type Mood = "happy" | "wink" | "fire" | "idea" | "wave";

/** Maskot liftdigi — zápalka s pixelovou hlavou, která všude něco zapálí. */
export function Jiskra({ mood = "happy", body = "#0B0B0C", head = "#FF4D00", className = "" }: { mood?: Mood; body?: string; head?: string; className?: string }) {
  const label = useI18n().t.mascot;
  const eyes =
    mood === "wink" ? (<><rect x="40" y="38" width="7" height="7" fill="#fff" /><path d="M53 42h8" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" /></>)
    : mood === "fire" ? (<path d="M39 44l4.5-5 4.5 5M53 44l4.5-5 4.5 5" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />)
    : mood === "idea" ? (<><circle cx="43.5" cy="41.5" r="4" fill="#fff" /><circle cx="57.5" cy="41.5" r="4" fill="#fff" /><circle cx="44.5" cy="40.5" r="1.6" fill="#0B0B0C" /><circle cx="58.5" cy="40.5" r="1.6" fill="#0B0B0C" /></>)
    : (<><rect x="40" y="38" width="7" height="7" fill="#fff" /><rect x="54" y="38" width="7" height="7" fill="#fff" /></>);
  const flameScale = mood === "fire" ? 1.35 : 1;
  const flame = "M0 -22C3 -12 11 -8 11 0a11 11 0 0 1-22 0C-11 -8 -3 -12 0 -22Z";

  return (
    <svg viewBox="0 0 100 120" className={className} role="img" aria-label={label}>
      <motion.g animate={{ scaleY: [1, 1.08, 0.96, 1] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} style={{ originX: "50.5px", originY: "26px" }}>
        <path transform={`translate(50.5 24) scale(${flameScale})`} d={flame} fill="#FFB020" />
        <path transform={`translate(50.5 25) scale(${flameScale * 0.55})`} d={flame} fill="#fff" opacity=".55" />
      </motion.g>
      <rect x="30" y="26" width="41" height="38" rx="5" fill={head} />
      {eyes}
      {mood === "idea"
        ? <ellipse cx="50.5" cy="53" rx="3" ry="3.6" fill="#fff" />
        : <path d="M43 51q7.5 7 15 0" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />}
      <rect x="46" y="62" width="9" height="44" rx="3" fill={body} />
      {mood === "wave" ? (
        <>
          <path d="M46 78l-12-8" stroke={body} strokeWidth="5" strokeLinecap="round" />
          <motion.path d="M55 76l12-16" stroke={body} strokeWidth="5" strokeLinecap="round"
            animate={{ rotate: [0, -18, 0, -18, 0] }} transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.2 }}
            style={{ originX: "55px", originY: "76px" }} />
        </>
      ) : (
        <path d={mood === "idea" ? "M46 78l-12-8M55 78l16-12" : "M46 78l-12-8M55 78l12-10"} stroke={body} strokeWidth="5" strokeLinecap="round" />
      )}
      {mood === "idea" && <g stroke="#FFB020" strokeWidth="3" strokeLinecap="round"><path d="M84 46v-6M89 50l5-3M90 57h6" /></g>}
      <path d="M46 106l-5 8M55 106l5 8" stroke={body} strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}
