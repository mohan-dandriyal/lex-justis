"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import LawyerCard from "@/components/ui/LawyerCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { ui } from "@/data/content";
import type { LawyerItem, LawyersDirectoryData } from "@/types/section";

export default function LawyersDirectory({ data, lawyers }: { data: LawyersDirectoryData; lawyers: LawyerItem[] }) {
  const [area, setArea] = useState("");
  const [query, setQuery] = useState("");
  const areas = useMemo(() => [...new Set(lawyers.flatMap((l) => l.practiceAreas))].sort(), [lawyers]);
  const q = query.trim().toLowerCase();
  const list = lawyers.filter((l) => (!area || l.practiceAreas.includes(area)) && (!q || `${l.name} ${l.role} ${l.practiceAreas.join(" ")}`.toLowerCase().includes(q)));

  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} />
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative">
              <span className="sr-only">{ui.searchPlaceholder}</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={ui.searchPlaceholder} className="field pl-11 sm:w-64" />
            </label>
            <label>
              <span className="sr-only">{data.filterLabel}</span>
              <select value={area} onChange={(e) => setArea(e.target.value)} className="field sm:w-64">
                <option value="">{`${ui.allLabel} — ${data.filterLabel}`}</option>
                {areas.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <motion.ul layout className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((l, i) => (
              <motion.li key={l.slug} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, delay: i * 0.05 }} className={i % 3 === 1 ? "lg:mt-16" : ""}>
                <LawyerCard lawyer={l} sizes="(min-width:1024px) 30vw, 50vw" />
                <ul className="mt-4 flex flex-wrap gap-2">
                  {l.practiceAreas.slice(0, 3).map((a) => (
                    <li key={a} className="bg-cream px-3 py-1 text-xs text-wine">
                      {a}
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="mt-10 text-muted">{ui.noResults}</p>}
      </div>
    </section>
  );
}
