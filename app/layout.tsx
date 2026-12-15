import type { Metadata, Viewport } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import Footer from "@/components/common/Footer/Footer";
import Header from "@/components/common/Header/Header";
import SmoothScroll from "@/components/common/SmoothScroll/SmoothScroll";
import { common } from "@/data/content";
import "lenis/dist/lenis.css";
import "swiper/css";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const meta = common.Metadata;
const headerData = common.Header.variants.JusticeBridgeHeader1;
const footerData = common.Footer.variants.JusticeBridgeFooter1;

export const metadata: Metadata = {
  metadataBase: new URL(meta.url),
  title: { default: meta.title, template: meta.titleTemplate },
  description: meta.description,
  keywords: meta.keywords,
  applicationName: meta.siteName,
  openGraph: { siteName: meta.siteName, type: "website", images: [{ url: meta.ogImage }] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#4B1622",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: meta.siteName,
    url: meta.url,
    description: meta.description,
    telephone: footerData.contact.phone,
    email: footerData.contact.email,
    address: footerData.contact.address,
  };

  return (
    <html lang={meta.language} className={`${playfair.variable} ${outfit.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <a href="#main" className="sr-only z-[100] bg-gold px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          Skip to content
        </a>
        <SmoothScroll />
        <Header data={headerData} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer data={footerData} />
      </body>
    </html>
  );
}
