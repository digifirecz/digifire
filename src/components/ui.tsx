"use client";
import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ImageIcon } from "lucide-react";
import { Megaphone, Globe, Smartphone, PenTool, Target, Shirt, BarChart3, Compass, Rocket, Flame, Handshake, MousePointerClick, Zap, ShieldCheck, LayoutGrid, TrendingUp, Workflow, LifeBuoy } from "lucide-react";
import type { IconName } from "../content";

const icons = { Megaphone, Globe, Smartphone, PenTool, Target, Shirt, BarChart: BarChart3, Compass, Rocket, Flame, Handshake, MousePointerClick, Zap, ShieldCheck, LayoutGrid, TrendingUp, Workflow, LifeBuoy };

export function Icon({ name, className = "w-6 h-6" }: { name: IconName; className?: string }) {
  const C = icons[name];
  return <C className={className} strokeWidth={1.7} />;
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`max-w-7xl mx-auto px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={`text-sm font-semibold ${light ? "text-white/60" : "text-muted"}`}>{children}</div>;
}

/** Ručně kreslené oranžové podtržení slova. */
export function Squiggle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`relative inline-block ${className}`}>
      {children}
      <svg viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute left-0 -bottom-[0.12em] w-full h-[0.22em]" aria-hidden>
        <motion.path
          d="M2 9 C 40 3, 70 12, 105 7 S 170 3, 198 8"
          fill="none" stroke="#FF4D00" strokeWidth="4.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5, ease: "easeInOut" }}
        />
      </svg>
    </span>
  );
}

/** Ručně psaná poznámka (font Caveat). */
export function Note({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`font-hand text-2xl text-ember leading-none ${className}`}>{children}</span>;
}

/** Fotka s decentním zástupným blokem, dokud soubor neexistuje.
 *  Přes next/image → automaticky AVIF/WebP a velikost podle obrazovky (mobil nestahuje velkou verzi). */
export function Photo({
  src, alt, className = "", fallback,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
}: { src?: string; alt: string; className?: string; fallback?: ReactNode; sizes?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(!src);
  if (failed && fallback) return <>{fallback}</>;
  if (failed)
    return (
      <div className={`bg-sand flex flex-col items-center justify-center gap-2 text-muted text-sm ${className}`} role="img" aria-label={alt}>
        <ImageIcon className="w-7 h-7 opacity-60" strokeWidth={1.5} />
        <span className="opacity-70 px-4 text-center">{alt}</span>
      </div>
    );
  return (
    <Image
      src={src!} alt={alt} width={1200} height={750} sizes={sizes} priority={priority}
      onError={() => setFailed(true)} className={`object-cover ${className}`}
    />
  );
}

/** Jemné vyjetí při scrollu. Čisté CSS + malý skript v HTML (src/app/layout.tsx):
 *  obsah je vidět hned po načtení stránky, nečeká na stažení JavaScriptu. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}s` } : undefined} suppressHydrationWarning>
      {children}
    </div>
  );
}

export function ButtonLink({
  to, children, variant = "fire", className = "",
}: { to: string; children: ReactNode; variant?: "fire" | "dark" | "light" | "outline" | "outlineDark"; className?: string }) {
  const styles = {
    // Při najetí se mění jen pozadí/okraj, barva textu zůstává → nic neproblikne.
    fire: "bg-ember text-white hover:bg-[#e64500]",
    dark: "bg-ink text-white hover:bg-ember",
    light: "bg-white text-ink hover:bg-sand",
    outline: "border border-white/30 text-white hover:border-white hover:bg-white/10",
    outlineDark: "border border-ink/20 text-ink hover:border-ink hover:bg-ink/[0.04]",
  }[variant];
  return (
    <Link href={to} className={`group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-semibold text-[15px] transition-colors duration-300 ease-out ${styles} ${className}`}>
      {children}
      <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
    </Link>
  );
}

export function TextLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return (
    <Link href={to} className={`group inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 decoration-ember/40 hover:decoration-ember ${light ? "text-white" : "text-ink"}`}>
      {children}
      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

/** Úvod podstránky — tmavý, stejný „rámeček“ jako úvod hlavní stránky, jen nižší. */
export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: ReactNode; text?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute -top-56 -right-40 w-[640px] h-[640px] rounded-full bg-ember/20 blur-[140px] pointer-events-none" />
      <Container className="relative pt-36 sm:pt-44 pb-16 sm:pb-24">
        {/* CSS animace: text je vidět hned po načtení HTML, nečeká na JavaScript */}
        <div className="hero-in">
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-4 t-h1 max-w-4xl">{title}</h1>
          {text && <p className="mt-6 t-lead text-white/70 max-w-2xl">{text}</p>}
          {children}
        </div>
      </Container>
    </section>
  );
}
