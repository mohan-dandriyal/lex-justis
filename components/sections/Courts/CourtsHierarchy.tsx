"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import type { CourtsHierarchyData } from "@/types/section";

const widths = ["lg:w-[55%]", "lg:w-[70%]", "lg:w-[85%]", "lg:w-full"];
const tones = ["bg-wine text-white", "bg-wine-soft text-white", "bg-cream-dark text-wine", "bg-cream text-wine"];

/** Stepped pyramid: each tier widens as it descends. */
export default function CourtsHierarchy({ data }: { data: CourtsHierarchyData }) {
  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} align="center" />
        <ol className="mt-16 flex flex-col items-center gap-3">
          {data.tiers.map((t, i) => {
            const dark = i < 2;
            return (
              <motion.li
                key={t.title}
                initial={{ opacity: 0, scaleX: 0.6 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className={`w-full ${widths[i] ?? "lg:w-full"} ${tones[i] ?? tones[3]}`}
              >
                <div className="grid items-center gap-4 p-6 md:grid-cols-[120px_1fr_auto] md:p-8">
                  <span className={`text-xs font-bold tracking-[0.2em] uppercase ${dark ? "text-gold-light" : "text-gold"}`}>{t.level}</span>
                  <div>
                    <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere]">{t.title}</h3>
                    <p className={`mt-1 text-sm ${dark ? "text-white/65" : "text-muted"}`}>{t.text}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {t.examples.map((e) => (
                      <li key={e} className={`px-3 py-1 text-xs ${dark ? "bg-white/10" : "bg-white"}`}>
                        {e}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
