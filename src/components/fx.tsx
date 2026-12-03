"use client";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { motion, useInView, useMotionValue, useSpring, animate } from "motion/react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

const SCROLL_KEY = "liftdigi-lang-scroll";
/** Zapamatuje aktuální pozici pro stránku, na kterou se přechází (přepnutí jazyka). */
export function rememberScrollFor(path: string) {
  try { sessionStorage.setItem(SCROLL_KEY, JSON.stringify({ path, y: window.scrollY, at: Date.now() })); } catch { /* nic */ }
}

/** Plynulé scrollování (Lenis). */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  useEffect(() => {
    // Plynulé scrollování jen s myší; na dotykových zařízeních nechává nativní (rychlejší) scroll.
    if (reduced() || !finePointer()) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenisRef.current = lenis;
    let id = 0;
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  // Na novou stránku nahoru. Při přepnutí jazyka ale zůstat na místě, kde člověk byl
  // (pozici uloží přepínač jazyků, viz rememberScrollFor; funguje i když se stránka načte celá znovu).
  useEffect(() => {
    let y = 0;
    try {
      const saved = JSON.parse(sessionStorage.getItem(SCROLL_KEY) || "null");
      sessionStorage.removeItem(SCROLL_KEY);
      if (saved && saved.path === pathname && Date.now() - saved.at < 10000) y = saved.y;
    } catch { /* bez úložiště prostě nahoru */ }
    if (lenisRef.current) lenisRef.current.scrollTo(y, { immediate: true });
    else window.scrollTo(0, y);
  }, [pathname]);
  return null;
}

/** Vlastní kurzor: tečka + kroužek, zvětší se nad odkazy. */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!finePointer() || reduced()) return;
    setEnabled(true);
    let px = -100, py = -100;
    const update = (target: Element | null) => {
      const el = target?.closest?.("a,button,[data-cursor]") as HTMLElement | null;
      setHover(!!el);
      setLabel(el?.dataset.cursor ?? "");
    };
    const move = (e: PointerEvent) => {
      px = e.clientX; py = e.clientY;
      x.set(px); y.set(py);
      update(e.target as Element);
    };
    const scroll = () => update(document.elementFromPoint(px, py));
    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("scroll", scroll); };
  }, [x, y]);

  if (!enabled) return null;
  const size = label ? 104 : hover ? 60 : 34;
  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[999] flex items-center justify-center rounded-full border border-ember text-white text-[13px] font-semibold"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{
        width: size, height: size,
        backgroundColor: label ? "rgba(255,77,0,1)" : hover ? "rgba(255,77,0,0.15)" : "rgba(255,77,0,0)",
      }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      {label && <span>{label}</span>}
    </motion.div>
  );
}

/** Magnetický prvek – jemně se přitahuje ke kurzoru. */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (!finePointer()) return;
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}

/** Odhalení textu slovo po slově (maska zdola). Čisté CSS → text je v HTML a animuje se i bez JavaScriptu. */
export function SplitReveal({ text, className = "", delay = 0, wordClass }: { text: string; className?: string; delay?: number; wordClass?: (w: string, i: number) => string }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <span className={`split-word inline-block ${wordClass ? wordClass(w, i) : ""}`} style={{ animationDelay: `${delay + i * 0.06}s` }}>
              {w}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}

/** Rotující kruhový text s ikonou uprostřed. */
export function CircleBadge({ text, children, size = 140, className = "" }: { text: string; children?: ReactNode; size?: number; className?: string }) {
  const id = "c" + text.length + size;
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full animate-[spin_18s_linear_infinite]">
        <defs><path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
        <text className="fill-current text-[15px] font-semibold uppercase tracking-[0.32em]">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

/** Animované počítadlo (např. "240+", "12 let"). */
export function Counter({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const m = value.match(/^(\D*)(\d+)(.*)$/);
  const [n, setN] = useState(m ? 0 : NaN);
  useEffect(() => {
    if (!m || !inView) return;
    const c = animate(0, parseInt(m[2], 10), { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps
  return <span ref={ref} className={className}>{m ? `${m[1]}${n}${m[3]}` : value}</span>;
}

/** Velký běžící text. */
export function BigMarquee({ items, reverse = false, className = "" }: { items: string[]; reverse?: boolean; className?: string }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className={`inline-flex w-max animate-marquee ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="px-6 sm:px-10">{t}</span>
            <svg viewBox="0 0 24 24" className="w-[0.45em] h-[0.45em] text-ember shrink-0" fill="currentColor"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Jemné zrnění přes celou stránku. */
export function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[998] opacity-[0.05] mix-blend-overlay"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      }}
    />
  );
}
