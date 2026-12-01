import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  Compass, BrainCircuit, Globe, ShoppingCart, MousePointerClick, Cloud, Users, Database,
  Workflow, ShieldCheck, TrendingUp, UsersRound, Zap, Factory, Landmark, ShoppingBag, HeartPulse, Truck,
} from "lucide-react";
import type { ReactNode } from "react";
import type { IconName } from "../content";

const icons = {
  Compass, BrainCircuit, Globe, ShoppingCart, MousePointerClick, Cloud, Users, Database,
  Workflow, ShieldCheck, TrendingUp, UsersRound, Zap, Factory, Landmark, ShoppingBag, HeartPulse, Truck,
};

export function Icon({ name, className = "w-6 h-6" }: { name: IconName; className?: string }) {
  const C = icons[name];
  return <C className={className} strokeWidth={1.6} />;
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`max-w-7xl mx-auto px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] ${light ? "text-white/60" : "text-muted"}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-ember" />
      {children}
    </div>
  );
}

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ButtonLink({
  to, children, variant = "fire", className = "",
}: { to: string; children: ReactNode; variant?: "fire" | "light" | "outline" | "outlineDark"; className?: string }) {
  const styles = {
    fire: "bg-ember text-white hover:bg-[#e64500] fire-glow",
    light: "bg-white text-ink hover:bg-ember hover:text-white",
    outline: "border border-white/25 text-white hover:border-white hover:bg-white/5",
    outlineDark: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white",
  }[variant];
  return (
    <Link to={to} className={`group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-semibold text-[15px] transition-all ${styles} ${className}`}>
      {children}
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function TextLink({ to, children, light = false }: { to: string; children: ReactNode; light?: boolean }) {
  return (
    <Link to={to} className={`group inline-flex items-center gap-1.5 font-semibold ${light ? "text-white" : "text-ink"} hover:text-ember transition-colors`}>
      {children}
      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}

export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: ReactNode; text?: string; children?: ReactNode }) {
  return (
    <section className="relative bg-ink text-white pt-40 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute -top-40 right-[-10%] w-[640px] h-[640px] rounded-full bg-ember/25 blur-[140px] pointer-events-none" />
      <Container className="relative">
        <Reveal>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[1.02] max-w-4xl">{title}</h1>
          {text && <p className="mt-8 text-lg sm:text-xl text-white/65 max-w-2xl leading-relaxed">{text}</p>}
          {children}
        </Reveal>
      </Container>
    </section>
  );
}
