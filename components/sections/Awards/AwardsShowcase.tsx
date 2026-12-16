import Icon from "@/components/ui/Icon";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionBackground from "@/components/ui/SectionBackground";
import SectionHeading from "@/components/ui/SectionHeading";
import type { AwardsShowcaseData } from "@/types/section";

/** Dark grid of recognition cards: outlined year, gold medallion icon, title and issuer. */
export default function AwardsShowcase({ data }: { data: AwardsShowcaseData }) {
  return (
    <section className="section-y relative overflow-hidden bg-wine-deep text-white">
      <SectionBackground image={data.backgroundImage} opacity={0.3} />
      <div className="container-site relative">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} align="center" tone="light" />

        <Stagger as="ul" className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((a) => (
            <StaggerItem as="li" key={a.title} className="group relative overflow-hidden border border-white/10 bg-white/[0.04] p-8 backdrop-blur-[2px] transition-colors duration-500 hover:border-gold/60 hover:bg-wine/70 lg:p-10">
              <p
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -right-2 font-serif text-[7rem] leading-none text-transparent italic transition-transform duration-700 group-hover:-translate-x-2"
                style={{ WebkitTextStroke: "1px rgb(217 182 119 / 0.25)" }}
              >
                {a.year}
              </p>
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 text-gold-light transition-colors duration-500 group-hover:bg-gold group-hover:text-white">
                <span className="absolute -inset-2 rounded-full border border-dashed border-gold/25 transition-transform duration-[1.5s] group-hover:rotate-90" aria-hidden="true" />
                <Icon name={a.icon} className="h-7 w-7" strokeWidth={1.3} />
              </span>
              <p className="relative mt-8 text-xs font-semibold tracking-[0.25em] text-gold uppercase">
                {a.year} · {data.sampleLabel}
              </p>
              <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] relative mt-3">{a.title}</h3>
              <p className="relative mt-2 font-serif text-lg text-gold-light/80 italic">{a.issuer}</p>
              <p className="relative mt-5 text-sm leading-relaxed text-white/65">{a.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
