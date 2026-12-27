import path from "node:path";
import type { NextConfig } from "next";

// Gamle adresser fra forrige versjon av nettsiden.
const moved: [string, string][] = [
  ["/arrangement", "/"],
  ["/arrangement/bryllup", "/bryllup"],
  ["/arrangement/konfirmasjon", "/selskap"],
  ["/lokaler/gildesalen", "/lokaler#gildesalen"],
  ["/lokaler/grisehuset", "/lokaler#grisehuset"],
  ["/lokaler/stabburet", "/lokaler"],
  ["/for-gjester", "/overnatting"],
  // Adressene på den gamle siden hos proISP.
  ["/index.php", "/"],
  ["/selskap.html", "/selskap"],
  ["/gildesalen.html", "/lokaler#gildesalen"],
  ["/grisehuset.html", "/lokaler#grisehuset"],
  ["/stabburet.html", "/lokaler"],
  ["/overnatting.html", "/overnatting"],
  ["/priser.html", "/priser"],
  ["/omoss.html", "/familiebedriften"],
  ["/historie.html", "/historie"],
  ["/galleri.php", "/galleri"],
  ["/order.php", "/kontakt"],
  ["/kart.html", "/kontakt"],
  ["/sosiale-media.html", "/kontakt"],
];

// Tilbys ikke nå. Midlertidig videresending, så sidene kan komme tilbake.
const paused = ["/julebord", "/bedrift", "/arrangement/julebord", "/arrangement/kurs-og-konferanse", "/julebord.html", "/kurs.html"];

const nextConfig: NextConfig = {
  turbopack: {
    // Flere lockfiler på Desktop gjør at Next ellers gjetter feil rot.
    root: path.resolve(),
  },
  // De krypterte slektsfilene leses ved kjøring, så de må følge med til serveren.
  outputFileTracingIncludes: { "/slekt": ["./privat/slekt/*.bin"], "/slekt/bilde/*": ["./privat/slekt/*.bin"] },
  async redirects() {
    return [
      ...moved.map(([source, destination]) => ({ source, destination, permanent: true })),
      ...paused.map((source) => ({ source, destination: "/", permanent: false })),
    ];
  },
};

export default nextConfig;
