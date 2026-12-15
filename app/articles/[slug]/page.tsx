import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import ArticleDetail from "@/components/sections/Articles/ArticleDetail";
import { articles, banners, common, getArticle, sections, sortedArticles, ui } from "@/data/content";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const meta = buildMetadata(article.title, article.excerpt, `/articles/${slug}`, article.image);
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: article.date, authors: [article.author] } };
}

export default async function ArticleDetailPage({ params }: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const crumbs = [...banners.articleDetail.breadcrumbs, { label: article.title, url: `/articles/${slug}` }];
  const related = sortedArticles.filter((a) => a.slug !== slug).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    datePublished: article.date,
    author: { "@type": "Organization", name: article.author },
    image: `${common.Metadata.url}${article.image}`,
    publisher: { "@type": "Organization", name: common.Metadata.siteName },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InnerPageBanner
        eyebrow={article.category}
        title={article.title}
        image={article.image}
        breadcrumbs={crumbs}
        meta={
          <p>
            {ui.by} {article.author} · <time dateTime={article.date}>{formatDate(article.date)}</time> · {article.readTime} {ui.minRead}
          </p>
        }
      />
      <ArticleDetail article={article} related={related} settings={sections.ArticleDetail.variants.JusticeBridgeArticleDetail1} />
    </>
  );
}
