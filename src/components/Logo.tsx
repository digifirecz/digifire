import { useId } from "react";

/** Značka digifire: geometrický plamen s „digitálním“ jádrem (kruh = písmeno d / pixel / oko). */
export function LogoMark({ className = "w-9 h-9" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="8" y1="44" x2="40" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FF3D00" />
          <stop offset="1" stopColor="#FFA21F" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#g${id})`} />
      <path
        d="M24 7c2.2 5.1 9.5 9.6 11 17.4.3 1.2.5 2.4.5 3.6 0 7-5.2 12.6-11.5 12.6S12.5 35 12.5 28c0-5 2.7-8.6 5.6-11.2.2 3 1.4 5.2 3.4 6.4C21 17.5 21.6 11.4 24 7Z"
        fill="#fff"
      />
      <circle cx="24" cy="29.5" r="5" fill={`url(#g${id})`} />
      <rect x="27.6" y="17" width="2.4" height="12.5" rx="1.2" fill={`url(#g${id})`} />
    </svg>
  );
}

export function Logo({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className={`font-display text-[1.6rem] leading-none font-bold tracking-[-0.04em] ${dark ? "text-ink" : "text-white"}`}>
        digifire<span className="text-ember">.</span>
      </span>
    </span>
  );
}
