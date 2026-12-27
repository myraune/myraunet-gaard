import path from "node:path";
import type { NextConfig } from "next";

// Gamle adresser fra forrige versjon av nettsiden.
const moved: [string, string][] = [
  ["/arrangement", "/"],
  ["/arrangement/bryllup", "/bryllup"],
  ["/arrangement/konfirmasjon", "/selskap"],
  ["/arrangement/julebord", "/julebord"],
  ["/arrangement/kurs-og-konferanse", "/bedrift"],
  ["/lokaler/gildesalen", "/lokaler#gildesalen"],
  ["/lokaler/grisehuset", "/lokaler#grisehuset"],
  ["/lokaler/stabburet", "/lokaler#stabburet"],
  ["/for-gjester", "/overnatting"],
  // Adressene på den gamle siden hos proISP.
  ["/index.php", "/"],
  ["/selskap.html", "/selskap"],
  ["/julebord.html", "/julebord"],
  ["/kurs.html", "/bedrift"],
  ["/gildesalen.html", "/lokaler#gildesalen"],
  ["/grisehuset.html", "/lokaler#grisehuset"],
  ["/stabburet.html", "/lokaler#stabburet"],
  ["/overnatting.html", "/overnatting"],
  ["/priser.html", "/priser"],
  ["/omoss.html", "/familiebedriften"],
  ["/historie.html", "/historie"],
  ["/galleri.php", "/galleri"],
  ["/order.php", "/kontakt"],
  ["/kart.html", "/kontakt"],
  ["/sosiale-media.html", "/kontakt"],
];

const nextConfig: NextConfig = {
  turbopack: {
    // Flere lockfiler på Desktop gjør at Next ellers gjetter feil rot.
    root: path.resolve(),
  },
  async redirects() {
    return moved.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
