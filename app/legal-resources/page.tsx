import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import Glossary from "@/components/sections/Resources/Glossary";
import Helplines from "@/components/sections/Resources/Helplines";
import ResourceLibrary from "@/components/sections/Resources/ResourceLibrary";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("resources", "/legal-resources");

export default function LegalResourcesPage() {
  return (
    <>
      <InnerPageBanner {...banners.resources} />
      <ResourceLibrary data={sections.ResourceLibrary.variants.JusticeBridgeResourceLibrary1} />
      <Glossary data={sections.Glossary.variants.JusticeBridgeGlossary1} />
      <Helplines data={sections.Helplines.variants.JusticeBridgeHelplines1} />
    </>
  );
}
