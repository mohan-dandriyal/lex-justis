"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import DemoBadge from "@/components/ui/DemoBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import type { TestimonialItem, TestimonialsFeaturedData } from "@/types/section";

const ease = [0.22, 1, 0.36, 1] as const;
const DELAY = 7000;

/** Featured story spotlight: image on the left, large quote on the right, auto-advancing. */
export default function TestimonialsFeatured({ data, items }: { data: TestimonialsFeaturedData; items: TestimonialItem[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = items[index];
  const go = (dir: number) => setIndex((i) => (i + dir + items.length) % items.length);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % items.length), DELAY);
    return () => window.clearTimeout(id);
  }, [index, paused, items.length]);

  if (!current) return null;

  return (
    <section className="section-y bg-white" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="container-site">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden bg-wine sm:aspect-[4/3] lg:aspect-[4/5]">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.id}
                className="absolute inset-0"
                initial={{ clipPath: "inset(0 0 0 100%)" }}
                animate={{ clipPath: "inset(0 0 0 0%)" }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 1.1, ease: [0.77, 0, 0.18, 1] }}
              >
                <Image src={current.image} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-wine-deep/80 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>
            <span className="absolute bottom-0 left-0 flex h-24 w-24 items-center justify-center bg-gold text-white">
              <Quote className="h-10 w-10" />
            </span>
            <DemoBadge label={data.sampleLabel} className="absolute top-5 right-5" />
          </div>

          <div aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure key={current.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.7, ease }}>
                <div className="flex gap-1 text-gold" aria-label={`${current.rating} out of 5`}>
                  {Array.from({ length: current.rating }, (_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-8 font-serif text-3xl leading-snug text-wine italic sm:text-4xl lg:text-[2.75rem]">“{current.quote}”</blockquote>
                <figcaption className="mt-10 flex items-center gap-5">
                  <span className="h-px w-12 bg-gold" aria-hidden="true" />
                  <span>
                    <span className="block font-serif text-2xl text-wine">{current.name}</span>
                    <span className="mt-1 block text-xs font-semibold tracking-[0.2em] text-gold uppercase">{current.matter}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <div className="mt-12 flex items-center gap-6">
              <button type="button" aria-label={data.prevLabel} onClick={() => go(-1)} className="flex h-14 w-14 items-center justify-center rounded-full border border-wine/20 text-wine transition-colors hover:bg-wine hover:text-white">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" aria-label={data.nextLabel} onClick={() => go(1)} className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-white transition-colors hover:bg-gold-dark">
                <ArrowRight className="h-5 w-5" />
              </button>
              <div className="flex flex-1 items-center gap-4">
                <span className="font-serif text-lg text-wine italic">
                  {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
                <span className="relative h-px flex-1 overflow-hidden bg-wine/10">
                  <motion.span
                    key={`${current.id}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-gold"
                    initial={{ width: "0%" }}
                    animate={{ width: paused ? "0%" : "100%" }}
                    transition={{ duration: paused ? 0 : DELAY / 1000, ease: "linear" }}
                  />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
