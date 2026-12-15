import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import PolicyContent from "@/components/sections/Legal/PolicyContent";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("disclaimer", "/legal-disclaimer");

export default function LegalDisclaimerPage() {
  return (
    <>
      <InnerPageBanner {...banners.disclaimer} />
      <PolicyContent data={sections.Policies.variants.LegalDisclaimer} />
    </>
  );
}
