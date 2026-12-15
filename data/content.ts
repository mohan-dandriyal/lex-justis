import raw from "./template.json";
import type { ArticleItem, LawyerItem, ServiceItem, TemplateData } from "@/types/section";

// Assigning the JSON to TemplateData makes TypeScript validate template.json
// against the content model at build time.
export const content: TemplateData = raw;

export const common = content.common;
export const site = content.categories.JusticeBridge;
export const sections = site.sections;
const bannerVariants = sections.PageBanner.variants;
export const banners = {
  testimonials: bannerVariants.JusticeBridgeTestimonialsPageBanner1,
  awards: bannerVariants.JusticeBridgeAwardsPageBanner1,
  about: bannerVariants.JusticeBridgeAboutPageBanner1,
  services: bannerVariants.JusticeBridgeServicesPageBanner1,
  documentation: bannerVariants.JusticeBridgeDocumentationPageBanner1,
  notices: bannerVariants.JusticeBridgeNoticesPageBanner1,
  contracts: bannerVariants.JusticeBridgeContractsPageBanner1,
  lawyers: bannerVariants.JusticeBridgeLawyersPageBanner1,
  lawyerDetail: bannerVariants.JusticeBridgeLawyerDetailPageBanner1,
  rights: bannerVariants.JusticeBridgeRightsPageBanner1,
  courts: bannerVariants.JusticeBridgeCourtsPageBanner1,
  resources: bannerVariants.JusticeBridgeResourcesPageBanner1,
  articles: bannerVariants.JusticeBridgeArticlesPageBanner1,
  consultation: bannerVariants.JusticeBridgeConsultationPageBanner1,
  faq: bannerVariants.JusticeBridgeFaqPageBanner1,
  contact: bannerVariants.JusticeBridgeContactPageBanner1,
  privacy: bannerVariants.JusticeBridgePrivacyPageBanner1,
  terms: bannerVariants.JusticeBridgeTermsPageBanner1,
  disclaimer: bannerVariants.JusticeBridgeDisclaimerPageBanner1,
  serviceDetail: bannerVariants.JusticeBridgeServiceDetailPageBanner1,
  articleDetail: bannerVariants.JusticeBridgeArticleDetailPageBanner1,
};
export const services = sections.ServiceListing.variants.JusticeBridgeServiceListing1.services;
export const lawyers = sections.LawyerListing.variants.JusticeBridgeLawyerListing1.lawyers;
export const articles = sections.ArticleListing.variants.JusticeBridgeArticleListing1.articles;
export const ui = common.UI;

export const getService = (slug: string): ServiceItem | undefined => services.find((s) => s.slug === slug);
export const getLawyer = (slug: string): LawyerItem | undefined => lawyers.find((l) => l.slug === slug);
export const getArticle = (slug: string): ArticleItem | undefined => articles.find((a) => a.slug === slug);

export const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));

export const testimonials = sections.TestimonialListing.variants.JusticeBridgeTestimonialListing1.testimonials;
