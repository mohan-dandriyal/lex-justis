import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import ConsultationSection from "@/components/sections/Consultation/ConsultationSection";
import { banners, common, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("consultation", "/consultation");

export default function ConsultationPage() {
  return (
    <>
      <InnerPageBanner {...banners.consultation} />
      <ConsultationSection data={sections.ConsultationIntro.variants.JusticeBridgeConsultationIntro1} form={common.Forms.consultation} />
    </>
  );
}
