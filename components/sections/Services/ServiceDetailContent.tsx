import Link from "next/link";
import { ArrowUpRight, Check, FileText } from "lucide-react";
import Accordion from "@/components/ui/Accordion";
import EnquiryForm from "@/components/ui/EnquiryForm";
import Icon from "@/components/ui/Icon";
import LawyerCard from "@/components/ui/LawyerCard";
import Reveal from "@/components/ui/Reveal";
import { common } from "@/data/content";
import type { LawyerItem, ServiceDetailSettings, ServiceItem } from "@/types/section";

interface Props {
  service: ServiceItem;
  settings: ServiceDetailSettings;
  others: ServiceItem[];
  lawyers: LawyerItem[];
}

function Block({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <Reveal as="section" className="scroll-mt-32 border-t border-wine/10 pt-12">
      <h2 id={id} className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] text-wine">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </Reveal>
  );
}

export default function ServiceDetailContent({ service, settings, others, lawyers }: Props) {
  return (
    <section className="section-y bg-cream">
      <div className="container-site grid gap-16 lg:grid-cols-[1fr_380px]">
        <div className="space-y-16">
          <Reveal>
            <p className="font-serif text-3xl leading-snug text-wine lg:text-4xl">{service.intro}</p>
          </Reveal>

          <Block title={settings.overviewTitle}>
            <div className="grid gap-6 text-muted md:grid-cols-2">
              {service.overview.map((p) => (
                <p key={p} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <h3 className="mt-10 font-sans text-sm font-bold tracking-[0.18em] text-gold uppercase">{settings.mattersTitle}</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {service.matters.map((m) => (
                <li key={m} className="flex items-center gap-3 bg-white px-5 py-4 text-sm font-semibold text-wine">
                  <Check className="h-4 w-4 shrink-0 text-gold" />
                  {m}
                </li>
              ))}
            </ul>
          </Block>

          <Block title={settings.situationsTitle}>
            <div className="grid gap-5 md:grid-cols-3">
              {service.situations.map((s) => (
                <div key={s.title} className="group bg-wine p-8 text-white transition-colors hover:bg-gold">
                  <Icon name={s.icon} className="h-8 w-8 text-gold-light group-hover:text-white" />
                  <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] mt-8">{s.title}</h3>
                  <p className="mt-2 text-sm text-white/70">{s.text}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block title={settings.processTitle}>
            <ol className="grid gap-px bg-wine/10 sm:grid-cols-2 xl:grid-cols-4">
              {service.process.map((p, i) => (
                <li key={p.title} className="bg-cream p-6 xl:bg-white">
                  <span className="font-serif text-5xl text-gold italic">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-lg md:text-2xl [overflow-wrap:anywhere] mt-4 text-wine">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted">{p.text}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block title={settings.documentsTitle}>
            <div className="grid gap-8 md:grid-cols-[1fr_auto]">
              <ul className="grid gap-3 sm:grid-cols-2">
                {service.documents.map((d) => (
                  <li key={d} className="flex items-center gap-3 border-b border-dashed border-wine/15 pb-3 text-wine">
                    <FileText className="h-4 w-4 text-gold" />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="max-w-[200px] text-sm text-muted italic">{settings.documentsNote}</p>
            </div>
          </Block>

          <Block title={settings.faqTitle}>
            <Accordion items={service.faqs} />
          </Block>

          {lawyers.length > 0 && (
            <Block title={settings.lawyersTitle}>
              <div className="grid gap-6 sm:grid-cols-2">
                {lawyers.map((l) => (
                  <LawyerCard key={l.slug} lawyer={l} sizes="(min-width:1024px) 25vw, 50vw" />
                ))}
              </div>
            </Block>
          )}

        </div>

        {/* Sticky sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <div id="enquiry" className="scroll-mt-32 bg-wine p-8 text-white">
            <p className="eyebrow">{settings.sidebarTitle}</p>
            <EnquiryForm data={common.Forms.enquiry} dark compact showHeading={false} className="mt-6" />
          </div>
          <nav aria-label={settings.sidebarOther} className="bg-white p-8">
            <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">{settings.sidebarOther}</p>
            <ul className="mt-5 divide-y divide-wine/10">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/legal-services/${o.slug}`} className="group flex items-center justify-between py-3 text-sm font-medium text-wine hover:text-gold">
                    <span className="flex items-center gap-3">
                      <Icon name={o.icon} className="h-4 w-4 text-gold" />
                      {o.title}
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </section>
  );
}
