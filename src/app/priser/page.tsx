import Avslutning from "@/components/site/Avslutning";
import Bilde from "@/components/site/Bilde";
import { Brodsmuler } from "@/components/site/Sidetopp";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Priser på selskapslokaler og bryllup",
  beskrivelse: "Bryllupshelg kr 10 000, Gildesalen kr 4 000, Grisehuset kr 2 500, begge lokaler kr 5 000. Alle priser på Myraunet Gård er inkludert mva.",
  sti: "/priser",
  bilde: "/bilder/gildesalen-sal.jpg",
  alt: "Gildesalen med tømmervegger",
});

const priser: [string, string, string?][] = [
  ["Bryllupshelg", "kr 10 000", "Torsdag til søndag, inkl. vask"],
  ["Gildesalen", "kr 4 000", "kr 6 000 ved 3 dager eller mer"],
  ["Grisehuset", "kr 2 500", "Ferdig vasket"],
  ["Begge lokaler", "kr 5 000"],
  ["Rengjøring", "kr 1 000 / 500", "Gildesalen / Grisehuset"],
  ["Kjøkkenhjelp", "kr 300 per time"],
  ["Foto og film", "Etter avtale", "Halv eller hel dag"],
];

export default function PriserPage() {
  return (
    <>
      <Brodsmuler sti="/priser" navn="Priser" />
      <section className="todelt">
        <div className="wrap">
          <div>
            <h1>Enkle priser</h1>
            <p>Dere leier lokalet og tar med egen mat og drikke. Alle priser er inkludert mva.</p>
            <div className="img"><Bilde src="/bilder/gildesalen-sal.jpg" alt="Gildesalen med tømmervegger og langbord" forst /></div>
          </div>
          <table className="prisliste"><tbody>
            {priser.map(([hva, pris, info]) => (
              <tr key={hva}>
                <td>{hva}{info && <small>{info}</small>}</td>
                <td>{pris}</td>
              </tr>
            ))}
          </tbody></table>
        </div>
      </section>
      <Avslutning tittel="Klar til å sjekke datoen?" tekst="Vi svarer vanligvis innen 24 timer." />
    </>
  );
}
