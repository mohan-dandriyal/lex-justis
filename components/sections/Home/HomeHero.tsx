"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, Scale } from "lucide-react";
import Button from "@/components/ui/Button";
import Counter from "@/components/ui/Counter";
import type { HomeHeroData } from "@/types/section";

const ease = [0.22, 1, 0.36, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

/** Split hero: headline, call actions, stat, scroll badge and story on the left; a tall statue image on the right; practice-area ticker below. */
export default function HomeHero({ data }: { data: HomeHeroData }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const tel = `tel:${data.phone.number.replace(/[^+\d]/g, "")}`;
  const ticker = [...data.marquee, ...data.marquee];

  return (
    <section ref={ref} className="relative overflow-hidden bg-wine-deep text-white">
      <div className="grain absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-wine-soft/40 blur-3xl" aria-hidden="true" />

      <div className="container-site relative grid gap-12 pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-32">
        {/* Left column */}
        <div className="flex flex-col pb-4 lg:pb-16">
          <motion.p {...rise(0.05)} className="eyebrow">
            {data.eyebrow}
          </motion.p>
          <h1 className="mt-6 text-5xl leading-[1.05] sm:text-6xl xl:text-[4.75rem]">
            <span className="block overflow-hidden pb-1">
              <motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.1, ease }}>
                {data.title}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span className="text-highlight block text-gold-light" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.22, ease }}>
                {data.highlight}
              </motion.span>
            </span>
          </h1>
          <motion.p {...rise(0.35)} className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
            {data.text}
          </motion.p>

          <motion.div {...rise(0.45)} className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            <Button href={data.primary.url}>{data.primary.label}</Button>
            <a href={tel} className="group flex items-center gap-4" aria-label={`${data.phone.label}: ${data.phone.number}`}>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-wine transition-colors group-hover:bg-gold group-hover:text-white">
                <Phone className="h-5 w-5" />
              </span>
              <span className="h-px w-6 bg-white/50" aria-hidden="true" />
              <span className="text-base font-medium">{data.phone.number}</span>
            </a>
          </motion.div>

          {/* Stat + rotating scroll badge */}
          <motion.div {...rise(0.6)} className="mt-8 flex items-end justify-between gap-8 lg:mt-20">
            <div className="flex items-end gap-6">
              <div className="relative h-36 w-28 overflow-hidden bg-wine sm:h-44 sm:w-36">
                <Image src={data.stat.image} alt={data.stat.imageAlt} fill sizes="144px" className="object-cover object-top" />
              </div>
              <div className="pb-2">
                <p className="font-serif text-5xl text-gold-light">
                  <Counter value={data.stat.value} suffix={data.stat.suffix} />
                </p>
                <p className="mt-2 text-sm text-white/70">{data.stat.label}</p>
              </div>
            </div>
            <a href={data.scrollBadge.target} aria-label={data.scrollBadge.label} className="group relative hidden h-32 w-32 shrink-0 sm:block">
              <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
                <defs>
                  <path id="hero-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
                </defs>
                <circle cx="100" cy="100" r="96" fill="none" stroke="rgb(255 255 255 / 0.25)" />
                <text className="fill-white/80 text-[14px] tracking-[0.2em]">
                  <textPath href="#hero-ring">{data.scrollBadge.text}</textPath>
                </text>
              </svg>
              <span className="absolute inset-[30%] flex items-center justify-center rounded-full border border-gold/50 text-gold-light transition-colors group-hover:bg-gold group-hover:text-white">
                <Scale className="h-6 w-6" />
              </span>
            </a>
          </motion.div>

          {/* Story */}
          <motion.div {...rise(0.75)} className="mt-8 max-w-md lg:mt-16">
            <div className="flex items-center gap-5">
              <p className="font-serif text-3xl">{data.story.title}</p>
              <span className="h-px w-24 bg-gold" aria-hidden="true" />
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60">{data.story.text}</p>
            <Link href={data.story.link.url} className="mt-4 inline-block text-sm font-semibold text-gold-light underline-offset-4 hover:underline">
              {data.story.link.label} →
            </Link>
          </motion.div>
        </div>

        {/* Right: tall statue panel */}
        <motion.div
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.77, 0, 0.18, 1] }}
          className="relative h-[460px] overflow-hidden bg-wine sm:h-[560px] lg:h-auto lg:min-h-[640px]"
        >
          <motion.div style={{ y: imageY }} className="absolute -inset-y-[6%] inset-x-0">
            <motion.div className="absolute inset-0" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease }}>
              <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" style={{ objectPosition: data.imagePosition }} />
            </motion.div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-wine-deep via-wine/20 to-wine/30" aria-hidden="true" />
          <span className="absolute top-0 right-0 h-24 w-px bg-gold" aria-hidden="true" />
          <span className="absolute top-0 right-0 h-px w-24 bg-gold" aria-hidden="true" />
        </motion.div>
      </div>

      {/* Practice-area ticker */}
      <div className="relative mt-4 border-y border-white/10 bg-wine/40 py-7" aria-hidden="true">
        <div className="flex overflow-hidden">
          <div className="flex w-max shrink-0 animate-marquee items-center gap-12 pr-12">
            {ticker.map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-12 font-serif text-2xl whitespace-nowrap text-white/80 italic lg:text-3xl">
                {item}
                <Scale className="h-5 w-5 text-gold" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
