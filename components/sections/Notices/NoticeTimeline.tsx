"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import type { NoticeTimelineData } from "@/types/section";

/** Zig-zag vertical timeline centred on the page. */
export default function NoticeTimeline({ data }: { data: NoticeTimelineData }) {
  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} align="center" />
        <ol className="relative mx-auto mt-16 max-w-4xl">
          <span className="absolute top-0 bottom-0 left-5 w-px bg-wine/10 md:left-1/2" aria-hidden="true" />
          {data.steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7 }}
              className={`relative mb-10 pl-16 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-14" : "md:pr-14 md:text-right"}`}
            >
              <span className={`absolute top-1 left-0 flex h-10 w-10 items-center justify-center rounded-full bg-wine font-serif text-gold-light md:left-auto ${i % 2 ? "md:-left-5" : "md:-right-5"}`}>{i + 1}</span>
              <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] text-wine">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </motion.li>
          ))}
        </ol>
        <div className="relative mt-16 overflow-hidden">
          <Image src={data.image} alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-wine/85" />
          <p className="relative flex flex-col items-start gap-5 p-10 font-serif text-3xl text-white sm:flex-row sm:items-center lg:p-16 lg:text-4xl">
            <Megaphone className="h-10 w-10 shrink-0 text-gold-light" strokeWidth={1.25} />
            {data.note}
          </p>
        </div>
      </div>
    </section>
  );
}
