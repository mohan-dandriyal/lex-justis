import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import PolicyContent from "@/components/sections/Legal/PolicyContent";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("privacy", "/privacy-policy");

export default function PrivacyPolicyPage() {
  return (
    <>
      <InnerPageBanner {...banners.privacy} />
      <PolicyContent data={sections.Policies.variants.PrivacyPolicy} />
    </>
  );
}
