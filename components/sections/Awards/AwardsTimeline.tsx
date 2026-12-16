"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import type { AwardsTimelineData } from "@/types/section";

const ease = [0.22, 1, 0.36, 1] as const;

/** Alternating milestone timeline; the centre line fills in as you scroll. */
export default function AwardsTimeline({ data }: { data: AwardsTimelineData }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });

  return (
    <section className="section-y bg-cream">
      <div className="container-site">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} align="center" />

        <ol ref={ref} className="relative mx-auto mt-16 max-w-5xl lg:mt-24">
          <span className="absolute top-0 bottom-0 left-5 w-px bg-wine/10 lg:left-1/2" aria-hidden="true" />
          <motion.span style={{ scaleY: scrollYProgress }} className="absolute top-0 bottom-0 left-5 w-px origin-top bg-gold lg:left-1/2" aria-hidden="true" />

          {data.items.map((item, i) => {
            const right = i % 2 === 1;
            return (
              <li key={item.year} className="relative grid gap-6 pb-16 pl-14 last:pb-0 lg:grid-cols-2 lg:gap-16 lg:pl-0">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, ease }}
                  className="absolute top-2 left-5 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-gold bg-cream lg:left-1/2"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                </motion.span>

                <motion.div
                  initial={{ opacity: 0, x: right ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.9, ease }}
                  className={`lg:text-right ${right ? "lg:order-2 lg:text-left" : ""}`}
                >
                  <p className="font-serif text-6xl leading-none text-gold italic lg:text-7xl">{item.year}</p>
                  <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] mt-4 text-wine">{item.title}</h3>
                  <p className={`mt-3 max-w-sm text-muted ${right ? "" : "lg:ml-auto"}`}>{item.text}</p>
                </motion.div>

                {/* The unclipped wrapper is observed; the inner layer carries the wipe so it can be detected while hidden. */}
                <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className={`relative aspect-[16/10] ${right ? "lg:order-1" : ""}`}>
                  <motion.div
                    variants={{ hidden: { clipPath: "inset(0 0 100% 0)" }, show: { clipPath: "inset(0 0 0% 0)" } }}
                    transition={{ duration: 1.1, delay: 0.1, ease: [0.77, 0, 0.18, 1] }}
                    className="absolute inset-0 overflow-hidden"
                  >
                    <Image src={item.image} alt="" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover transition-transform duration-[1.5s] hover:scale-105" />
                  </motion.div>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
