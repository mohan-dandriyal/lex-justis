"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { QAItem } from "@/types/section";

interface AccordionProps {
  items: QAItem[];
  tone?: "dark" | "light";
  numbered?: boolean;
  defaultOpen?: number;
}

export default function Accordion({ items, tone = "dark", numbered = false, defaultOpen = 0 }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();
  const light = tone === "light";

  return (
    <div className={`divide-y ${light ? "divide-white/15 border-y border-white/15" : "divide-wine/10 border-y border-wine/10"}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question}>
            <h3 className="font-sans">
              <button
                type="button"
                id={`${id}-h-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center gap-5 py-6 text-left text-base font-semibold sm:text-lg ${light ? "text-white" : "text-wine"}`}
              >
                {numbered && <span className="font-serif text-xl text-gold italic">{String(i + 1).padStart(2, "0")}</span>}
                <span className="flex-1">{item.question}</span>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isOpen ? "rotate-45 border-gold bg-gold text-white" : light ? "border-white/30" : "border-wine/20"}`}>
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-p-${i}`}
                  role="region"
                  aria-labelledby={`${id}-h-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className={`pb-6 pr-14 leading-relaxed ${numbered ? "pl-11" : ""} ${light ? "text-white/70" : "text-muted"}`}>{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
