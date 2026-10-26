import type { Metadata } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import Reveal from "@/components/site/Reveal";
import { SYMBOLS } from "@/components/site/symbols";
import { site, venues } from "@/lib/content";

const serif = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  axes: ["opsz"],
});

const sans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const heroImage = "/bilder/tunet-sommer.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Myraunet Gård - Selskapslokaler på Frosta i Trøndelag",
    template: "%s | Myraunet Gård",
  },
  description:
    "Leie av selskapslokaler på gård i Trøndelag. Gildesalen tar ca. 120 gjester, Grisehuset ca. 35. Bryllup, konfirmasjon, julebord, kurs og konferanse på Frosta.",
  keywords: [
    "selskapslokaler Frosta",
    "selskapslokaler Trøndelag",
    "bryllup Trøndelag",
    "julebord Trøndelag",
    "konfirmasjon Frosta",
    "kurs og konferanse gård",
    "Myraunet Gård",
    "Olavsrosa",
  ],
  authors: [{ name: site.drivers }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "nb_NO",
    url: "/",
    siteName: site.name,
    title: "Myraunet Gård - Selskapslokaler på Frosta i Trøndelag",
    description:
      "Leie av selskapslokaler på gård i Trøndelag. Gildesalen tar ca. 120 gjester, Grisehuset ca. 35. Bryllup, konfirmasjon, julebord, kurs og konferanse på Frosta.",
    images: [
      {
        url: heroImage,
        width: 1800,
        height: 1350,
        alt: "Myraunet Gård selskapslokaler på Frosta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Myraunet Gård - Selskapslokaler på Frosta i Trøndelag",
    description:
      "Leie av selskapslokaler på gård i Trøndelag. Gildesalen tar ca. 120 gjester, Grisehuset ca. 35.",
    images: [heroImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["EventVenue", "LocalBusiness"],
  name: site.name,
  description:
    "Opplevelsesgård på Frosta i Trøndelag med selskapslokaler for bryllup, konfirmasjon, julebord, kurs og konferanser. Registrert i Norsk Kulturarv med Olavsrosa.",
  url: site.url,
  telephone: site.phoneHref.replace("tel:", ""),
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postal,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: "NO",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.coordinates.lat,
    longitude: site.coordinates.lng,
  },
  hasMap: site.mapLink,
  image: [`${site.url}${heroImage}`],
  sameAs: [site.facebook, site.olavsrosa],
  priceRange: "kr 2500-6000",
  maximumAttendeeCapacity: 120,
  areaServed: { "@type": "Place", name: "Trøndelag" },
  award: "Olavsrosa, Norsk Kulturarv",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      description: "Besøk etter avtale. Ring for visning.",
    },
  ],
  containsPlace: venues.map((venue) => ({
    "@type": "EventVenue",
    name: venue.name,
    description: venue.lead,
    url: `${site.url}/lokaler#${venue.slug}`,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nb" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
          <defs dangerouslySetInnerHTML={{ __html: SYMBOLS }} />
        </svg>
        <noscript>
          <style>{".reveal{opacity:1;transform:none}"}</style>
        </noscript>
        <a className="skip" href="#innhold">Hopp til innhold</a>
        <Header />
        <main id="innhold">{children}</main>
        <Footer />
        <Reveal />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
