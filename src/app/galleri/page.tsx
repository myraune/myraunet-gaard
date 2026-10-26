import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "@/components/site/Gallery";

export const metadata: Metadata = {
  title: "Galleri",
  description: "Bilder fra Myraunet Gård på Frosta: tunet, Gildesalen, Grisehuset, Stabburet, sommer og vinter.",
  alternates: { canonical: "/galleri" },
};

export default function GalleriPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <p className="eyebrow">Galleri</p>
              <h1>Fra gården</h1>
            </div>
            <div className="side">
              <p>Sommer og vinter, ute på tunet og inne i lokalene. Trykk på et bilde for å se det stort.</p>
            </div>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: "clamp(40px,5vw,60px)" }}>
        <div className="wrap">
          <Gallery
            items={[
              {"w": "w6", "src": "/img/gildesalen-dekket-bred.jpg", "alt": "Gildesalen dekket med lange bord og hvite stoltrekk"},
              {"w": "w6", "src": "/img/gildesalen-bord-6.jpg", "alt": "Bord med blomster og bordnummer i Gildesalen"},
              {"w": "w3", "src": "/img/bord-blomster.jpg", "alt": "Blomster i vase på festbordet"},
              {"w": "w3", "src": "/img/detalj-vase.jpg", "alt": "Vase med blomster og glass"},
              {"w": "w3", "src": "/img/stemning.jpg", "alt": "Dekket bord mot tømmervegg"},
              {"w": "w3", "src": "/img/bord-nummer.jpg", "alt": "Bordnummer og blomster"},
              {"w": "w6", "src": "/img/tun-arrangement.jpg", "alt": "Gjester og telt på tunet"},
              {"w": "w6", "src": "/img/tun-folk.jpg", "alt": "Folk samlet på tunet foran våningshuset"},
              {"w": "w6", "src": "/bilder/tun-bryllup.jpg", "alt": "Bryllupsfølge ved langbord foran den røde låven"},
              {"w": "w6", "src": "/bilder/tunet-sommer.jpg", "alt": "Gjester ved langbord på tunet en sommerdag"},
              {"w": "w4", "src": "/bilder/gildesalen-langbord.jpg", "alt": "Langbord med markblomster og lys i Gildesalen"},
              {"w": "w4", "src": "/bilder/gildesalen-sal.jpg", "alt": "Gildesalen med tømmervegger"},
              {"w": "w4", "src": "/bilder/gildesalen-bord.jpg", "alt": "Dekket bord i Gildesalen"},
              {"w": "w3", "src": "/bilder/detalj-blomster.jpg", "alt": "Markblomster i vase på et trebord"},
              {"w": "w3", "src": "/bilder/detalj-bord.jpg", "alt": "Borddekking med glass mot tømmervegg"},
              {"w": "w3", "src": "/bilder/grisehuset.jpg", "alt": "Grisehuset med bord i hestesko"},
              {"w": "w3", "src": "/bilder/stabburet.jpg", "alt": "Det røde stabburet"},
              {"w": "w6", "src": "/bilder/hovedhuset-trapp.jpg", "alt": "Steintrappen opp til det hvite våningshuset"},
              {"w": "w6", "src": "/bilder/gaarden-skilt.jpg", "alt": "Skiltet Myraunet Gård på plenen om sommeren"},
              {"w": "w4", "src": "/bilder/tun-vinter.jpg", "alt": "Tunet i snø med lysslynger"},
              {"w": "w4", "src": "/bilder/vinter-kveld.jpg", "alt": "Gården i snø ved blåtimen"},
              {"w": "w4", "src": "/bilder/historie-arkiv.jpg", "alt": "Gamle svart-hvitt-bilder av gården"},
              {"w": "w4", "src": "/img/arkiv-1970.jpg", "alt": "Gården på 1970- og 80-tallet"},
              {"w": "w4", "src": "/img/gildesalen-solsikker.jpg", "alt": "Solsikker på bordet i Gildesalen"},
              {"w": "w4", "src": "/img/gildesalen-bord-hoy.jpg", "alt": "Langbord i Gildesalen"}
            ]}
          />
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Vil dere se det i virkeligheten?</h2>
              <p style={{ color: "var(--mute)", marginTop: "10px" }}>Vi viser dere gjerne rundt.</p>
            </div>
            <div className="btns">
              <Link className="btn" href="/kontakt">Sjekk dato</Link>
              <a className="btn ghost" href="tel:+4795284333">Ring 952 84 333</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
