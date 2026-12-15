"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionBackground from "@/components/ui/SectionBackground";
import type { HomeHowData } from "@/types/section";

type JourneyStep = HomeHowData["steps"][number];

const ease = [0.22, 1, 0.36, 1] as const;

function Step({ item, index, total, progress }: { item: JourneyStep; index: number; total: number; progress: MotionValue<number> }) {
  // Each step lights up as the connecting line reaches it.
  const at = total > 1 ? index / (total - 1) : 0;
  const start = Math.max(0, at - 0.08);
  const scale = useTransform(progress, [start, at], [0.7, 1]);
  const bg = useTransform(progress, [start, at], ["rgba(184,137,63,0)", "rgba(184,137,63,1)"]);
  const color = useTransform(progress, [start, at], ["rgba(217,182,119,1)", "rgba(255,255,255,1)"]);

  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, delay: index * 0.12, ease }}
      className="relative flex gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
    >
      <motion.span
        style={{ scale, backgroundColor: bg, color }}
        className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold font-serif text-2xl"
      >
        {index + 1}
      </motion.span>
      <div className="pb-12 lg:pb-0">
        <h3 className="mt-3 text-2xl lg:mt-7 text-white lg:text-3xl">{item.title}</h3>
        <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-white/65 lg:mx-auto">{item.text}</p>
      </div>
    </motion.li>
  );
}

/** "How It Works": numbered steps joined by a line that draws on scroll, then a framed image rising out of the band. */
export default function HomeHow({ data }: { data: HomeHowData }) {
  const stepsRef = useRef<HTMLOListElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: lineProgress } = useScroll({ target: stepsRef, offset: ["start 85%", "end 55%"] });
  const { scrollYProgress: imageProgress } = useScroll({ target: imageRef, offset: ["start end", "center center"] });
  const imageScale = useTransform(imageProgress, [0, 1], [0.86, 1]);
  const imageInnerScale = useTransform(imageProgress, [0, 1], [1.25, 1]);
  const imageRadius = useTransform(imageProgress, [0, 1], [48, 4]);

  return (
    <section className="relative bg-white">
      <div className="absolute inset-x-0 top-0 h-[calc(100%-19rem)] bg-wine lg:h-[calc(100%-35rem)]" aria-hidden="true">
        <SectionBackground image={data.backgroundImage} tone="wine" />
      </div>
      <div className="container-site relative pt-16 lg:pt-24">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} align="center" tone="light" />

        <ol ref={stepsRef} className="relative mx-auto mt-16 grid max-w-6xl gap-0 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {/* track + animated fill: vertical on mobile, horizontal on desktop */}
          <span className="absolute top-8 bottom-12 left-8 w-px bg-white/15 lg:top-8 lg:right-[12.5%] lg:bottom-auto lg:left-[12.5%] lg:h-px lg:w-auto" aria-hidden="true" />
          <motion.span style={{ scaleY: lineProgress }} className="absolute top-8 bottom-12 left-8 w-px origin-top bg-gold lg:hidden" aria-hidden="true" />
          <motion.span style={{ scaleX: lineProgress }} className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-px origin-left bg-gold lg:block" aria-hidden="true" />
          {data.steps.map((item, i) => (
            <Step key={item.title} item={item} index={i} total={data.steps.length} progress={lineProgress} />
          ))}
        </ol>

        <motion.div ref={imageRef} style={{ scale: imageScale, borderRadius: imageRadius }} className="relative mx-auto mt-16 aspect-[16/9] max-w-5xl overflow-hidden shadow-2xl shadow-wine-deep/30 lg:mt-10">
          <motion.div style={{ scale: imageInnerScale }} className="absolute inset-0">
            <Image src={data.image} alt="" fill sizes="(min-width:1024px) 1000px, 100vw" className="object-cover" />
          </motion.div>
        </motion.div>
        <div className="mt-12 flex justify-center">
          <Button href={data.link.url} variant="wine">
            {data.link.label}
          </Button>
        </div>
      </div>
      <div className="h-16 lg:h-20" />
    </section>
  );
}
