import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Icon from "@/components/ui/Icon";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { HomeResourcesData } from "@/types/section";

// Each tile gets its own treatment so the grid reads as a magazine spread.
const layout = [
  "md:col-span-2 lg:col-span-2 lg:row-span-2 text-white",
  "bg-wine text-white",
  "bg-gold text-white",
  "md:col-span-2 lg:col-span-2 text-white",
  "bg-white text-wine",
];

export default function HomeResources({ data }: { data: HomeResourcesData }) {
  return (
    <section className="section-y bg-cream">
      <div className="container-site">
        <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} description={data.description} />
        <Stagger className="mt-8 grid auto-rows-[240px] gap-4 md:grid-cols-2 lg:grid-cols-4">
          {data.tiles?.slice(0,4).map((tile, i) => (
            <StaggerItem key={tile.title} className={`group relative overflow-hidden ${layout[i % layout.length]}`}>
              <Link href={tile.url} className="relative flex h-full flex-col justify-between p-8">
                {tile.image && (
                  <>
                    <Image src={tile.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
                    <span className="absolute inset-0 bg-gradient-to-t from-wine-deep/95 via-wine-deep/40 to-wine-deep/10" />
                  </>
                )}
                <span className="relative flex items-center justify-between">
                  <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase opacity-70">{tile.label}</span>
                  <Icon name={tile.icon} className="h-6 w-6" />
                </span>
                <span className="relative">
                  <span className={`block font-serif ${i === 0 ? "md:text-5xl text-xl" : "text-2xl"}`}>{tile.title}</span>
                  <span className="mt-2 flex items-center justify-between gap-4 text-sm opacity-75">
                    {tile.text}
                    <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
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
