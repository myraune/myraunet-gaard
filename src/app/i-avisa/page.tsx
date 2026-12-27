import Link from "next/link";
import Avisliste from "@/components/site/Avisliste";
import Bilde from "@/components/site/Bilde";
import JsonLd from "@/components/site/JsonLd";
import Sidetopp from "@/components/site/Sidetopp";
import { saker } from "@/lib/avisa";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Myraunet Gård og RÅGO i avisa",
  beskrivelse: `${saker.length} avisartikler og andre saker om Myraunet Gård og RÅGO på Frosta, fra Frostingen, Adresseavisen, NRK, Nationen og flere. Fra 1933 til i dag.`,
  sti: "/i-avisa",
  bilde: "/bilder/hanne-og-gustav.jpg",
  alt: "Hanne og Gustav Myraune foran diplomene på veggen",
});

const utvalgte = [
  { url: "/s/27-166-9422", src: "/img/tun-folk.jpg", alt: "Folk samlet på tunet foran våningshuset" },
  { url: "sotpotet", src: "/img/raago-aker.jpg", alt: "Hanne og Gustav i grønnsaksåkeren" },
  { url: "c07fa15c33e340a07cae3b15b7519af8", src: "/bilder/detalj-blomster.jpg", alt: "Markblomster på langbordet ute på tunet" },
].map((u) => ({ ...u, sak: saker.find((s) => s.url.includes(u.url))! }));

export default function IAvisaPage() {
  return (
    <>
      <Sidetopp
        sti="/i-avisa"
        navn="I avisa"
        tittel="Myraunet og RÅGO i avisa"
        tekst="Aviser og andre har skrevet om gården og matkassene i mange år. Her er sakene vi har funnet, med lenke til hver av dem. De gamle papiravisene kan du lese gratis hos Nasjonalbiblioteket."
        bilde={{ src: "/bilder/hanne-og-gustav.jpg", alt: "Hanne og Gustav Myraune foran diplomene på veggen" }}
      />
      <section className="paper">
        <div className="wrap">
          <h2 className="over">Begynn med disse</h2>
          <div className="utvalgte">
            {utvalgte.map(({ sak, src, alt }) => (
              <a key={sak.url} href={sak.url} target="_blank" rel="noopener">
                <div className="img"><Bilde src={src} alt={alt} sizes="(max-width:900px) 100vw, 33vw" /></div>
                <p className="kilde">{sak.avis}, {sak.dato.slice(0, 4)}</p>
                <h3>{sak.tittel}</h3>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className="wrap avisliste">
          <Avisliste saker={saker} />
        </div>
      </section>
      <section className="slutt">
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Mer om gården</h2>
              <p>Les om slekta som har drevet Myraunet siden 1874, eller om hvordan RÅGO ble til.</p>
            </div>
            <div className="btns">
              <Link className="btn" href="/historie">Historien</Link>
              <Link className="btn ghost" href="/familiebedriften">Familien og RÅGO</Link>
            </div>
          </div>
        </div>
      </section>
      <JsonLd
        data={{
          "@type": "CollectionPage",
          name: "Myraunet Gård og RÅGO i avisa",
          inLanguage: "nb",
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: saker.length,
            itemListElement: saker.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "Article", headline: s.tittel, url: s.url, datePublished: s.dato, publisher: { "@type": "Organization", name: s.avis } },
            })),
          },
        }}
      />
    </>
  );
}
