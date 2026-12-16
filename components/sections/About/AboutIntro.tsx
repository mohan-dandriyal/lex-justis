import ImageReveal from "@/components/ui/ImageReveal";
import Reveal from "@/components/ui/Reveal";
import type { AboutIntroData } from "@/types/section";

/** Oversized typographic statement, a cinematic image and four pillars. */
export default function AboutIntro({ data }: { data: AboutIntroData }) {
  return (
    <section className="section-y bg-cream">
      <div className="container-site">
        <Reveal>
          <p className="max-w-5xl font-serif text-3xl leading-[1.15] text-wine sm:text-5xl lg:text-[4.2rem]">
            {data.statement} <span className="text-highlight">{data.highlight}</span>
          </p>
        </Reveal>
        <ImageReveal src={data.image} alt="" className="mt-16 aspect-[21/9] w-full" sizes="100vw" />
        <div className="mt-16 grid gap-10 border-t border-wine/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {data.columns.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <p className="font-serif text-lg text-gold italic">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] mt-3 text-wine">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
