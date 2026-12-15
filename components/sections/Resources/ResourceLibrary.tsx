import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ResourceLibraryData } from "@/types/section";

/** Book-spine style cards that lift and turn wine on hover. */
export default function ResourceLibrary({ data }: { data: ResourceLibraryData }) {
  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} />
        <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.resources.map((r) => (
            <StaggerItem key={r.title}>
              <Link href={r.url} className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden border border-wine/10 bg-cream p-8 transition-all duration-500 hover:-translate-y-2 hover:bg-wine">
                <span className="absolute top-0 bottom-0 left-0 w-1.5 bg-gold" />
                <span className="flex items-center justify-between">
                  <span className="bg-white px-3 py-1 text-[0.65rem] font-bold tracking-[0.18em] text-wine uppercase">{r.label}</span>
                  <Icon name={r.icon} className="h-6 w-6 text-gold group-hover:text-gold-light" />
                </span>
                <span>
                  <span className="block font-serif text-3xl text-wine group-hover:text-white">{r.title}</span>
                  <span className="mt-2 flex items-center justify-between text-sm text-muted group-hover:text-white/70">
                    {r.text}
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45 group-hover:text-gold-light" />
                  </span>
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
