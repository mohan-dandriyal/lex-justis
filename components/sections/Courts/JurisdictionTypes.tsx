import Icon from "@/components/ui/Icon";
import SectionBackground from "@/components/ui/SectionBackground";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { JurisdictionTypesData } from "@/types/section";

export default function JurisdictionTypes({ data }: { data: JurisdictionTypesData }) {
  return (
    <section className="relative overflow-hidden bg-wine-deep py-16 text-white lg:py-24">
      <SectionBackground image={data.image} opacity={0.3} />
      <div className="container-site relative">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} tone="light" />
        <Stagger className="mt-8 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {data.types.map((t) => (
            <StaggerItem key={t.title} className="group bg-wine-deep/85 p-8 backdrop-blur transition-colors duration-500 hover:bg-gold lg:min-h-[300px]">
              <Icon name={t.icon} className="h-8 w-8 text-gold-light group-hover:text-white" />
              <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] mt-16">{t.title}</h3>
              <p className="mt-3 text-sm text-white/65 group-hover:text-white/90">{t.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
