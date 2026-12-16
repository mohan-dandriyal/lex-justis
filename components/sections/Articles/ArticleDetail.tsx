import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Quote } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import ShareButtons from "@/components/ui/ShareButtons";
import { common, ui } from "@/data/content";
import type { ArticleDetailSettings, ArticleItem } from "@/types/section";

interface Props {
  article: ArticleItem;
  related: ArticleItem[];
  settings: ArticleDetailSettings;
}

export default function ArticleDetail({ article, related, settings }: Props) {
  const toc = article.content.filter((b) => b.type === "h2" && b.id);
  const url = `${common.Metadata.url}/articles/${article.slug}`;

  return (
    <article>
      <div className="bg-white">
        <div className="container-site grid gap-14 py-16 lg:grid-cols-[240px_1fr_240px] lg:py-24">
          <aside className="space-y-10 lg:sticky lg:top-32 lg:self-start">
            {toc.length > 0 && (
              <nav aria-label={ui.onThisPage}>
                <p className="text-xs font-bold tracking-[0.18em] text-gold uppercase">{ui.onThisPage}</p>
                <ol className="mt-4 space-y-3 border-l border-wine/10">
                  {toc.map((b, i) => (
                    <li key={b.id}>
                      <a href={`#${b.id}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-muted hover:border-gold hover:text-wine">
                        {i + 1}. {b.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <ShareButtons url={url} title={article.title} label={ui.share} copiedLabel={ui.copied} />
          </aside>

          <div className="prose-article max-w-2xl">
            {article.content.map((block, i) => {
              switch (block.type) {
                case "h2":
                  return (
                    <h2 key={i} id={block.id} className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] mt-12 mb-5 scroll-mt-32 text-wine">
                      {block.text}
                    </h2>
                  );
                case "list":
                  return (
                    <ul key={i} className="mb-8 space-y-3">
                      {block.items?.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-ink">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-gold" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                case "quote":
                  return (
                    <Reveal key={i}>
                      <blockquote className="my-12 border-l-2 border-gold pl-8">
                        <Quote className="h-8 w-8 text-gold" />
                        <p className="mt-4 font-serif text-3xl leading-snug text-wine italic">{block.text}</p>
                      </blockquote>
                    </Reveal>
                  );
                default:
                  return <p key={i}>{block.text}</p>;
              }
            })}
            <ul className="mt-10 flex flex-wrap gap-2">
              {article.tags.map((t) => (
                <li key={t} className="bg-cream px-3 py-1.5 text-xs text-wine">
                  #{t}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="bg-wine p-6 text-white">
              <p className="text-sm leading-relaxed text-white/75">{settings.disclaimer}</p>
              <Link href="/consultation" className="mt-5 inline-block text-sm font-semibold text-gold-light hover:underline">
                {ui.bookConsultation} →
              </Link>
            </div>
            <Link href="/articles" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-wine hover:text-gold">
              <ArrowLeft className="h-4 w-4" /> {settings.backLabel}
            </Link>
          </aside>
        </div>
      </div>

      <section className="section-y bg-cream">
        <div className="container-site">
          <h2 className="text-2xl sm:text-5xl lg:text-6xl [overflow-wrap:anywhere] text-wine">{ui.relatedArticles}</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/articles/${r.slug}`} className="group flex gap-5">
                  <span className="relative h-28 w-28 shrink-0 overflow-hidden">
                    <Image src={r.image} alt="" fill sizes="112px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </span>
                  <span>
                    <span className="text-xs font-bold tracking-widest text-gold uppercase">{r.category}</span>
                    <span className="mt-2 block font-serif text-2xl leading-tight text-wine group-hover:text-gold">{r.title}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
