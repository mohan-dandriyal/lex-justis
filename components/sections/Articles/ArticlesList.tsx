"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import { useState } from "react";
import { ui } from "@/data/content";
import { formatDate } from "@/lib/format";
import type { ArticleItem, ArticlesListData } from "@/types/section";

/** Featured lead story followed by a filterable, searchable masonry-style list. */
export default function ArticlesList({ data, articles }: { data: ArticlesListData; articles: ArticleItem[] }) {
  const [category, setCategory] = useState<string>(ui.allLabel);
  const [query, setQuery] = useState("");
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const categories = [ui.allLabel, ...new Set(articles.map((a) => a.category))];
  const q = query.trim().toLowerCase();
  const list = articles.filter((a) => a.slug !== featured.slug && (category === ui.allLabel || a.category === category) && (!q || `${a.title} ${a.excerpt} ${a.tags.join(" ")}`.toLowerCase().includes(q)));

  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <Link href={`/articles/${featured.slug}`} className="group grid overflow-hidden bg-wine text-white lg:grid-cols-[1.3fr_1fr]">
          <div className="relative min-h-[320px] overflow-hidden lg:min-h-[520px]">
            <Image src={featured.image} alt="" fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
          </div>
          <div className="flex flex-col justify-between gap-10 p-8 lg:p-14">
            <span className="self-start bg-gold px-4 py-2 text-xs font-bold tracking-[0.2em] uppercase">{data.featuredLabel}</span>
            <div>
              <p className="text-xs tracking-widest text-white/60 uppercase">
                {featured.category} · {formatDate(featured.date)} · {featured.readTime} {ui.minRead}
              </p>
              <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] mt-4 transition-colors group-hover:text-gold-light">{featured.title}</h2>
              <p className="mt-5 text-white/70">{featured.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-gold-light">
                {ui.readMore} <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </Link>

        <div className="mt-20 flex flex-col justify-between gap-6 border-b border-wine/10 pb-6 lg:flex-row lg:items-end">
          <div>
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] mt-4 text-wine">
              {data.title} <span className="text-highlight">{data.highlight}</span>
            </h2>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div role="group" aria-label="Filter articles" className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${category === c ? "bg-gold text-white" : "bg-cream text-wine hover:bg-cream-dark"}`}>
                  {c}
                </button>
              ))}
            </div>
            <label className="relative">
              <span className="sr-only">{ui.searchPlaceholder}</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted" />
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={ui.searchPlaceholder} className="field pl-11 sm:w-56" />
            </label>
          </div>
        </div>

        <motion.ul layout className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((a, i) => (
              <motion.li key={a.slug} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, delay: i * 0.05 }}>
                <Link href={`/articles/${a.slug}`} className="group block">
                  <div className={`relative overflow-hidden ${i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                    <Image src={a.image} alt="" fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
                  </div>
                  <p className="mt-5 flex items-center gap-3 text-xs tracking-widest text-muted uppercase">
                    <span className="font-bold text-gold">{a.category}</span>
                    <span className="h-px w-6 bg-wine/20" />
                    {formatDate(a.date)}
                  </p>
                  <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] mt-3 text-wine transition-colors group-hover:text-gold">{a.title}</h3>
                  <p className="mt-2 text-sm text-muted">{a.excerpt}</p>
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && <p className="mt-10 text-muted">{ui.noResults}</p>}
      </div>
    </section>
  );
}
