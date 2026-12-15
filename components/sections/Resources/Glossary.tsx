"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionBackground from "@/components/ui/SectionBackground";
import { ui } from "@/data/content";
import type { GlossaryData } from "@/types/section";

/** Searchable A–Z glossary with letter jump links. */
export default function Glossary({ data }: { data: GlossaryData }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const terms = [...data.terms].sort((a, b) => a.term.localeCompare(b.term)).filter((t) => !q || `${t.term} ${t.definition}`.toLowerCase().includes(q));
  const letters = [...new Set(terms.map((t) => t.term[0].toUpperCase()))];

  return (
    <section id="glossary" className="section-y relative overflow-hidden bg-wine text-white">
      <SectionBackground image={data.backgroundImage} tone="wine" />
      <div className="container-site relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} tone="light" />
          <label className="relative">
            <span className="sr-only">{ui.searchPlaceholder}</span>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-white/40" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={ui.searchPlaceholder} className="field field-dark pl-11 lg:w-80" />
          </label>
        </div>
        <nav aria-label="Glossary letters" className="mt-10 flex flex-wrap gap-2">
          {letters.map((l) => (
            <a key={l} href={`#glossary-${l}`} className="flex h-10 w-10 items-center justify-center border border-white/15 font-serif text-xl transition-colors hover:border-gold hover:bg-gold">
              {l}
            </a>
          ))}
        </nav>
        <dl className="mt-12 grid gap-x-16 md:grid-cols-2">
          {terms.map((t, i) => {
            const letter = t.term[0].toUpperCase();
            const first = i === 0 || terms[i - 1].term[0].toUpperCase() !== letter;
            return (
              <div key={t.term} id={first ? `glossary-${letter}` : undefined} className="scroll-mt-32 border-b border-white/10 py-6">
                <dt className="font-serif text-3xl text-gold-light">{t.term}</dt>
                <dd className="mt-2 text-white/70">{t.definition}</dd>
              </div>
            );
          })}
        </dl>
        {terms.length === 0 && <p className="mt-8 text-white/60">{ui.noResults}</p>}
      </div>
    </section>
  );
}
