import Link from "next/link";
import Avslutning from "@/components/site/Avslutning";
import Bilde from "@/components/site/Bilde";
import Sidetopp from "@/components/site/Sidetopp";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Selskapslokaler til leie på Frosta",
  beskrivelse: "Gildesalen er 180 kvm og tar inntil 100 gjester. Grisehuset er 80 kvm og tar ca. 35. Begge ligger på Myraunet Gård på Frosta, med kjøkken og parkering.",
  sti: "/lokaler",
  bilde: "/img/gildesalen-dekket-bred.jpg",
  alt: "Gildesalen dekket med lange bord og hvite stoltrekk",
});

export default function LokalerPage() {
  return (
    <>
      <Sidetopp
        sti="/lokaler"
        navn="Lokaler"
        tittel="Gildesalen og Grisehuset"
        tekst="Gildesalen til de store selskapene, Grisehuset til de små eller som ekstra plass."
        bilde={{ src: "/bilder/tunet-sommer.jpg", alt: "Tunet mellom de røde bygningene, gjester ved langbord" }}
      >
        <Link className="btn" href="/kontakt">Sjekk om datoen er ledig</Link>
      </Sidetopp>
      <section id="gildesalen" className="paper reveal">
        <div className="wrap split">
          <div className="img"><Bilde src="/img/gildesalen-dekket-bred.jpg" alt="Gildesalen dekket med lange bord og hvite stoltrekk" /></div>
          <div className="body">
            <h2>Gildesalen</h2>
            <p>
              Den store salen ligger i gammelfjøset i låven fra 1923, med tømmervegger og runde stolper. Kjøkkenet følger med, vi har dekketøy til 100 personer, og kjøkkenhjelp kan leies for kr 300 per time.
            </p>
            <table><tbody>
              <tr><td>Størrelse</td><td>180 kvm, inntil 100 gjester</td></tr>
              <tr><td>Leie</td><td>kr 4 000</td></tr>
              <tr><td>Tre dager eller mer</td><td>kr 6 000</td></tr>
              <tr><td>Rengjøring</td><td>kr 1 000</td></tr>
            </tbody></table>
          </div>
        </div>
      </section>
      <section id="grisehuset" className="reveal">
        <div className="wrap split rev">
          <div className="img"><Bilde src="/bilder/grisehuset.jpg" alt="Grisehuset med bord satt opp i hestesko" /></div>
          <div className="body">
            <h2>Grisehuset</h2>
            <p>Det mindre lokalet, levert ferdig vasket. Passer til mindre selskap, eller som ekstra plass og mingleområde.</p>
            <table><tbody>
              <tr><td>Størrelse</td><td>80 kvm, ca. 35 gjester</td></tr>
              <tr><td>Leie</td><td>kr 2 500</td></tr>
              <tr><td>Rengjøring</td><td>kr 500</td></tr>
              <tr><td>Sammen med Gildesalen</td><td>kr 5 000</td></tr>
            </tbody></table>
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap">
          <h2 className="over">Ute på tunet</h2>
          <ul className="incl">
            <li><b>Vielse</b><span>Seremonien kan stå ute mellom husene.</span></li>
            <li><b>Treet midt på tunet</b><span>Samlingspunkt til bilder og mingling.</span></li>
            <li><b>Parkering</b><span>Plass til over 100 biler.</span></li>
          </ul>
        </div>
      </section>
      <Avslutning tittel="Vil dere se lokalene?" tekst="Ring eller send oss en dato, så avtaler vi en visning." />
    </>
  );
}
