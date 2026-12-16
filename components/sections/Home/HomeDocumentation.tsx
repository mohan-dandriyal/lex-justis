import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
// import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/ui/Reveal";
import type { HomeDocumentationData } from "@/types/section";

export default function HomeDocumentation({ data }: { data: HomeDocumentationData }) {
  return (
    <section className="relative overflow-hidden bg-white pb-16 lg:pb-24">
      {/* <Marquee items={data.marquee} className="border-b border-wine/10 py-8 font-serif text-5xl text-wine/80 italic lg:text-7xl" /> */}

      <div className="container-site mt-16 grid gap-14 lg:mt-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="mt-5 text-2xl text-wine sm:text-5xl lg:text-6xl">
              {data.title} <span className="text-highlight">{data.highlight}</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{data.description}</p>
          </Reveal>
          <Reveal delay={0.1} className="relative mt-10 aspect-[5/4] overflow-hidden">
            <Image src={data.image} alt="" fill sizes="(min-width:1024px) 38vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gold/20 mix-blend-multiply" />
          </Reveal>
        </div>

        <div className="flex flex-col justify-end gap-5 lg:col-span-7 lg:pl-10">
          {data.documents.map((doc, i) => (
            <Reveal key={doc.url} delay={i * 0.1} direction="left">
              <Link href={doc.url} className="group relative flex items-center gap-6 overflow-hidden border border-wine/10 bg-cream p-7 transition-colors duration-500 hover:border-wine sm:p-10">
                <span className="absolute inset-0 origin-left scale-x-0 bg-wine transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                <span className="relative font-serif text-lg md:text-5xl text-gold italic">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative flex-1">
                  <span className="flex items-center gap-3 font-serif text-xl md:text-3xl text-wine transition-colors group-hover:text-white">
                    <Icon name={doc.icon} className="h-6 w-6 text-gold" />
                    {doc.title}
                  </span>
                  <span className="mt-2 block text-sm text-muted transition-colors group-hover:text-white/60">{doc.text}</span>
                </span>
                <ArrowUpRight className="relative h-6 w-6 text-wine transition-all group-hover:rotate-45 group-hover:text-gold-light" />
              </Link>
            </Reveal>
          ))}
          <Reveal delay={0.3} className="mt-4">
            <Button href={data.link.url} variant="link" className="text-base">
              {data.link.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
