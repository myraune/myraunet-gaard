import Avslutning from "@/components/site/Avslutning";
import Gallery from "@/components/site/Gallery";
import Sidetopp from "@/components/site/Sidetopp";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Bilder fra gården",
  beskrivelse: "Bilder av Gildesalen, Grisehuset og tunet på Myraunet Gård på Frosta, og hytta Furutoppen i skogen.",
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
        tekst="Lokalene og tunet, hytta på Furutoppen og gården året rundt. Trykk på et bilde for å se det stort."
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
            ]}
          />
        </div>
      </section>
      <section className="tett">
        <div className="wrap">
          <div className="galleri-hode">
            <h2>Furutoppen</h2>
            <p>Hytta vår i skogen, med utsikt mot fjorden.</p>
          </div>
          <Gallery
            rader={[
              [
                { src: "/bilder/furutoppen/hytta-kveldssol.jpg", alt: "Hytta på Furutoppen i kveldssol" },
                { src: "/bilder/furutoppen/stua.jpg", alt: "Stua med store vinduer mot skogen" },
              ],
              [
                { src: "/bilder/furutoppen/vinterutsikt.jpg", alt: "Utsikt fra stolen ved vinduet mot snødekt skog" },
                { src: "/bilder/furutoppen/spisebord.jpg", alt: "Spisebordet ved vinduene" },
                { src: "/bilder/furutoppen/baal-i-sno.jpg", alt: "Bål i snøen ved solnedgang" },
              ],
              [
                { src: "/bilder/furutoppen/vedstabel.jpg", alt: "Vedstabel og furuer i kveldslys" },
                { src: "/bilder/furutoppen/hytta-i-skogen.jpg", alt: "Hytta mellom furuene" },
                { src: "/bilder/furutoppen/sno-solnedgang.jpg", alt: "Snø utenfor hytta mens sola går ned" },
              ],
              [
                { src: "/bilder/furutoppen/solnedgang-furu.jpg", alt: "Solnedgang bak en furu" },
                { src: "/bilder/furutoppen/hytta-bak-furua.jpg", alt: "Hytta sett fra furua ved veggen" },
              ],
            ]}
          />
        </div>
      </section>
      <section className="tett">
        <div className="wrap">
          <div className="galleri-hode">
            <h2>Gården året rundt</h2>
            <p>Tunet, husene og dalen.</p>
          </div>
          <Gallery
            rader={[
              [
                { src: "/bilder/garden/tunet-vinterkveld.jpg", alt: "Tunet en vinterkveld med lys i vinduene" },
                { src: "/bilder/garden/regnbue.jpg", alt: "Regnbue over gården" },
              ],
              [
                { src: "/bilder/gaarden-skilt.jpg", alt: "Skiltet Myraunet Gård på plenen om sommeren" },
                { src: "/bilder/hovedhuset-trapp.jpg", alt: "Steintrappen opp til det hvite våningshuset, med hunden på toppen" },
                { src: "/bilder/stabburet.jpg", alt: "Det røde stabburet" },
              ],
              [
                { src: "/bilder/garden/nordlys.jpg", alt: "Nordlys over taket" },
                { src: "/bilder/garden/traktor-i-sno.jpg", alt: "Traktor i snøen ved den røde låven" },
                { src: "/bilder/garden/dalen-sommer.jpg", alt: "Driftsbygningen og åsen bak om sommeren" },
              ],
              [
                { src: "/bilder/tun-vinter.jpg", alt: "Tunet i snø med lysslynger" },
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
