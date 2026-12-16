import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import BackToTop from "@/components/ui/BackToTop";
import Button from "@/components/ui/Button";
import Reveal, { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionBackground from "@/components/ui/SectionBackground";
import SocialIcon from "@/components/ui/SocialIcon";
import type { FooterData } from "@/types/section";

export default function Footer({ data }: { data: FooterData }) {
  const contactCards = [
    { icon: Phone, label: data.contactLabels.phone, text: data.contact.phone, href: `tel:${data.contact.phone.replace(/[^+\d]/g, "")}` },
    { icon: Mail, label: data.contactLabels.email, text: data.contact.email, href: `mailto:${data.contact.email}` },
    { icon: MapPin, label: data.contactLabels.address, text: data.contact.address },
    { icon: Clock, label: data.contactLabels.hours, text: data.contact.hours },
  ];

  return (
    <footer className="relative overflow-hidden bg-wine-deep text-white">
      <SectionBackground image={data.backgroundImage} opacity={0.2} />
      {/* Arched CTA */}
      <div className="container-site relative pt-14 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <span className="eyebrow">{data.ctaBand.eyebrow}</span>
            <p className="mt-6 max-w-3xl font-serif text-2xl leading-[1.1] md:text-5xl lg:text-6xl">
              {data.ctaBand.title} <span className="text-highlight text-gold-light">{data.ctaBand.highlight}</span>
            </p>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-wrap gap-4">
            <Button href={data.ctaBand.primary.url}>{data.ctaBand.primary.label}</Button>
            <Button href={data.ctaBand.secondary.url} variant="outline-light">
              {data.ctaBand.secondary.label}
            </Button>
          </Reveal>
        </div>

        {/* Contact cards */}
        <Stagger as="ul" className="mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map(({ icon: CardIcon, label, text, href }) => (
            <StaggerItem as="li" key={label} className="group relative bg-wine-deep p-6 transition-colors hover:bg-wine">
              <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold-light">
                  <CardIcon className="h-4 w-4" />
                </span>
                {href && <ArrowUpRight className="h-4 w-4 text-white/30 transition-colors group-hover:text-gold-light" aria-hidden="true" />}
              </div>
              <p className="mt-4 text-[0.65rem] font-semibold tracking-[0.25em] text-gold uppercase">{label}</p>
              {href ? (
                <a href={href} className="mt-2 block break-words text-[0.95rem] text-white/85 after:absolute after:inset-0 hover:text-white">
                  {text}
                </a>
              ) : (
                <p className="mt-2 text-[0.95rem] text-white/85">{text}</p>
              )}
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      {/* Brand + link columns */}
      <div className="container-site relative grid gap-10 py-12 lg:grid-cols-[1.3fr_2fr] lg:py-14">
        <div>
          <Link href="/" aria-label="LexJustishome" className="inline-block relative left-[-4%]">
            <Image src={data.logo} alt={data.logoAlt} width={2170} height={823} className="h-18 w-auto" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">{data.description}</p>
          <ul className="mt-8 flex gap-2">
            {data.socials.map((s) => (
              <li key={s.platform}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/70 transition-all hover:-translate-y-1 hover:bg-gold hover:text-white">
                  <SocialIcon platform={s.platform} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {data.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="font-serif text-xl text-gold-light italic">{col.title}</p>
              <ul className="mt-5 space-y-3 border-l border-white/10 pl-5">
                {col.links.map((l) => (
                  <li key={l.url}>
                    <Link href={l.url} className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white">
                      <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-3" aria-hidden="true" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* <div className="container-site relative">
        <p className="max-w-4xl border-t border-white/10 py-6 text-xs leading-relaxed text-white/45">{data.disclaimer}</p>
      </div> */}

      {/* Bottom bar */}
      <div className="relative border-t border-white/10 bg-black/20">
        <div className="container-site flex flex-col gap-5 py-5 text-xs text-white/55 lg:flex-row lg:items-center lg:justify-between">
          <p>
            {data.copyright}{" "}
            <span className="whitespace-nowrap">
              {data.poweredBy.prefix}{" "}
              <a href={data.poweredBy.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold-light underline-offset-4 hover:text-white hover:underline">
                {data.poweredBy.label}
              </a>
            </span>
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {data.bottomLinks.map((l) => (
              <li key={l.url}>
                <Link href={l.url} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <BackToTop label={data.backToTop} />
        </div>
      </div>
    </footer>
  );
}
