import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import TestimonialsCta from "@/components/sections/Testimonials/TestimonialsCta";
import TestimonialsWall from "@/components/sections/Testimonials/TestimonialsWall";
import { banners, sections, testimonials } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("testimonials", "/testimonials");

export default function TestimonialsPage() {
  return (
    <>
      <InnerPageBanner {...banners.testimonials} />
      <TestimonialsWall data={sections.TestimonialsWall.variants.JusticeBridgeTestimonialsWall1} items={testimonials} />
      <TestimonialsCta data={sections.TestimonialsCta.variants.JusticeBridgeTestimonialsCta1} />
    </>
  );
}
