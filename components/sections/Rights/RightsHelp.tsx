import Image from "next/image";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { ui } from "@/data/content";
import type { RightsHelpData } from "@/types/section";

export default function RightsHelp({ data }: { data: RightsHelpData }) {
  return (
    <section className="relative overflow-hidden bg-gold py-16 text-white lg:py-24">
      <div className="container-site grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div className="[&_.eyebrow]:text-white [&_.text-highlight]:text-wine">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} tone="light" />
          <div className="relative mt-10 aspect-[4/3] overflow-hidden">
            <Image src={data.image} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </div>
        <ol className="space-y-5">
          {data.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.12} className="flex gap-6 bg-white p-8 text-wine">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-wine text-gold-light">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-serif text-3xl">
                  <span className="text-gold italic">{i + 1}.</span> {s.title}
                </span>
                <span className="mt-1 block text-muted">{s.text}</span>
              </span>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.4}>
            <Button href="/consultation" variant="wine">
              {ui.bookConsultation}
            </Button>
          </Reveal>
        </ol>
      </div>
    </section>
  );
}
