"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { ui } from "@/data/content";
import type { TestimonialItem, TestimonialsWallData } from "@/types/section";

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

        <motion.ul layout className="mt-10 grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {shown.map((t, i) => (
              <motion.li
                layout
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className="min-w-0"
              >
                <figure className="grid h-full grid-cols-[36%_1fr] grid-rows-[1fr_auto] gap-x-4 rounded-xl border border-wine/10 bg-white p-2.5 shadow-sm sm:grid-cols-[42%_1fr] sm:gap-x-6 sm:p-3">
                  <div className="relative row-span-2 aspect-[2/3] w-full self-center overflow-hidden rounded-lg bg-cream-dark">
                    <Image src={t.image} alt="" fill sizes="(min-width: 1366px) 260px, (min-width: 1024px) 20vw, 42vw" className="object-cover object-top" />
                  </div>
                  <blockquote className="pt-3 pr-1 text-base leading-snug font-medium text-ink sm:pr-4 sm:text-xl">
                    <span aria-hidden="true" className="block h-8 font-serif text-6xl leading-none text-wine">&ldquo;</span>
                    {t.quote}
                  </blockquote>
                  <figcaption className="pt-6 pr-1 pb-3">
                    <span className="mb-2 flex gap-0.5 text-gold" role="img" aria-label={`${t.rating} out of 5`}>
                      {Array.from({ length: t.rating }, (_, s) => (
                        <Star key={s} className="size-3.5 fill-current" aria-hidden="true" />
                      ))}
                    </span>
                    <span className="block font-semibold text-wine">{t.name}</span>
                    <span className="block text-sm text-muted">{t.matter}</span>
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
