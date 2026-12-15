"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import type { HomeRightsData } from "@/types/section";

/** Tabbed explorer: choose a situation on the left, see the rights on the right. */
export default function HomeRights({ data }: { data: HomeRightsData }) {
  const [active, setActive] = useState(0);
  const group = data.groups[active];

  return (
    <section className="section-y bg-cream-dark/50">
      <div className="container-site grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} />
          <div role="tablist" aria-label="Rights categories" className="mt-10 flex flex-col">
            {data.groups.map((g, i) => (
              <button
                key={g.id}
                role="tab"
                id={`rights-tab-${g.id}`}
                aria-selected={active === i}
                aria-controls="rights-panel"
                onClick={() => setActive(i)}
                className={`group flex items-center gap-5 border-b py-5 text-left transition-colors ${active === i ? "border-gold" : "border-wine/10 hover:border-wine/30"}`}
              >
                <span className={`flex h-12 w-12 items-center justify-center transition-colors ${active === i ? "bg-gold text-white" : "bg-white text-gold"}`}>
                  <Icon name={g.icon} />
                </span>
                <span className={`font-serif text-2xl transition-colors sm:text-3xl ${active === i ? "text-wine" : "text-wine/50 group-hover:text-wine"}`}>{g.title}</span>
              </button>
            ))}
          </div>
          <Button href={data.link.url} variant="wine" className="mt-10">
            {data.link.label}
          </Button>
        </div>

        <div id="rights-panel" role="tabpanel" aria-labelledby={`rights-tab-${group.id}`} className="relative min-h-[560px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div key={group.id} className="absolute inset-0" initial={{ clipPath: "inset(0 0 0 100%)" }} animate={{ clipPath: "inset(0 0 0 0%)" }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1] }}>
              <Image src={group.image} alt="" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-wine via-wine/50 to-transparent" />
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }} className="absolute inset-x-6 bottom-6 bg-white p-8 sm:inset-x-10 sm:bottom-10 lg:p-10">
                <p className="text-sm text-muted">{group.summary}</p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {group.rights.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-sm font-medium text-wine">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      {r}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
