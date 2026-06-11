import type { Metadata } from "next";
import { Archivo_Black, Inter_Tight } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { townNames } from "@/lib/towns";

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Pressure Washing Holden MA | Pro Pressure Washing — Free Quotes",
  description:
    "Pro Pressure Washing cleans driveways, siding, decks & roofs across Holden, MA and Wachusett-area towns. Free quote in 60 seconds. Call (508) 736-0089.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Pro Pressure Washing — Holden, MA",
    description:
      "Driveways, siding, decks, and roofs across Holden and the Wachusett area. Free quote in 60 seconds — most jobs done in a single visit.",
    url: site.url,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
};

function LocalBusinessJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    image: `${site.url}/images/hero.svg`,
    url: site.url,
    telephone: "+15087360089",
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: "US",
    },
    areaServed: townNames.map((name) => ({
      "@type": "City",
      name: `${name}, MA`,
    })),
    priceRange: "$$",
    // aggregateRating intentionally omitted until verified GBP data is wired in.
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${interTight.variable}`}
    >
      <body>
        <LocalBusinessJsonLd />
        {children}
      </body>
    </html>
  );
}
