import type { MetadataRoute } from "next";
import { articles, common, lawyers, services } from "@/data/content";

const staticRoutes = [
  "", "/about", "/testimonials", "/awards", "/legal-services", "/legal-documentation", "/legal-notices", "/agreements-contracts", "/lawyers",
  "/legal-rights", "/courts-jurisdiction", "/legal-resources", "/articles", "/consultation", "/faq", "/contact",
  "/privacy-policy", "/terms-and-conditions", "/legal-disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = common.Metadata.url;
  return [
    ...staticRoutes.map((path) => ({ url: `${base}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })),
    ...services.map((s) => ({ url: `${base}/legal-services/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...lawyers.map((l) => ({ url: `${base}/lawyers/${l.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...articles.map((a) => ({ url: `${base}/articles/${a.slug}`, lastModified: a.date, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
