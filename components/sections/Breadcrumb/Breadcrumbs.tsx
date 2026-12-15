import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { common } from "@/data/content";
import type { LinkData } from "@/types/section";

/** Visible breadcrumb trail plus schema.org BreadcrumbList for SEO. */
export default function Breadcrumbs({ items, tone = "light" }: { items: LinkData[]; tone?: "light" | "dark" }) {
  const base = common.Metadata.url;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.label, item: `${base}${item.url}` })),
  };
  return (
    <nav aria-label="Breadcrumb">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className={`flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider uppercase ${tone === "light" ? "text-white/60" : "text-muted"}`}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.url + item.label} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-gold">
                  {item.label}
                </span>
              ) : (
                <Link href={item.url} className={tone === "light" ? "hover:text-white" : "hover:text-wine"}>
                  {item.label}
                </Link>
              )}
              {!last && <ChevronRight className="h-3 w-3" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
