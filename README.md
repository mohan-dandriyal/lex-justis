# LexJustis— Law & Legal Services Template

A 30-page static Next.js 16 website template for legal assistance, documentation, lawyers, legal rights and education.

## Stack

Next.js 16 (App Router, cache components) · TypeScript · Tailwind CSS 4 · Framer Motion · Lenis (smooth scroll) · Swiper · Lucide React

Palette: wine `#4B1622`, gold `#B8893F`, cream `#FAF6F0` (tokens in `app/globals.css`). Fonts: Playfair Display (headings) and Outfit (body).

## Scripts

```bash
npm run dev     # local development
npm run build   # production build (all pages are prerendered)
npm run lint
```

## Structure

```
app/                      routes (one folder per page, [slug] for details)
components/common/        Header (sticky nav, mega menu, mobile drawer), Footer, SmoothScroll (Lenis)
components/sections/Breadcrumb/InnerPageBanner.tsx   shared banner for every inner page
components/sections/      page sections grouped by page (Home, About, Services, …)
components/ui/            reusable building blocks (forms, accordion, reveal, cards…)
data/template.json        ALL site content — text, images, navigation, forms, SEO
data/content.ts           typed accessors; validates template.json against the types
types/section.ts          content model interfaces
lib/                      validation, SEO and formatting helpers
public/images/            downloaded local images and the logo
```

## Editing content

Everything visible on the site lives in `data/template.json`. Each section follows the pattern
`categories.JusticeBridge.sections.<Section>.variants.<Variant>`, while services, lawyers and
articles are collections under `categories.JusticeBridge.collections`. Adding an item to a
collection automatically creates its detail page, sitemap entry and navigation listings.

## Important

- Lawyer profiles, names, photos, figures and "sample" credentials are demonstration content.
- Forms validate input but do not send data; connect them to your own service.
- Legal content is general information, not legal advice. Review all policy text with counsel.
