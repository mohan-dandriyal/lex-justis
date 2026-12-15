import type { Metadata } from "next";
import HomeAbout from "@/components/sections/Home/HomeAbout";
import HomeArticles from "@/components/sections/Home/HomeArticles";
import HomeDocumentation from "@/components/sections/Home/HomeDocumentation";
import HomeFaq from "@/components/sections/Home/HomeFaq";
import HomeHero from "@/components/sections/Home/HomeHero";
import HomeHow from "@/components/sections/Home/HomeHow";
import HomeLawyers from "@/components/sections/Home/HomeLawyers";
import HomeResources from "@/components/sections/Home/HomeResources";
import HomeRights from "@/components/sections/Home/HomeRights";
import HomeServices from "@/components/sections/Home/HomeServices";
import HomeWhy from "@/components/sections/Home/HomeWhy";
import { common, lawyers, sections, services, sortedArticles } from "@/data/content";

export const metadata: Metadata = {
  title: { absolute: common.Seo.home.title },
  description: common.Seo.home.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HomeHero data={sections.HomeHero.variants.JusticeBridgeHero1} />
      <HomeAbout data={sections.HomeAbout.variants.JusticeBridgeAbout1} />
      <HomeServices data={sections.HomeServices.variants.JusticeBridgeServices1} services={services} />
      <HomeDocumentation data={sections.HomeDocumentation.variants.JusticeBridgeDocumentation1} />
      <HomeWhy data={sections.HomeWhy.variants.JusticeBridgeWhy1} />
      <HomeLawyers data={sections.HomeLawyers.variants.JusticeBridgeLawyers1} lawyers={lawyers} />
      <HomeHow data={sections.HomeHow.variants.JusticeBridgeHow1} />
      <HomeRights data={sections.HomeRights.variants.JusticeBridgeRights1} />
      <HomeResources data={sections.HomeResources.variants.JusticeBridgeResources1} />
      <HomeArticles data={sections.HomeArticles.variants.JusticeBridgeArticles1} articles={sortedArticles} />
      <HomeFaq data={sections.HomeFaq.variants.JusticeBridgeFaq1} />
    </>
  );
}
