import Image from "next/image";
import { Phone } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { HomeFaqData } from "@/types/section";

export default function   HomeFaq({ data }: { data: HomeFaqData }) {
  return (
    <section className="section-y bg-cream">
      <div className="container-site grid gap-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} />
          <Reveal delay={0.1} className="relative mt-10 aspect-[4/3] overflow-hidden">
            <Image src={data.image} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            <div className="absolute right-0 bottom-0 bg-wine p-6 text-white sm:p-8">
              <p className="font-serif text-xl md:text-2xl">{data.helpCard.title}</p>
              <p className="mt-1 text-sm text-white/60">{data.helpCard.text}</p>
              <a href={`tel:${data.helpCard.phone.replace(/[^+\d]/g, "")}`} className="mt-4 flex items-center gap-3 text-gold-light">
                <Phone className="h-4 w-4" /> {data.helpCard.phone}
              </a>
            </div>
          </Reveal>
        </div>
        <div className="lg:pt-24">
          <Accordion items={data.faqs} numbered />
          <Button href={data.link.url} variant="link" className="mt-8">
            {data.link.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
