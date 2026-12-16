import Image from "next/image";
import Counter from "@/components/ui/Counter";
import Icon from "@/components/ui/Icon";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { HomeWhyData } from "@/types/section";

/** Bento grid: image + quote, four principles and a stats tile. */
export default function HomeWhy({ data }: { data: HomeWhyData }) {
  return (
    <section className="section-y bg-cream">
      <div className="container-site">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} align="center" />
        <Stagger className="mt-16 grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StaggerItem className="group relative overflow-hidden md:col-span-2 lg:row-span-2">
            <Image src={data.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.5s] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-wine via-wine/30 to-transparent" />
            <blockquote className="absolute inset-x-0 bottom-0 p-8 text-white lg:p-12">
              <p className="font-serif text-xl md:text-3xl leading-tight italic lg:text-4xl">“{data.quote.text}”</p>
              <footer className="mt-4 text-xs tracking-[0.2em] text-gold-light uppercase">— {data.quote.author}</footer>
            </blockquote>
          </StaggerItem>

          {data.features.map((f, i) => (
            <StaggerItem key={f.title} className={`group flex flex-col justify-between p-8 transition-colors duration-500 ${i === 1 ? "bg-gold text-white" : "bg-white hover:bg-wine hover:text-white"}`}>
              <Icon name={f.icon} className={`h-9 w-9 ${i === 1 ? "text-white" : "text-gold"}`} strokeWidth={1.25} />
              <div>
                <h3 className="mt-8 text-xl">{f.title}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${i === 1 ? "text-white/80" : "text-muted group-hover:text-white/70"}`}>{f.text}</p>
              </div>
            </StaggerItem>
          ))}

          <StaggerItem className="flex flex-col justify-between bg-wine p-8 text-white md:col-span-2 lg:col-span-4 lg:flex-row lg:items-center lg:p-12">
            <ul className="grid flex-1 grid-cols-3 gap-6">
              {data.stats.map((s) => (
                <li key={s.label} className="border-l border-white/15 pl-6">
                  <p className="font-serif text-5xl text-gold-light lg:text-7xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-xs tracking-wider text-white/60 uppercase">{s.label}</p>
                </li>
              ))}
            </ul>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
