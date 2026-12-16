import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionBackground from "@/components/ui/SectionBackground";
import type { TestimonialsCtaData } from "@/types/section";

/** Dark closing band inviting past clients to share feedback. */
export default function TestimonialsCta({ data }: { data: TestimonialsCtaData }) {
  return (
    <section className="relative overflow-hidden bg-wine-deep py-16 text-white lg:py-24">
      <SectionBackground image={data.backgroundImage} opacity={0.3} />
      <div className="container-site relative text-center">
        <Reveal>
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] mx-auto mt-6 max-w-3xl">
            {data.title} <span className="text-highlight text-gold-light">{data.highlight}</span>
          </h2>
          {data.description && <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">{data.description}</p>}
        </Reveal>
        <Reveal delay={0.15}>
          <ul className="mt-10 flex flex-wrap justify-center gap-x-10 gap-y-4">
            {data.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm text-white/80">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-gold text-gold-light">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button href={data.primary.url}>{data.primary.label}</Button>
            <Button href={data.secondary.url} variant="outline-light">
              {data.secondary.label}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
