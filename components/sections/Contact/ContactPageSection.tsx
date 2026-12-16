import Image from "next/image";
import { MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import EnquiryForm from "@/components/ui/EnquiryForm";
import Icon from "@/components/ui/Icon";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { common } from "@/data/content";
import type { ContactPageData } from "@/types/section";

/** Contact detail strip overlapping the banner, then form + office panel. */
export default function ContactPageSection({ data }: { data: ContactPageData }) {
  return (
    <section className="bg-cream pb-16">
      <div className="container-site relative -mt-16 lg:-mt-20">
        <Stagger className="grid gap-px bg-wine/10 shadow-[0_40px_80px_-40px_rgba(75,22,34,0.5)] sm:grid-cols-2 lg:grid-cols-4">
          {data.details.map((d) => (
            <StaggerItem key={d.title} className="group bg-white p-8 transition-colors hover:bg-wine">
              <Icon name={d.icon} className="h-7 w-7 text-gold" />
              <p className="mt-6 text-xs font-bold tracking-[0.18em] text-gold uppercase">{d.title}</p>
              {d.lines.map((line, i) =>
                d.link && i === 0 ? (
                  <a key={line} href={d.link.url} className="mt-2 block font-serif text-xl break-all text-wine group-hover:text-white">
                    {line}
                  </a>
                ) : (
                  <p key={line} className={`mt-1 ${i === 0 ? "font-serif text-xl text-wine group-hover:text-white" : "text-sm text-muted group-hover:text-white/60"}`}>
                    {line}
                  </p>
                ),
              )}
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] mt-4 mb-10 text-wine">
              {data.title} <span className="text-highlight">{data.highlight}</span>
            </h2>
            <EnquiryForm data={common.Forms.contact} showHeading={false} />
          </div>
          <div className="relative min-h-[520px] overflow-hidden">
            <Image src={data.image} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-wine via-wine/40 to-transparent" />
            <div className="absolute inset-x-6 bottom-6 bg-white p-8 sm:inset-x-8 sm:bottom-8">
              <MapPin className="h-6 w-6 text-gold" />
              <p className="mt-4 font-serif text-3xl text-wine">{data.office.title}</p>
              <p className="mt-2 text-sm text-muted">{data.office.address}</p>
              <Button href={data.mapLink.url} variant="link" className="mt-5">
                {data.mapLink.label}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
