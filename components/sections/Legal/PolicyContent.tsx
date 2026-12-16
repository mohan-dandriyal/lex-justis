import { Check } from "lucide-react";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";
import { ui } from "@/data/content";
import type { PolicyData, PolicySection } from "@/types/section";

function SectionBody({ section }: { section: PolicySection }) {
  return (
    <>
      {section.paragraphs.map((p) => (
        <p key={p} className="mt-4 leading-relaxed text-muted">
          {p}
        </p>
      ))}
      {section.list && (
        <ul className="mt-4 space-y-2">
          {section.list.map((item) => (
            <li key={item} className="flex items-start gap-3 text-ink">
              <Check className="mt-1 h-4 w-4 shrink-0 text-gold" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Updated({ date, className = "" }: { date: string; className?: string }) {
  return (
    <p className={`text-xs font-bold tracking-[0.18em] text-gold uppercase ${className}`}>
      {ui.lastUpdated}: {date}
    </p>
  );
}

/** Policy pages with three distinct layouts: toc (privacy), numbered (terms), centered (disclaimer). */
export default function PolicyContent({ data }: { data: PolicyData }) {
  if (data.layout === "numbered") {
    return (
      <section className="section-y bg-cream">
        <div className="container-site">
          <Updated date={data.updated} />
          <p className="mt-6 max-w-3xl font-serif text-3xl leading-snug text-wine">{data.summary}</p>
          {data.highlights && (
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {data.highlights.map((h) => (
                <li key={h.title} className="bg-wine p-8 text-white">
                  <Icon name={h.icon} className="h-7 w-7 text-gold-light" />
                  <p className="mt-6 font-serif text-2xl">{h.title}</p>
                  <p className="mt-2 text-sm text-white/65">{h.text}</p>
                </li>
              ))}
            </ul>
          )}
          <ol className="mt-16 grid gap-x-16 border-t border-wine/10 md:grid-cols-2">
            {data.sections.map((s, i) => (
              <Reveal as="li" key={s.id} className="border-b border-wine/10 py-10">
                <div className="flex gap-6">
                  <span className="font-serif text-5xl leading-none text-gold italic">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 id={s.id} className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] text-wine">
                      {s.title}
                    </h2>
                    <SectionBody section={s} />
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  if (data.layout === "centered") {
    return (
      <section className="section-y bg-white">
        <div className="mx-auto max-w-3xl px-5">
          <div className="border-2 border-gold p-8 text-center sm:p-12">
            <Updated date={data.updated} />
            <p className="mt-5 font-serif text-3xl leading-snug text-wine">{data.summary}</p>
          </div>
          <div className="mt-16 space-y-14">
            {data.sections.map((s) => (
              <Reveal key={s.id} className="text-center">
                <span className="mx-auto block h-10 w-px bg-gold" />
                <h2 id={s.id} className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] mt-6 text-wine">
                  {s.title}
                </h2>
                <SectionBody section={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // toc
  return (
    <section className="section-y bg-white">
      <div className="container-site grid gap-14 lg:grid-cols-[280px_1fr]">
        <nav aria-label={ui.onThisPage} className="lg:sticky lg:top-32 lg:self-start">
          <Updated date={data.updated} />
          <p className="mt-8 text-xs font-bold tracking-[0.18em] text-wine uppercase">{ui.onThisPage}</p>
          <ol className="mt-4 space-y-1 border-l border-wine/10">
            {data.sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-2 pl-4 text-sm text-muted hover:border-gold hover:text-wine">
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl">
          <p className="bg-cream p-8 text-lg leading-relaxed text-wine">{data.summary}</p>
          {data.sections.map((s) => (
            <section key={s.id} className="mt-8">
              <h2 id={s.id} className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] scroll-mt-32 text-wine">
                {s.title}
              </h2>
              <SectionBody section={s} />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
