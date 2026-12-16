import Image from "next/image";
import Icon from "@/components/ui/Icon";
import SectionBackground from "@/components/ui/SectionBackground";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { AboutValuesData } from "@/types/section";

/** Three tall image panels; the copy rises on hover. */
export default function AboutValues({ data }: { data: AboutValuesData }) {
  return (
    <section className="section-y relative overflow-hidden bg-wine text-white">
      <SectionBackground image={data.backgroundImage} tone="wine" />
      <div className="container-site relative">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} tone="light" align="center" />
        <Stagger className="mt-16 grid gap-5 md:grid-cols-3">
          {data.values.map((v, i) => (
            <StaggerItem key={v.title} className={`group relative h-[520px] overflow-hidden ${i === 1 ? "md:mt-16" : ""}`}>
              <Image src={v.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1.6s] group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-deep via-wine-deep/50 to-wine-deep/10" />
              <div className="absolute inset-x-0 bottom-0 p-8 transition-transform duration-700 group-hover:-translate-y-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold-light">
                  <Icon name={v.icon} className="h-6 w-6" />
                </span>
                <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] mt-6">{v.title}</h3>
                <p className="mt-3 max-h-0 overflow-hidden text-white/70 opacity-0 transition-all duration-700 group-hover:max-h-24 group-hover:opacity-100">{v.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
