import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import ImageReveal from "@/components/ui/ImageReveal";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { AboutCommitmentData } from "@/types/section";

export default function AboutCommitment({ data }: { data: AboutCommitmentData }) {
  return (
    <section className="section-y bg-cream">
      <div className="container-site grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} />
          <ul className="mt-10 space-y-4">
            {data.commitments.map((c, i) => (
              <Reveal as="li" key={c} delay={i * 0.07} className="flex items-center gap-4 border-b border-wine/10 pb-4 text-wine">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-wine text-gold-light">
                  <Check className="h-4 w-4" />
                </span>
                {c}
              </Reveal>
            ))}
          </ul>
          <Button href={data.link.url} className="mt-10">
            {data.link.label}
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <ImageReveal src={data.images[0].src} alt={data.images[0].alt} className="aspect-[3/5]" sizes="25vw" />
          <ImageReveal src={data.images[1].src} alt={data.images[1].alt} from="right" className="mt-20 aspect-[3/5]" sizes="25vw" />
        </div>
      </div>
    </section>
  );
}
