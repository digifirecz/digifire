"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { Container, Eyebrow, Reveal } from "./ui";
import { useSite, useI18n } from "../lib/site";

/** Časté otázky (accordion). */
export function Faq() {
  const { faq } = useSite();
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 sm:py-28 border-t border-ink/10">
      <Container className="grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16">
        <Reveal>
          <Eyebrow>{t.faq.eyebrow}</Eyebrow>
          <h2 className="mt-3 t-h2">{t.faq.title}</h2>
        </Reveal>
        <div className="border-t border-ink/15">
          {faq.map((f, i) => (
            <div key={f.q} className="border-b border-ink/15">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="w-full flex items-center justify-between gap-6 py-5 text-left">
                <span className="t-h4">{f.q}</span>
                <span className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition-colors ${open === i ? "bg-ember text-white" : "border border-ink/15"}`}>{open === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="pb-6 pr-12 text-muted leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
