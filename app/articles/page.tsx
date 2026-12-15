import ArticlesList from "@/components/sections/Articles/ArticlesList";
import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import { banners, sections, sortedArticles } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("articles", "/articles");

export default function ArticlesPage() {
  return (
    <>
      <InnerPageBanner {...banners.articles} />
      <ArticlesList data={sections.ArticlesList.variants.JusticeBridgeArticlesList1} articles={sortedArticles} />
    </>
  );
}
