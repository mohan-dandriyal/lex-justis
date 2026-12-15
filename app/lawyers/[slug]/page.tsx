import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InnerPageBanner from "@/components/sections/Breadcrumb/InnerPageBanner";
import DemoBadge from "@/components/ui/DemoBadge";
import LawyerProfile from "@/components/sections/Lawyers/LawyerProfile";
import { banners, getLawyer, lawyers, sections, ui } from "@/data/content";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return lawyers.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/lawyers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lawyer = getLawyer(slug);
  if (!lawyer) return {};
  return buildMetadata(`${lawyer.name} (${ui.demoBadge})`, `${lawyer.role}. ${lawyer.summary}`, `/lawyers/${slug}`, lawyer.image);
}

export default async function LawyerDetailPage({ params }: PageProps<"/lawyers/[slug]">) {
  const { slug } = await params;
  const lawyer = getLawyer(slug);
  if (!lawyer) notFound();
  const crumbs = [...banners.lawyerDetail.breadcrumbs, { label: lawyer.name, url: `/lawyers/${slug}` }];
  const others = lawyers.filter((l) => l.slug !== slug).slice(0, 4);

  return (
    <>
      <InnerPageBanner
        eyebrow={lawyer.role}
        title={lawyer.name}
        description={lawyer.summary}
        image={lawyer.image}
        imageAlt={`${lawyer.name}, demonstration profile photo`}
        imagePosition="center 20%"
        breadcrumbs={crumbs}
        primaryAction={{ label: ui.bookConsultation, url: "/consultation" }}
        imageOverlay={<DemoBadge label={ui.demoBadge} className="absolute top-5 right-5" />}
      />
      <LawyerProfile lawyer={lawyer} settings={sections.LawyerDetail.variants.JusticeBridgeLawyerDetail1} others={others} />
    </>
  );
}
