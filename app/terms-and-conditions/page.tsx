import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import PolicyContent from "@/components/sections/Legal/PolicyContent";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("terms", "/terms-and-conditions");

export default function TermsPage() {
  return (
    <>
      <InnerPageBanner {...banners.terms} />
      <PolicyContent data={sections.Policies.variants.TermsConditions} />
    </>
  );
}
