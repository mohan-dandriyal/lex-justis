import type { Metadata } from "next";
import { common } from "@/data/content";

const meta = common.Metadata;

/** Builds page metadata from the SEO entries in template.json. */
export function buildMetadata(title: string, description: string, path: string, image?: string): Metadata {
  const ogImage = image ?? meta.ogImage;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${meta.siteName}`,
      description,
      url: path,
      siteName: meta.siteName,
      images: [{ url: ogImage }],
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

export function pageMetadata(key: keyof typeof common.Seo & string, path: string): Metadata {
  const seo = common.Seo[key];
  return buildMetadata(seo.title, seo.description, path);
}
