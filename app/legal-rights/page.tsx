import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import RightsExplorer from "@/components/sections/Rights/RightsExplorer";
import RightsHelp from "@/components/sections/Rights/RightsHelp";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("rights", "/legal-rights");

export default function LegalRightsPage() {
  return (
    <>
      <InnerPageBanner {...banners.rights} />
      <RightsExplorer data={sections.RightsExplorer.variants.JusticeBridgeRightsExplorer1} />
      <RightsHelp data={sections.RightsHelp.variants.JusticeBridgeRightsHelp1} />
    </>
  );
}
