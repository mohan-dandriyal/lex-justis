import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import CourtEtiquette from "@/components/sections/Courts/CourtEtiquette";
import CourtsHierarchy from "@/components/sections/Courts/CourtsHierarchy";
import JurisdictionTypes from "@/components/sections/Courts/JurisdictionTypes";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("courts", "/courts-jurisdiction");

export default function CourtsJurisdictionPage() {
  return (
    <>
      <InnerPageBanner {...banners.courts} />
      <CourtsHierarchy data={sections.CourtsHierarchy.variants.JusticeBridgeCourtsHierarchy1} />
      <JurisdictionTypes data={sections.JurisdictionTypes.variants.JusticeBridgeJurisdictionTypes1} />
      <CourtEtiquette data={sections.CourtEtiquette.variants.JusticeBridgeCourtEtiquette1} />
    </>
  );
}
