import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import FaqCenter from "@/components/sections/FAQ/FaqCenter";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("faq", "/faq");

export default function FaqPage() {
  const data = sections.FaqCenter.variants.JusticeBridgeFaqCenter1;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.categories.flatMap((c) => c.faqs).map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <InnerPageBanner {...banners.faq} />
      <FaqCenter data={data} />
    </>
  );
}
