"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { ui } from "@/data/content";
import type { RightsExplorerData } from "@/types/section";

/** Long-form explorer with a sticky scroll-spy index. */
export default function RightsExplorer({ data }: { data: RightsExplorerData }) {
  const [active, setActive] = useState(data.groups[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    data.groups.forEach((g) => {
      const el = document.getElementById(g.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [data.groups]);

  return (
    <section className="section-y bg-cream">
      <div className="container-site">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} />
        <div className="mt-8 grid gap-12 lg:grid-cols-[280px_1fr]">
          <nav aria-label={ui.onThisPage} className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">{ui.onThisPage}</p>
            <ul className="mt-5 flex gap-2 overflow-x-auto lg:flex-col lg:gap-0 lg:border-l lg:border-wine/10">
              {data.groups.map((g) => (
                <li key={g.id} className="shrink-0">
                  <a
                    href={`#${g.id}`}
                    aria-current={active === g.id ? "location" : undefined}
                    className={`-ml-px flex items-center gap-3 border-l-2 px-4 py-3 text-sm transition-colors ${active === g.id ? "border-gold font-semibold text-wine" : "border-transparent text-muted hover:text-wine"}`}
                  >
                    <Icon name={g.icon} className="h-4 w-4 text-gold" />
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-10">
            {data.groups.map((g, i) => (
              <Reveal key={g.id} as="article">
                <div id={g.id} className="grid scroll-mt-32 overflow-hidden bg-white md:grid-cols-[0.8fr_1.2fr]">
                  <div className={`relative min-h-[240px] ${i % 2 ? "md:order-2" : ""}`}>
                    <Image src={g.image} alt="" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
                    <span className="absolute top-5 left-5 bg-wine px-4 py-2 font-serif text-xl text-gold-light italic">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="p-8 lg:p-12">
                    <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] text-wine">{g.title}</h2>
                    <p className="mt-2 text-muted">{g.summary}</p>
                    <ul className="mt-6 space-y-3">
                      {g.rights.map((r) => (
                        <li key={r} className="flex items-start gap-3 text-wine">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-gold" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
