import Link from "next/link";
import Avslutning from "@/components/site/Avslutning";
import Bilde from "@/components/site/Bilde";
import Sidetopp from "@/components/site/Sidetopp";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Lokale til konfirmasjon, familiefest og bursdag på Frosta",
  beskrivelse: "Lei selskapslokale på Myraunet Gård til konfirmasjon, familiefest eller bursdag. Gildesalen inntil 100 gjester, Grisehuset ca. 35. Egen mat og drikke.",
  sti: "/selskap",
  bilde: "/bilder/gildesalen-langbord.jpg",
  alt: "Langbord med markblomster og lys i Gildesalen",
});

export default function SelskapPage() {
  return (
    <>
      <Sidetopp
        sti="/selskap"
        navn="Selskap"
        tittel="Konfirmasjon, bursdag og familiefest"
        tekst="Samle hele familien ved langbord i Gildesalen, eller de nærmeste i Grisehuset. Dere tar med egen mat og drikke."
        bilde={{ src: "/bilder/gildesalen-langbord.jpg", alt: "Langbord med markblomster og lys i Gildesalen" }}
      >
        <Link className="btn" href="/kontakt">Sjekk om datoen er ledig</Link>
      </Sidetopp>
      <section className="paper reveal">
        <div className="wrap">
          <h2 className="over">Stort eller lite selskap</h2>
          <div className="halls">
            <Link className="hall" href="/lokaler#gildesalen">
              <div className="img"><Bilde src="/bilder/gildesalen-sal.jpg" alt="Gildesalen pyntet med hvite stoltrekk og tømmervegger" /></div>
              <h3>Gildesalen</h3>
              <p>Den store salen, med tømmervegger og runde stolper. 180 kvm.</p>
              <dl>
                <div><dt>Gjester</dt><dd>inntil 100</dd></div>
                <div><dt>Pris</dt><dd>kr 4 000</dd></div>
                <div><dt>Rengjøring</dt><dd>kr 1 000</dd></div>
              </dl>
            </Link>
            <Link className="hall" href="/lokaler#grisehuset">
              <div className="img"><Bilde src="/bilder/grisehuset.jpg" alt="Grisehuset med bord satt opp i hestesko" /></div>
              <h3>Grisehuset</h3>
              <p>Det mindre lokalet, levert ferdig vasket. 80 kvm.</p>
              <dl>
                <div><dt>Gjester</dt><dd>ca. 35</dd></div>
                <div><dt>Pris</dt><dd>kr 2 500</dd></div>
                <div><dt>Begge lokaler</dt><dd>kr 5 000</dd></div>
              </dl>
            </Link>
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <h2 className="over">Slik fungerer det</h2>
          <ul className="incl">
            <li><b>Egen mat og drikke</b><span>Kjøkkenet følger med, og dekketøy til 100. Kjøkkenhjelp kr 300 per time.</span></li>
            <li><b>Egen pynt</b><span>Dere pynter som dere vil.</span></li>
            <li><b>Parkering</b><span>Plass til over 100 biler.</span></li>
          </ul>
        </div>
      </section>
      <Avslutning tittel="Når skal dere feire?" tekst="Send datoen og antall gjester, så svarer vi raskt." />
    </>
  );
}
