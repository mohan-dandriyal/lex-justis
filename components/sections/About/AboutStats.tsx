import Counter from "@/components/ui/Counter";
import SectionBackground from "@/components/ui/SectionBackground";
import type { AboutStatsData } from "@/types/section";

export default function AboutStats({ data }: { data: AboutStatsData }) {
  return (
    <section className="relative overflow-hidden bg-wine-deep py-16 text-white lg:py-24">
      <SectionBackground image={data.image} opacity={0.3} />
      <div className="container-site relative">
        <div className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {data.stats.map((s) => (
            <div key={s.label} className="border-l border-gold/40 px-6 lg:px-10">
              <p className="font-serif text-7xl text-white lg:text-8xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-xs tracking-[0.2em] text-gold-light uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
