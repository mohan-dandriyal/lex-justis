import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import DocumentationCatalog from "@/components/sections/Documentation/DocumentationCatalog";
import DocumentationChecklist from "@/components/sections/Documentation/DocumentationChecklist";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("documentation", "/legal-documentation");

export default function LegalDocumentationPage() {
  return (
    <>
      <InnerPageBanner {...banners.documentation} />
      <DocumentationCatalog data={sections.DocumentationCatalog.variants.JusticeBridgeDocumentationCatalog1} />
      <DocumentationChecklist data={sections.DocumentationChecklist.variants.JusticeBridgeDocumentationChecklist1} />
    </>
  );
}
