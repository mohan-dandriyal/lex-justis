"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import SectionBackground from "@/components/ui/SectionBackground";
import SectionHeading from "@/components/ui/SectionHeading";
import type { HomeServicesData, ServiceItem } from "@/types/section";

const ease = [0.22, 1, 0.36, 1] as const;

/** Practice areas as a checkered card grid over a faded, parallax background photo. */
export default function HomeServices({ data, services }: { data: HomeServicesData; services: ServiceItem[] }) {
  return (
    <section className="section-y relative overflow-hidden bg-wine-deep text-white">
      <SectionBackground image={data.backgroundImage} opacity={0.3} />

      <div className="container-site relative">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} align="center" tone="light" />

        <ul className="mt-14 grid border-t border-l border-white/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.li
              key={s.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease }}
              className={`border-r border-b border-white/10 ${i % 2 === 0 ? "bg-white/[0.06]" : "bg-wine-deep/30"} backdrop-blur-[2px]`}
            >
              <Link href={`/legal-services/${s.slug}`} className="group relative flex h-full flex-col p-8 transition-colors duration-500 hover:bg-wine/80 lg:p-10">
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                <div className="flex items-start justify-between">
                  <Icon name={s.icon} className="h-10 w-10 text-gold-light transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.2} />
                  <span className="font-serif text-lg text-white/25 italic">{s.number}</span>
                </div>
                <h3 className="mt-8 text-3xl lg:text-[2.1rem]">{s.title}</h3>
                <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-white/70">{s.excerpt}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold-light uppercase">
                  {data.learnMore}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </span>
              </Link>
            </motion.li>
          ))}

          {/* Closing card fills the last grid cell */}
          <motion.li
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="flex flex-col justify-between border-r border-b border-white/10 bg-gold p-8 text-wine-deep sm:col-span-2 lg:col-span-1 lg:p-10"
          >
            <div>
              <p className="font-serif text-3xl lg:text-[2.1rem]">{data.cta.title}</p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-wine-deep/80">{data.cta.text}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={data.cta.link.url} variant="wine">
                {data.cta.link.label}
              </Button>
              <Button href={data.link.url} variant="link">
                {data.link.label}
              </Button>
            </div>
          </motion.li>
        </ul>
      </div>
    </section>
  );
}
