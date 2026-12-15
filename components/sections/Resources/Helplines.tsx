import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { HelplineData } from "@/types/section";

export default function Helplines({ data }: { data: HelplineData }) {
  return (
    <section className="section-y bg-cream">
      <div className="container-site grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {data.lines.map((l, i) => (
            <Reveal as="li" key={l.title} delay={i * 0.08} className="flex gap-5 bg-white p-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Icon name={l.icon} />
              </span>
              <span>
                <span className="block font-serif text-2xl text-wine">{l.title}</span>
                <span className="mt-1 block text-sm text-muted">{l.text}</span>
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
