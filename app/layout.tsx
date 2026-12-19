import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { getAllPublishedCommodities, getPageSeo, getSiteCopy } from "@/lib/content";
import { getPublicSiteConfig } from "@/lib/env";
import { PageTransition, SmoothScrollProvider } from "@/lib/motion";
import { GlobalChrome } from "@/components/layout/GlobalChrome";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileEnquiryBar } from "@/components/layout/MobileEnquiryBar";
import { CookieConsent } from "@/components/layout/CookieConsent";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const homeSeo = getPageSeo("/");
const { siteUrl } = getPublicSiteConfig();

export const metadata: Metadata = {
  title: homeSeo.title,
  description: homeSeo.description,
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  openGraph: {
    type: "website",
    locale: "en_AE",
    siteName: "Meridian Global Resources",
    title: homeSeo.title,
    description: homeSeo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: homeSeo.title,
    description: homeSeo.description,
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#F8F7F4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const copy = getSiteCopy();
  const commodities = getAllPublishedCommodities().map((c) => ({
    id: c.id,
    name: c.name,
    categoryTitle: c.categoryTitle,
    categorySlug: c.categorySlug,
  }));

  // Verified facts only in Organization JSON-LD
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: copy.brand.legalName,
    alternateName: copy.brand.name,
    description: copy.home.heroIntro,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressCountry: "AE",
    },
    ...(siteUrl ? { url: siteUrl } : {}),
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable}`}
      style={{ colorScheme: "light" }}
    >
      <body className="bg-[#F8F7F4] text-[#0B1730] antialiased selection:bg-[#DCE8FF] selection:text-[#0B1730]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        <SmoothScrollProvider>
          <GlobalChrome navItems={copy.navOrder} commodities={commodities}>
            <main id="main-content" className="min-h-screen">
              <PageTransition>{children}</PageTransition>
            </main>
            <SiteFooter />
            <MobileEnquiryBar />
            <CookieConsent />
          </GlobalChrome>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
