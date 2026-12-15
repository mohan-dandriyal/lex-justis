import AwardsShowcase from "@/components/sections/Awards/AwardsShowcase";
import AwardsTimeline from "@/components/sections/Awards/AwardsTimeline";
import AwardsValues from "@/components/sections/Awards/AwardsValues";
import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("awards", "/awards");

export default function AwardsPage() {
  return (
    <>
      <InnerPageBanner {...banners.awards} />
      <AwardsShowcase data={sections.AwardsShowcase.variants.JusticeBridgeAwardsShowcase1} />
      <AwardsTimeline data={sections.AwardsTimeline.variants.JusticeBridgeAwardsTimeline1} />
      <AwardsValues data={sections.AwardsValues.variants.JusticeBridgeAwardsValues1} />
    </>
  );
}
