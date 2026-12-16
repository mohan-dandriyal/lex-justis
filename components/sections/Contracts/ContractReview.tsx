import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import ImageReveal from "@/components/ui/ImageReveal";
import Reveal from "@/components/ui/Reveal";
import type { ReviewBandData } from "@/types/section";

export default function ContractReview({ data }: { data: ReviewBandData }) {
  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <div className="grid items-center gap-12 border border-wine/10 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:p-14">
          <ImageReveal src={data.image} alt="" className="aspect-[4/3]" sizes="(min-width:1024px) 40vw, 100vw" />
          <Reveal>
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] mt-5 text-wine">
              {data.title} <span className="text-highlight">{data.highlight}</span>
            </h2>
            <p className="mt-5 text-muted">{data.description}</p>
            <ul className="mt-8 space-y-3">
              {data.points.map((p) => (
                <li key={p} className="flex items-center gap-3 font-semibold text-wine">
                  <ArrowRight className="h-4 w-4 text-gold" />
                  {p}
                </li>
              ))}
            </ul>
            <Button href={data.link.url} className="mt-10">
              {data.link.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
