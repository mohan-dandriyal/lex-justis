"use client";

import Image from "next/image";
import { Search } from "lucide-react";
import { useState } from "react";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import { ui } from "@/data/content";
import type { FaqCenterData } from "@/types/section";

/** Help centre: search across all FAQs or browse by category. */
export default function FaqCenter({ data }: { data: FaqCenterData }) {
  const [category, setCategory] = useState(data.categories[0].id);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const faqs = q
    ? data.categories.flatMap((c) => c.faqs).filter((f) => `${f.question} ${f.answer}`.toLowerCase().includes(q))
    : (data.categories.find((c) => c.id === category)?.faqs ?? []);

  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] mt-4 text-wine">
            {data.title} <span className="text-highlight">{data.highlight}</span>
          </h2>
          <label className="relative mt-10 block">
            <span className="sr-only">{ui.searchPlaceholder}</span>
            <Search className="pointer-events-none absolute top-1/2 left-6 h-5 w-5 -translate-y-1/2 text-gold" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={ui.searchPlaceholder} className="field rounded-full py-5 pl-16 text-lg shadow-[0_20px_50px_-30px_rgba(75,22,34,0.4)]" />
          </label>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[240px_1fr_300px]">
          <div role="tablist" aria-label="FAQ categories" className="flex gap-2 overflow-x-auto lg:flex-col">
            {data.categories.map((c) => (
              <button
                key={c.id}
                role="tab"
                aria-selected={!q && category === c.id}
                onClick={() => {
                  setCategory(c.id);
                  setQuery("");
                }}
                className={`flex shrink-0 items-center justify-between px-5 py-4 text-left text-sm font-semibold transition-colors ${!q && category === c.id ? "bg-wine text-white" : "bg-cream text-wine hover:bg-cream-dark"}`}
              >
                {c.label}
                <span className="ml-4 font-serif text-lg italic opacity-60">{c.faqs.length}</span>
              </button>
            ))}
          </div>

          <div>
            {faqs.length > 0 ? <Accordion key={`${category}-${q}`} items={faqs} /> : <p className="text-muted">{ui.noResults}</p>}
          </div>

          <aside className="relative overflow-hidden bg-wine p-8 text-white lg:self-start">
            <Image src={data.aside.image} alt="" fill sizes="300px" className="object-cover opacity-20" />
            <div className="relative">
              <p className="font-serif text-3xl">{data.aside.title}</p>
              <p className="mt-3 text-sm text-white/70">{data.aside.text}</p>
              <Button href={data.aside.link.url} className="mt-8 w-full">
                {data.aside.link.label}
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
