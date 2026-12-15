import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ImageReveal from "@/components/ui/ImageReveal";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { AwardsValuesData } from "@/types/section";

/** Framed image beside the principles recognition is measured against. */
export default function AwardsValues({ data }: { data: AwardsValuesData }) {
  return (
    <section className="section-y bg-white">
      <div className="container-site grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="relative">
          <div className="absolute -top-5 -left-5 h-2/3 w-2/3 border border-gold/50" aria-hidden="true" />
          <ImageReveal src={data.image} alt="" className="relative aspect-[4/5]" sizes="(min-width:1024px) 45vw, 100vw" />
        </div>

        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} />
          <ul className="mt-10 divide-y divide-wine/10 border-y border-wine/10">
            {data.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 0.1} className="group flex gap-6 py-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-cream text-gold-dark transition-colors duration-300 group-hover:bg-wine group-hover:text-gold-light">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-serif text-2xl text-wine">{item.title}</span>
                  <span className="mt-1 block text-muted">{item.text}</span>
                </span>
              </Reveal>
            ))}
          </ul>
          <Button href={data.link.url} variant="wine" className="mt-10">
            {data.link.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
