"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionBackground from "@/components/ui/SectionBackground";
import type { NoticeAnatomyData } from "@/types/section";

/** Interactive "paper" mock-up: hovering a part highlights the matching line. */
export default function NoticeAnatomy({ data }: { data: NoticeAnatomyData }) {
  const [active, setActive] = useState(0);
  // Map each part (A–D) to the sheet lines it describes.
  const lineFor = [[0, 1], [2], [3], [4, 5]];

  return (
    <section className="section-y relative overflow-hidden bg-wine-deep text-white">
      <SectionBackground image={data.backgroundImage} />
      <div className="container-site relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} tone="light" />
          <ul className="mt-12 space-y-3">
            {data.parts.map((p, i) => (
              <li key={p.label}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  className={`flex w-full items-start gap-5 p-5 text-left transition-colors ${active === i ? "bg-white/10" : "hover:bg-white/5"}`}
                >
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-serif text-xl ${active === i ? "bg-gold text-white" : "border border-white/20 text-gold-light"}`}>{p.label}</span>
                  <span>
                    <span className="block font-serif text-2xl">{p.title}</span>
                    <span className="mt-1 block text-sm text-white/60">{p.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <motion.div initial={{ rotate: -4, opacity: 0, y: 40 }} whileInView={{ rotate: -2, opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }} className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 translate-x-4 translate-y-4 bg-gold/30" aria-hidden="true" />
          <div className="relative bg-cream p-8 text-wine shadow-2xl sm:p-12">
            <p className="border-b-2 border-wine pb-4 text-center text-xs font-bold tracking-[0.3em]">{data.sheet.heading}</p>
            <ul className="mt-8 space-y-5 font-serif text-lg">
              {data.sheet.lines.map((line, i) => (
                <li key={line} className={`relative px-3 py-2 transition-colors duration-500 ${lineFor[active]?.includes(i) ? "bg-gold/20" : ""}`}>
                  {lineFor[active]?.includes(i) && <motion.span layoutId="notice-marker" className="absolute top-0 -left-3 h-full w-1 bg-gold" />}
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-10 h-px w-32 bg-wine/30" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
