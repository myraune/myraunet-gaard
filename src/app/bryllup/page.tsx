import Link from "next/link";
import Avslutning from "@/components/site/Avslutning";
import Faq from "@/components/site/Faq";
import Gallery from "@/components/site/Gallery";
import Sidetopp from "@/components/site/Sidetopp";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Bryllupslokale på gård i Trøndelag",
  beskrivelse: "Bryllup på Myraunet Gård på Frosta. Dere har gården fra torsdag til søndag for kr 10 000 inkl. vask og mva. Vielse på tunet, inntil 100 gjester, ingen sluttid.",
  sti: "/bryllup",
  bilde: "/bilder/tun-bryllup.jpg",
  alt: "Bryllupsfølge ved langbord foran den røde låven",
});

export default function BryllupPage() {
  return (
    <>
      <Sidetopp
        sti="/bryllup"
        navn="Bryllup"
        tittel="Bryllup med hele helga på gården"
        tekst="Dere har gården fra torsdag til søndag, med vielse på tunet og fest uten sluttid. Kr 10 000 inkludert vask og mva."
        bilde={{ src: "/bilder/tun-bryllup.jpg", alt: "Bryllupsfølge ved langbord foran den røde låven" }}
      >
        <Link className="btn" href="/kontakt?type=Bryllup">Sjekk om datoen er ledig</Link>
      </Sidetopp>
      <section className="paper reveal">
        <div className="wrap">
          <h2 className="over">Torsdag til søndag</h2>
          <div className="steps">
            <div>
              <p className="naar">Torsdag og fredag</p>
              <h3>Pynt og rigg</h3>
              <p>Dere kommer når det passer, dekker bord og pynter i ro og mak.</p>
            </div>
            <div>
              <p className="naar">Lørdag</p>
              <h3>Vielse og fest</h3>
              <p>Vielse på tunet om været tillater det, middag i Gildesalen og fest uten sluttid.</p>
            </div>
            <div>
              <p className="naar">Søndag</p>
              <h3>Rydding og hjemreise</h3>
              <p>Dere rydder i eget tempo. Vasken er med i prisen.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <h2 className="over">Slik ser det ut</h2>
          <Gallery
            rader={[
              [
                { src: "/img/gildesalen-dekket-bred.jpg", alt: "Gildesalen dekket til bryllup med hvite stoltrekk" },
                { src: "/img/gildesalen-bord-hoy.jpg", alt: "Langbord med blomster og bordnummer" },
                { src: "/bilder/gildesalen-langbord.jpg", alt: "Markblomster og lys på langbordet i Gildesalen" },
              ],
              [
                { src: "/bilder/detalj-bord.jpg", alt: "Borddekking mot tømmervegg" },
                { src: "/img/detalj-glass.jpg", alt: "Hvite og røde blomster mellom glassene" },
                { src: "/bilder/detalj-blomster.jpg", alt: "Markblomster i vase" },
                { src: "/img/bord-blomster.jpg", alt: "Solsikker i vase på festbordet" },
              ],
            ]}
          />
        </div>
      </section>
      <section className="reveal tett">
        <div className="wrap">
          <h2 className="over">Dette får dere</h2>
          <ul className="incl">
            <li><b>Gildesalen</b><span>180 kvm og plass til inntil 100 gjester.</span></li>
            <li><b>Vielse på tunet</b><span>Seremonien kan stå ute mellom husene.</span></li>
            <li><b>Egen mat og drikke</b><span>Kjøkkenet følger med. Kjøkkenhjelp kr 300 per time.</span></li>
            <li><b>Ingen sluttid</b><span>Festen varer så lenge dere vil.</span></li>
            <li><b>Vask og dekketøy</b><span>Vasken er med i helgeprisen, og vi har dekketøy til 100 personer.</span></li>
            <li><b>Parkering</b><span>Plass til over 100 biler.</span></li>
          </ul>
        </div>
      </section>
      <section className="paper reveal">
        <Faq
          tittel="Det de fleste lurer på"
          items={[
            { q: "Kan vi ha med egen mat og drikke?", a: "Ja. Dere står fritt til å velge mat, drikke og hvem som serverer. Kjøkkenet følger med, og kjøkkenhjelp kan leies for kr 300 per time." },
            { q: "Er det sluttid?", a: "Nei, det er ingen sluttid." },
            { q: "Kan vielsen være ute?", a: "Ja, vielse på tunet går fint når været tillater det." },
            { q: "Hvor skal gjestene sove?", a: "Gården har ikke egne senger, men Frosta har hotell, leiligheter og sjøbuer i nærheten. Se siden om overnatting." },
            { q: "Hvor mange biler er det plass til?", a: "Over 100." },
          ]}
        />
      </section>
      <Avslutning tittel="Er datoen deres ledig?" tekst="Send oss datoen, så svarer vi så fort vi kan." />
    </>
  );
}
