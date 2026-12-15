import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import ContactPageSection from "@/components/sections/Contact/ContactPageSection";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("contact", "/contact");

export default function ContactPage() {
  return (
    <>
      <InnerPageBanner {...banners.contact} />
      <ContactPageSection data={sections.ContactPage.variants.JusticeBridgeContactPage1} />
    </>
  );
}
