"use client";

import Image from "next/image";
import Link from "next/link";
import { GraduationCap } from "lucide-react";
import EnquiryForm from "@/components/ui/EnquiryForm";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { common } from "@/data/content";
import type { LawyerDetailSettings, LawyerItem } from "@/types/section";

interface Props {
  lawyer: LawyerItem;
  settings: LawyerDetailSettings;
  others: LawyerItem[];
}

export default function LawyerProfile({ lawyer, settings, others }: Props) {
  const facts = [
    { label: settings.experienceLabel, value: lawyer.experience },
    { label: settings.languagesLabel, value: lawyer.languages.join(", ") },
    { label: settings.locationLabel, value: lawyer.location },
    { label: settings.availabilityLabel, value: lawyer.availability },
  ];

  return (
    <>
      <section className="bg-cream pb-16">
        <div className="container-site">
          <dl className="relative z-10 -mt-px grid grid-cols-2 gap-px bg-wine/10 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-white p-6 text-wine">
                <dt className="text-[0.65rem] font-bold tracking-[0.18em] text-gold uppercase">{f.label}</dt>
                <dd className="mt-2 text-sm font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="container-site mt-12 grid gap-12 lg:grid-cols-[1fr_400px]">
          <div className="space-y-16">
            <Reveal className="space-y-5 text-lg leading-relaxed text-ink">
              {lawyer.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Reveal>

            <Reveal>
              <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] text-wine">{settings.practiceLabel}</h2>
              <ul className="mt-6 flex flex-wrap gap-3">
                {lawyer.practiceAreas.map((a) => (
                  <li key={a} className="border border-wine/15 px-5 py-2.5 text-sm font-semibold text-wine">
                    {a}
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 font-sans text-sm font-bold tracking-[0.18em] text-gold uppercase">{settings.focusTitle}</h3>
              <ol className="mt-4 grid gap-3 sm:grid-cols-2">
                {lawyer.focus.map((f, i) => (
                  <li key={f} className="flex items-center gap-4 bg-white p-5 text-wine">
                    <span className="font-serif text-2xl text-gold italic">{i + 1}</span>
                    {f}
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal>
              <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] text-wine">{settings.approachTitle}</h2>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {lawyer.approach.map((a) => (
                  <div key={a.title} className="bg-wine p-7 text-white">
                    <Icon name={a.icon} className="h-7 w-7 text-gold-light" />
                    <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] mt-6">{a.title}</h3>
                    <p className="mt-2 text-sm text-white/65">{a.text}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] text-wine">{settings.educationTitle}</h2>
              <ul className="mt-6 divide-y divide-wine/10 border-y border-wine/10">
                {lawyer.education.map((e) => (
                  <li key={e.title} className="flex items-start gap-4 py-5">
                    <GraduationCap className="mt-1 h-5 w-5 text-gold" />
                    <span>
                      <span className="block font-semibold text-wine">{e.title}</span>
                      <span className="text-sm text-muted">{e.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <div className="bg-white p-8">
              <EnquiryForm data={{ ...common.Forms.lawyer, title: settings.enquiryTitle }} compact />
            </div>
            <div className="bg-wine p-8 text-white">
              <p className="eyebrow">{settings.otherTitle}</p>
              <ul className="mt-6 space-y-4">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/lawyers/${o.slug}`} className="group flex items-center gap-4">
                      <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
                        <Image src={o.image} alt="" fill sizes="56px" className="object-cover" />
                      </span>
                      <span>
                        <span className="block font-serif text-xl group-hover:text-gold-light">{o.name}</span>
                        <span className="text-xs text-white/55">{o.role}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
