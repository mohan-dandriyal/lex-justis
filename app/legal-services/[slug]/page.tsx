import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailContent from "@/components/sections/Services/ServiceDetailContent";
import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import { banners, getLawyer, getService, sections, services, ui } from "@/data/content";
import { buildMetadata } from "@/lib/seo";
import type { LawyerItem } from "@/types/section";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/legal-services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata(service.title, service.intro, `/legal-services/${slug}`, service.image);
}

export default async function ServiceDetailPage({ params }: PageProps<"/legal-services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const crumbs = [...banners.serviceDetail.breadcrumbs, { label: service.title, url: `/legal-services/${slug}` }];
  const others = services.filter((s) => s.slug !== slug);
  const team = service.lawyers.map(getLawyer).filter((l): l is LawyerItem => Boolean(l));

  return (
    <>
      <InnerPageBanner
        eyebrow={service.category}
        title={service.title}
        description={service.tagline}
        image={service.image}
        breadcrumbs={crumbs}
        badge={service.number}
        primaryAction={{ label: ui.bookConsultation, url: "/consultation" }}
        secondaryAction={{ label: ui.enquireNow, url: "#enquiry" }}
      />
      <ServiceDetailContent service={service} settings={sections.ServiceDetail.variants.JusticeBridgeServiceDetail1} others={others} lawyers={team} />
    </>
  );
}
