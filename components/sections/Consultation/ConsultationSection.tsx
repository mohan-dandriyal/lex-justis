import Image from "next/image";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import StepForm from "@/components/ui/StepForm";
import type { ConsultationIntroData, StepFormData } from "@/types/section";

/** Expectations column beside the three-step consultation form. */
export default function ConsultationSection({ data, form }: { data: ConsultationIntroData; form: StepFormData }) {
  return (
    <section className="section-y bg-cream-dark/60">
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Reveal>
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] mt-5 text-wine">
              {data.title} <span className="text-highlight">{data.highlight}</span>
            </h2>
          </Reveal>
          <div className="relative mt-10 aspect-[4/3] overflow-hidden">
            <Image src={data.image} alt="" fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" />
          </div>
          <ul className="mt-10 space-y-6">
            {data.expectations.map((e, i) => (
              <Reveal as="li" key={e.title} delay={i * 0.1} className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-wine text-gold-light">
                  <Icon name={e.icon} />
                </span>
                <span>
                  <span className="block font-serif text-2xl text-wine">{e.title}</span>
                  <span className="text-sm text-muted">{e.text}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <StepForm data={form} />
        </div>
      </div>
    </section>
  );
}
