import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ServicesAudienceData } from "@/types/section";

export default function ServicesAudience({ data }: { data: ServicesAudienceData }) {
  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} />
        <div className="mt-8 grid gap-px bg-wine/10 lg:grid-cols-2">
          {data.audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.15} className="grid bg-white sm:grid-cols-2">
              <div className={`relative min-h-[280px] ${i === 1 ? "sm:order-2" : ""}`}>
                <Image src={a.image} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-center p-8 lg:p-10">
                <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] text-wine">{a.title}</h3>
                <p className="mt-3 text-sm text-muted">{a.text}</p>
                <ul className="mt-6 space-y-2">
                  {a.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm font-semibold text-wine">
                      <span className="h-px w-6 bg-gold" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
