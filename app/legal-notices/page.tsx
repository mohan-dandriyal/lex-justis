import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import NoticeAnatomy from "@/components/sections/Notices/NoticeAnatomy";
import NoticeTimeline from "@/components/sections/Notices/NoticeTimeline";
import NoticeTypes from "@/components/sections/Notices/NoticeTypes";
import { banners, sections } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("notices", "/legal-notices");

export default function LegalNoticesPage() {
  return (
    <>
      <InnerPageBanner {...banners.notices} />
      <NoticeTypes data={sections.NoticeTypes.variants.JusticeBridgeNoticeTypes1} />
      <NoticeAnatomy data={sections.NoticeAnatomy.variants.JusticeBridgeNoticeAnatomy1} />
      <NoticeTimeline data={sections.NoticeTimeline.variants.JusticeBridgeNoticeTimeline1} />
    </>
  );
}
