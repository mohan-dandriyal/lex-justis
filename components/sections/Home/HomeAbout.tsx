import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import ImageReveal from "@/components/ui/ImageReveal";
import Reveal from "@/components/ui/Reveal";
import type { HomeAboutData } from "@/types/section";

export default function HomeAbout({ data }: { data: HomeAboutData }) {
  const [main, secondary] = data.images;
  return (
    <section id="home-about" className="section-y relative overflow-hidden bg-cream">
      <div className="container-site grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Overlapping image composition with a rotating ring badge */}
        <div className="relative pb-24 sm:pr-16">
          <ImageReveal src={main.src} alt={main.alt} className="aspect-[4/5] w-[85%]" sizes="(min-width:1024px) 40vw, 85vw" />
          <ImageReveal src={secondary.src} alt={secondary.alt} from="left" className="absolute right-0 bottom-0 aspect-square w-[52%] border-[10px] border-cream" sizes="(min-width:1024px) 22vw, 50vw" />
          <div className="absolute top-[40%] left-[62%] hidden h-36 w-36 -translate-x-1/2 items-center justify-center rounded-full bg-wine text-center text-white shadow-2xl sm:flex">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
              <defs>
                <path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text className="fill-gold-light text-[13px] tracking-[0.2em]">
                <textPath href="#ring">{data.badge.ring}</textPath>
              </text>
            </svg>
            <span>
              <span className="block font-serif text-3xl">{data.badge.value}</span>
              <span className="block text-[0.6rem] tracking-widest text-white/60 uppercase">{data.badge.label}</span>
            </span>
          </div>
        </div>

        <div>
          <Reveal>
            <span className="eyebrow">{data.eyebrow}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-5 text-4xl text-wine sm:text-5xl lg:text-6xl">
              {data.title} <span className="text-highlight">{data.highlight}</span>
            </h2>
          </Reveal>
          {data.paragraphs.map((p, i) => (
            <Reveal key={p} delay={0.15 + i * 0.05}>
              <p className={`mt-6 leading-relaxed text-muted ${i === 0 ? "text-lg text-ink" : ""}`}>{p}</p>
            </Reveal>
          ))}
          <ul className="mt-10 grid gap-x-8 gap-y-4 border-t border-wine/10 pt-8 sm:grid-cols-2">
            {data.points.map((point, i) => (
              <Reveal as="li" key={point} delay={0.2 + i * 0.06} className="flex items-center gap-3 text-sm font-semibold text-wine">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {point}
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.3} className="mt-10">
            <Button href={data.link.url} variant="wine">
              {data.link.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
