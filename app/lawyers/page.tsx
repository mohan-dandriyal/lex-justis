import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import LawyersDirectory from "@/components/sections/Lawyers/LawyersDirectory";
import { banners, lawyers, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("lawyers", "/lawyers");

export default function LawyersPage() {
  return (
    <>
      <InnerPageBanner {...banners.lawyers} />
      <LawyersDirectory data={sections.LawyersDirectory.variants.JusticeBridgeLawyersDirectory1} lawyers={lawyers} />
    </>
  );
}
