import AboutCommitment from "@/components/sections/About/AboutCommitment";
import AboutIntro from "@/components/sections/About/AboutIntro";
import AboutJourney from "@/components/sections/About/AboutJourney";
import AboutStats from "@/components/sections/About/AboutStats";
import AboutValues from "@/components/sections/About/AboutValues";
import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("about", "/about");

export default function AboutPage() {
  return (
    <>
      <InnerPageBanner {...banners.about} />
      <AboutIntro data={sections.AboutIntro.variants.JusticeBridgeAboutIntro1} />
      <AboutValues data={sections.AboutValues.variants.JusticeBridgeAboutValues1} />
      <AboutJourney data={sections.AboutJourney.variants.JusticeBridgeAboutJourney1} />
      <AboutStats data={sections.AboutStats.variants.JusticeBridgeAboutStats1} />
      <AboutCommitment data={sections.AboutCommitment.variants.JusticeBridgeAboutCommitment1} />
    </>
  );
}
