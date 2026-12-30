import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatLauncher from "@/components/ChatLauncher";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import { LINKEDIN_URL, SITE_URL } from "@/lib/site";
import { ORGANIZATION_ID } from "@/lib/seo";
import "./globals.css";

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "FleetArabia | Mobility Solutions & Cloud ERP",
  description:
    "Cloud ERP for rental, leasing, transport and workshop businesses in the UAE: vehicles, contracts, inspections, workshop, billing and finance in one system.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "FleetArabia",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "FleetArabia",
  legalName: "FleetArabia Technology LLC",
  foundingDate: "2026-12-29",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/opengraph-image`,
  description:
    "FleetArabia is one mobility platform and cloud ERP for rental, leasing, transport and workshop businesses in the UAE.",
  email: "sales@fleetarabia.com",
  sameAs: [LINKEDIN_URL],
  // Sharjah first: the UAE office is the primary market. addressRegion is the emirate
  // ("Free Zone" is not a region). Address and founding date as on the certificate of formation.
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Sharjah Media City",
      addressLocality: "Sharjah",
      addressRegion: "Sharjah",
      addressCountry: "AE",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Office 218, Amanora Ascent Avenue, Amanora Township, Hadapsar",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411028",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "Patna",
      addressRegion: "Bihar",
      postalCode: "800002",
      addressCountry: "IN",
    },
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      email: "sales@fleetarabia.com",
      telephone: "+919060002063",
      contactType: "sales",
      areaServed: "IN",
    },
    {
      "@type": "ContactPoint",
      email: "sales@fleetarabia.com",
      telephone: "+971585868864",
      contactType: "sales",
      areaServed: "AE",
    },
  ],
};

// No SearchAction: the site has no search.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "FleetArabia",
  url: SITE_URL,
  inLanguage: "en",
  publisher: { "@id": ORGANIZATION_ID },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={GeistSans.variable}>
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-slate-950"
        >
          Skip to content
        </a>
        <Navbar />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <Footer />
        <ChatLauncher />
        {gaId && <AnalyticsConsent gaId={gaId} />}
      </body>
    </html>
  );
}