"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import { ui } from "@/data/content";
import type { ServiceItem, ServicesHubData } from "@/types/section";

/** Filterable practice-area gallery with large image cards. */
export default function ServicesHub({ data, services }: { data: ServicesHubData; services: ServiceItem[] }) {
  const [filter, setFilter] = useState<string>(ui.allLabel);
  const filters = [ui.allLabel, ...data.categories];
  const list = filter === ui.allLabel ? services : services.filter((s) => s.category === filter);

  return (
    <section className="section-y bg-cream">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} />
          <div role="group" aria-label="Filter services" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`px-5 py-2.5 text-sm font-semibold transition-colors ${filter === f ? "bg-wine text-white" : "border border-wine/15 text-wine hover:border-wine"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((s, i) => (
              <motion.li key={s.slug} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, delay: i * 0.03 }} className={i % 5 === 0 ? "lg:row-span-2" : ""}>
                <Link href={`/legal-services/${s.slug}`} className={`group relative flex h-full flex-col justify-end overflow-hidden p-8 text-white ${i % 5 === 0 ? "min-h-[420px] lg:min-h-[660px]" : "min-h-[320px]"}`}>
                  <Image src={s.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-wine-deep via-wine-deep/50 to-wine-deep/5 transition-colors duration-500 group-hover:from-wine group-hover:via-wine/70" />
                  <span className="absolute top-6 left-8 font-serif text-xl text-gold-light italic">{s.number}</span>
                  <span className="absolute top-6 right-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                  <span className="relative flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-gold-light uppercase">
                    <Icon name={s.icon} className="h-4 w-4" />
                    {s.category}
                  </span>
                  <span className="relative mt-3 font-serif text-4xl">{s.title}</span>
                  <span className="relative mt-2 text-sm text-white/70">{s.excerpt}</span>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
