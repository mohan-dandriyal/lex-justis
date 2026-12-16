"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import type { AboutJourneyData } from "@/types/section";

type JourneyStep = AboutJourneyData["items"][number];

function Card({ item, index, total, progress }: { item: JourneyStep; index: number; total: number; progress: MotionValue<number> }) {
  // Cards stack as you scroll; earlier cards shrink and dim slightly under the newer ones.
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - index - 1) * 0.05]);
  const shade = useTransform(progress, [start, 1], [0, (total - index - 1) * 0.12]);

  return (
    <li className="sticky h-[300px] sm:h-[280px]" style={{ top: `${130 + index * 28}px` }}>
      <motion.article style={{ scale }} className="relative h-full origin-top overflow-hidden border border-wine/10 bg-white p-8 shadow-xl shadow-wine/5 lg:p-10">
        <motion.span style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-wine" aria-hidden="true" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-6">
            <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] text-wine">{item.title}</h3>
            <span className="font-serif text-6xl leading-none text-gold/30 italic lg:text-7xl">{item.label}</span>
          </div>
          <div className="flex items-end justify-between gap-6">
            <p className="max-w-sm text-lg leading-relaxed text-muted">{item.text}</p>
            <span className="text-xs font-semibold tracking-[0.25em] whitespace-nowrap text-gold uppercase">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>
        <span className="absolute bottom-0 left-0 h-1 bg-gold" style={{ width: `${((index + 1) / total) * 100}%` }} aria-hidden="true" />
      </motion.article>
    </li>
  );
}

/** "How We Work": sticky heading and image on the left, step cards that stack on top of each other while scrolling. */
export default function AboutJourney({ data }: { data: AboutJourneyData }) {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 30%", "end end"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  const ring = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="section-y bg-cream">
      <div className="container-site grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} />
          <div className="relative mt-10 aspect-[4/3] overflow-hidden">
            <motion.div style={{ scale: imageScale }} className="absolute inset-0">
              <Image src={data.image} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </motion.div>
            <div className="absolute right-5 bottom-5 flex h-20 w-20 items-center justify-center rounded-full bg-wine/90 text-gold-light backdrop-blur">
              <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90" aria-hidden="true">
                <circle cx="40" cy="40" r="36" fill="none" stroke="rgb(255 255 255 / 0.15)" strokeWidth="2" />
                <motion.circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="2" style={{ pathLength: ring }} />
              </svg>
              <span className="font-serif text-2xl italic">{data.items.length}</span>
            </div>
          </div>
        </div>

        <ol ref={listRef} className="relative space-y-8 pb-10">
          {data.items.map((item, i) => (
            <Card key={item.title} item={item} index={i} total={data.items.length} progress={scrollYProgress} />
          ))}
        </ol>
      </div>
    </section>
  );
}
