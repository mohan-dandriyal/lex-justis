import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import ServicesAudience from "@/components/sections/Services/ServicesAudience";
import ServicesHub from "@/components/sections/Services/ServicesHub";
import { banners, sections, services } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("services", "/legal-services");

export default function LegalServicesPage() {
  return (
    <>
      <InnerPageBanner {...banners.services} />
      <ServicesHub data={sections.ServicesHub.variants.JusticeBridgeServicesHub1} services={services} />
      <ServicesAudience data={sections.ServicesAudience.variants.JusticeBridgeServicesAudience1} />
    </>
  );
}
