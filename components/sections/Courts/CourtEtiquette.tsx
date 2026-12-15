import ImageReveal from "@/components/ui/ImageReveal";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { CourtEtiquetteData } from "@/types/section";

export default function CourtEtiquette({ data }: { data: CourtEtiquetteData }) {
  return (
    <section className="section-y bg-cream">
      <div className="container-site grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {data.tips.map((tip, i) => (
              <Reveal as="li" key={tip} delay={i * 0.06} className="border-t-2 border-gold bg-white p-6 text-wine">
                <span className="font-serif text-2xl text-gold italic">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-2 font-semibold">{tip}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <ImageReveal src={data.image} alt="" from="right" className="aspect-[4/5]" sizes="(min-width:1024px) 45vw, 100vw" />
      </div>
    </section>
  );
}
