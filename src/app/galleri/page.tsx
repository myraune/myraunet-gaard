import Avslutning from "@/components/site/Avslutning";
import Gallery from "@/components/site/Gallery";
import Sidetopp from "@/components/site/Sidetopp";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Bilder fra gården",
  beskrivelse: "Bilder av Gildesalen, Grisehuset og tunet på Myraunet Gård på Frosta, sommer og vinter.",
  sti: "/galleri",
  bilde: "/bilder/gildesalen-langbord.jpg",
  alt: "Langbord med markblomster i Gildesalen",
});

export default function GalleriPage() {
  return (
    <>
      <Sidetopp
        sti="/galleri"
        navn="Galleri"
        tittel="Bilder fra gården"
        tekst="Sommer og vinter, ute på tunet og inne i lokalene. Trykk på et bilde for å se det stort."
      />
      <section className="tett">
        <div className="wrap">
          <Gallery
            rader={[
              [
                { src: "/img/gildesalen-dekket-bred.jpg", alt: "Gildesalen dekket med lange bord og hvite stoltrekk" },
                { src: "/bilder/tun-bryllup.jpg", alt: "Bryllupsfølge ved langbord foran den røde låven" },
              ],
              [
                { src: "/img/bord-blomster.jpg", alt: "Blomster i vase på festbordet" },
                { src: "/bilder/gildesalen-langbord.jpg", alt: "Langbord med markblomster og lys i Gildesalen" },
                { src: "/img/gildesalen-bord-hoy.jpg", alt: "Langbord i Gildesalen" },
                { src: "/bilder/detalj-bord.jpg", alt: "Dekket bord mot tømmervegg" },
              ],
              [
                { src: "/bilder/tunet-sommer.jpg", alt: "Gjester ved langbord på tunet en sommerdag" },
                { src: "/img/tun-arrangement.jpg", alt: "Gjester og telt på tunet" },
                { src: "/bilder/detalj-blomster.jpg", alt: "Markblomster i vase på et trebord" },
              ],
              [
                { src: "/bilder/gildesalen-sal.jpg", alt: "Gildesalen med tømmervegger" },
                { src: "/img/detalj-glass.jpg", alt: "Hvite og røde blomster mellom glassene" },
                { src: "/bilder/grisehuset.jpg", alt: "Grisehuset med bord i hestesko" },
                { src: "/img/bord-nummer.jpg", alt: "Bordnummer og blomster" },
              ],
              [
                { src: "/bilder/gaarden-skilt.jpg", alt: "Skiltet Myraunet Gård på plenen om sommeren" },
                { src: "/img/tun-folk.jpg", alt: "Folk samlet på tunet foran våningshuset" },
                { src: "/bilder/hovedhuset-trapp.jpg", alt: "Steintrappen opp til det hvite våningshuset, med hunden på toppen" },
              ],
              [
                { src: "/bilder/tun-vinter.jpg", alt: "Tunet i snø med lysslynger" },
                { src: "/bilder/stabburet.jpg", alt: "Det røde stabburet" },
                { src: "/bilder/vinter-kveld.jpg", alt: "Gården i snø ved blåtimen" },
              ],
            ]}
          />
        </div>
      </section>
      <Avslutning tittel="Vil dere se det i virkeligheten?" tekst="Vi viser dere gjerne rundt." />
    </>
  );
}
