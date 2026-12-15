"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ui } from "@/data/content";
import type { TestimonialItem, TestimonialsWallData } from "@/types/section";

const initials = (name: string) =>
  name
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/** Masonry wall of testimonial cards with a practice-area filter. */
export default function TestimonialsWall({ data, items }: { data: TestimonialsWallData; items: TestimonialItem[] }) {
  const categories = useMemo(() => [ui.allLabel, ...Array.from(new Set(items.map((t) => t.category)))], [items]);
  const [active, setActive] = useState(ui.allLabel);
  const shown = active === ui.allLabel ? items : items.filter((t) => t.category === active);

  return (
    <section className="section-y bg-cream">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} />
          <div className="flex flex-wrap gap-2 lg:max-w-xl lg:justify-end" role="group" aria-label={data.description}>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                aria-pressed={active === c}
                className={`border px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${active === c ? "border-wine bg-wine text-white" : "border-wine/15 text-wine hover:border-gold hover:text-gold-dark"}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="mt-14 columns-1 gap-6 md:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {shown.map((t, i) => (
              <motion.li
                layout
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className="group mb-6 break-inside-avoid"
              >
                <figure className={`relative border p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-wine/10 ${i % 4 === 1 ? "border-wine bg-wine text-white" : "border-wine/10 bg-white text-ink"}`}>
                  <div className="flex items-center justify-between">
                    <Quote className={`h-8 w-8 ${i % 4 === 1 ? "text-gold-light" : "text-gold"}`} aria-hidden="true" />
                    <span className={`text-[0.6rem] font-bold tracking-[0.2em] uppercase ${i % 4 === 1 ? "text-white/50" : "text-muted"}`}>{data.sampleLabel}</span>
                  </div>
                  <blockquote className={`mt-6 font-serif text-xl leading-relaxed ${i % 4 === 1 ? "text-white" : "text-wine"}`}>{t.quote}</blockquote>
                  <div className="mt-6 flex gap-0.5 text-gold" aria-label={`${t.rating} out of 5`}>
                    {Array.from({ length: t.rating }, (_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <figcaption className={`mt-6 flex items-center gap-4 border-t pt-6 ${i % 4 === 1 ? "border-white/15" : "border-wine/10"}`}>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold font-serif text-lg text-white">{initials(t.name)}</span>
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      <span className={`block text-xs ${i % 4 === 1 ? "text-white/60" : "text-muted"}`}>
                        {t.matter} · {t.category}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
