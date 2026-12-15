import type { MetadataRoute } from "next";
import { common } from "@/data/content";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${common.Metadata.url}/sitemap.xml`,
  };
}
