"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import { ui } from "@/data/content";
import type { ContractsLibraryData } from "@/types/section";

/** Filterable library rendered as horizontal "file folder" rows. */
export default function ContractsLibrary({ data }: { data: ContractsLibraryData }) {
  const [filter, setFilter] = useState<string>(ui.allLabel);
  const list = filter === ui.allLabel ? data.contracts : data.contracts.filter((c) => c.type === filter);

  return (
    <section className="section-y bg-cream">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} />
          <div role="group" aria-label="Filter contracts" className="flex flex-wrap gap-6 border-b border-wine/15">
            {[ui.allLabel, ...data.filters].map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`relative pb-3 text-sm font-semibold transition-colors ${filter === f ? "text-wine" : "text-muted hover:text-wine"}`}>
                {f}
                {filter === f && <motion.span layoutId="contract-filter" className="absolute inset-x-0 -bottom-px h-0.5 bg-gold" />}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-12 divide-y divide-wine/10 border-y border-wine/10">
          <AnimatePresence initial={false}>
            {list.map((c) => (
              <motion.li key={c.title} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
                <div className="group grid grid-cols-[auto_1fr] items-center gap-6 py-7 transition-colors hover:bg-white sm:grid-cols-[auto_1fr_1fr_auto] sm:px-6">
                  <span className="flex h-14 w-14 items-center justify-center bg-white text-gold transition-colors group-hover:bg-wine group-hover:text-gold-light">
                    <Icon name={c.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] text-wine">{c.title}</h3>
                  <p className="col-span-2 text-sm text-muted sm:col-span-1">{c.text}</p>
                  <span className="hidden text-xs font-bold tracking-[0.18em] text-gold uppercase sm:block">{c.type}</span>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  );
}
