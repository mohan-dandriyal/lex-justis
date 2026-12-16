import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { NoticeTypesData } from "@/types/section";

/** Editorial two-column list with large index numbers. */
export default function NoticeTypes({ data }: { data: NoticeTypesData }) {
  return (
    <section className="section-y bg-cream">
      <div className="container-site grid gap-16 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} />
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {data.types.map((t, i) => (
            <Reveal as="li" key={t.title} delay={(i % 2) * 0.1} className="group border-t border-wine/15 py-8">
              <div className="flex items-start justify-between">
                <span className="font-serif text-6xl leading-none text-wine/15 transition-colors group-hover:text-gold">{String(i + 1).padStart(2, "0")}</span>
                <Icon name={t.icon} className="h-6 w-6 text-gold" />
              </div>
              <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] mt-6 text-wine">{t.title}</h3>
              <p className="mt-2 text-sm text-muted">{t.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
