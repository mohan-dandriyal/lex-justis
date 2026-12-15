import Image from "next/image";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionBackground from "@/components/ui/SectionBackground";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ChecklistData } from "@/types/section";

export default function DocumentationChecklist({ data }: { data: ChecklistData }) {
  return (
    <section className="relative overflow-hidden bg-wine text-white">
      <SectionBackground image={data.backgroundImage} tone="wine" />
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[420px]">
          <Image src={data.image} alt="" fill sizes="50vw" className="object-cover" />
          <div className="absolute inset-0 bg-gold/30 mix-blend-multiply" />
        </div>
        <div className="px-6 py-16 sm:px-14 lg:px-20 lg:py-24">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} tone="light" />
          <ol className="mt-12 space-y-0">
            {data.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.08} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-white/10 py-5">
                <span className="font-serif text-3xl text-gold-light italic">{i + 1}.</span>
                <span>
                  <span className="block text-lg font-semibold">{item.title}</span>
                  <span className="mt-1 block text-sm text-white/60">{item.text}</span>
                </span>
              </Reveal>
            ))}
          </ol>
          <Button href={data.link.url} className="mt-10">
            {data.link.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
