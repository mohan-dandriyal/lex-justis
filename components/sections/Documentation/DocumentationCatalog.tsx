"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Clock } from "lucide-react";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import type { DocumentationCatalogData } from "@/types/section";

/** Vertical category rail + document "index cards" for the active category. */
export default function DocumentationCatalog({ data }: { data: DocumentationCatalogData }) {
  const [active, setActive] = useState(0);
  const cat = data.categories[active];

  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} />
        <div className="mt-8 grid gap-8 lg:grid-cols-[300px_1fr]">
          <div role="tablist" aria-label="Document categories" className="flex gap-3 overflow-x-auto lg:flex-col">
            {data.categories.map((c, i) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={active === i}
                aria-controls="doc-panel"
                onClick={() => setActive(i)}
                className={`relative flex shrink-0 items-center gap-4 overflow-hidden p-5 text-left transition-colors lg:p-6 ${active === i ? "bg-wine text-white" : "bg-cream text-wine hover:bg-cream-dark"}`}
              >
                <Icon name={c.icon} className={`h-6 w-6 ${active === i ? "text-gold-light" : "text-gold"}`} />
                <span className="font-serif text-2xl">{c.label}</span>
                <span className="ml-auto text-xs opacity-60">{c.documents.length}</span>
              </button>
            ))}
            <div className="relative hidden flex-1 overflow-hidden lg:block lg:min-h-[220px]">
              <AnimatePresence mode="wait">
                <motion.div key={cat.id} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Image src={cat.image} alt="" fill sizes="300px" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div id="doc-panel" role="tabpanel">
            <AnimatePresence mode="wait">
              <motion.ul key={cat.id} className="grid gap-5 sm:grid-cols-2" initial="hidden" animate="show" exit="hidden" variants={{ show: { transition: { staggerChildren: 0.07 } } }}>
                {cat.documents.map((d, i) => (
                  <motion.li
                    key={d.title}
                    variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                    className="group relative flex min-h-[220px] flex-col justify-between border border-wine/10 bg-cream p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_30px_60px_-30px_rgba(75,22,34,0.35)]"
                  >
                    <span className="absolute top-0 right-8 h-12 w-px bg-gold transition-all duration-500 group-hover:h-20" />
                    <span className="font-serif text-sm text-gold italic">No. {String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] text-wine">{d.title}</h3>
                      <p className="mt-2 text-sm text-muted">{d.text}</p>
                      <p className="mt-5 inline-flex items-center gap-2 bg-white px-3 py-1.5 text-xs font-semibold text-wine">
                        <Clock className="h-3.5 w-3.5 text-gold" /> {d.turnaround}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
