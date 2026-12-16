import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { ui } from "@/data/content";
import { formatDate } from "@/lib/format";
import type { ArticleItem, HomeArticlesData } from "@/types/section";

export default function HomeArticles({ data, articles }: { data: HomeArticlesData; articles: ArticleItem[] }) {
  const [featured, ...rest] = articles;
  return (
    <section className="section-y bg-white">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 border-b border-wine/10 pb-10 md:flex-row md:items-end">
          <SectionHeading eyebrow={data.eyebrow} title={data.title} highlight={data.highlight} />
          <Button href={data.link.url} variant="outline">
            {data.link.label}
          </Button>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <Link href={`/articles/${featured.slug}`} className="group block">
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image src={featured.image} alt="" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                <span className="absolute top-5 left-5 bg-gold px-4 py-2 text-xs font-bold tracking-widest text-white uppercase">{featured.category}</span>
              </div>
              <p className="mt-6 text-xs tracking-widest text-muted uppercase">
                {formatDate(featured.date)} · {featured.readTime} {ui.minRead}
              </p>
              <h3 className="mt-3 text-lg sm:text-4xl text-wine transition-colors group-hover:text-gold lg:text-5xl">{featured.title}</h3>
              <p className="mt-4 max-w-xl text-muted">{featured.excerpt}</p>
            </Link>
          </Reveal>

          <ul className="flex flex-col divide-y divide-wine/10">
            {rest.slice(0, 3).map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 0.1} direction="left">
                <Link href={`/articles/${a.slug}`} className="group grid grid-cols-[120px_1fr] gap-6 py-6 first:pt-0 sm:grid-cols-[160px_1fr]">
                  <div className="relative aspect-square overflow-hidden">
                    <Image src={a.image} alt="" fill sizes="160px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-xs font-bold tracking-widest text-gold uppercase">{a.category}</p>
                    <h3 className="mt-2 text-lg md:text-2xl text-wine transition-colors group-hover:text-gold">{a.title}</h3>
                    <p className="mt-3 flex items-center gap-2 text-xs text-muted">
                      {formatDate(a.date)} <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
