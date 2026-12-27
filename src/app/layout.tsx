import type { Metadata } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import JsonLd from "@/components/site/JsonLd";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Myraunet Gård | Selskapslokaler på Frosta i Trøndelag", template: "%s | Myraunet Gård" },
  authors: [{ name: site.drivers }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

const jsonLd = {
  "@id": `${site.url}/#gard`,
  "@type": ["EventVenue", "LocalBusiness"],
  name: site.name,
  description:
    "Opplevelsesgård på Frosta i Trøndelag med selskapslokaler for bryllup, konfirmasjon, familiefest og bursdag. Registrert i Norsk Kulturarv med Olavsrosa.",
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
  image: [`${site.url}/bilder/tunet-sommer.jpg`, `${site.url}/img/gildesalen-dekket-bred.jpg`, `${site.url}/bilder/tun-bryllup.jpg`],
  sameAs: [site.facebook, site.olavsrosa],
  priceRange: "kr 2500-10000",
  maximumAttendeeCapacity: 100,
  areaServed: { "@type": "Place", name: "Trøndelag" },
  award: "Olavsrosa, Norsk Kulturarv",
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
        <JsonLd data={jsonLd} />
      </body>
    </html>
  );
}
