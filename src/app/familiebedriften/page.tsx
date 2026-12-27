import Link from "next/link";
import Avslutning from "@/components/site/Avslutning";
import Bilde from "@/components/site/Bilde";
import Faq from "@/components/site/Faq";
import Gallery from "@/components/site/Gallery";
import Sidetopp from "@/components/site/Sidetopp";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Familien og RÅGO",
  beskrivelse: "Hanne og Gustav Myraune driver Myraunet Gård på Frosta med selskapslokaler, jordbruk og RÅGO, matkasser med grønnsaker pakket i det gamle fjøset.",
  sti: "/familiebedriften",
  bilde: "/img/hanne-gustav-gronnsaker.jpg",
  alt: "Hanne og Gustav med kasser av grønnsaker foran bilen",
});

const milepaeler = [
  ["2014", "Oppstart", "Lansert under Trøndersk Matfestival. De første 50 abonnementene solgt."],
  ["2015", "Vekst", "Fra 150 til 600 kunder fram til 2017. Fjøset tas i bruk som pakkesentral."],
  ["2018", "Bygdeutviklingsprisen", "Tildelt Bygdeutviklingsprisen for Trøndelag."],
  ["2019", "Gasellebedrift", "Kåret til Gasellebedrift fire år på rad, 2019 til 2022."],
  ["2022", "Bærekraftsprisen", "Bærekraftsprisen på Trøndersk Matfestival."],
  ["2024", "Ti år", "Ti år med RÅGO, og stabil drift."],
];

export default function FamiliebedriftenPage() {
  return (
    <>
      <Sidetopp
        sti="/familiebedriften"
        navn="Familien og RÅGO"
        tittel="Selskap, jord og råvarer på samme gård"
        tekst="På Myraunet gård har jorda forsørget mange generasjoner. I dag driver Hanne og Gustav selskapslokalene, åkrene og RÅGO herfra."
        bilde={{ src: "/img/hanne-gustav-gronnsaker.jpg", alt: "Hanne og Gustav med kasser av grønnsaker foran bilen" }}
      >
        <Link className="btn" href="/kontakt">Sjekk dato for selskap</Link>
        <Link className="btn ghost" href="/i-avisa">Les om oss i avisa</Link>
      </Sidetopp>
      <section className="paper reveal">
        <div className="wrap split">
          <div className="img"><Bilde src="/img/raago-aker.jpg" alt="Hanne og Gustav i grønnsaksåkeren" /></div>
          <div className="body">
            <h2>Myraunet gård ligger midt på Frosta, kjent som Trondheims kjøkkenhage</h2>
            <p>
              Her har det vært husdyr og grønnsaker i generasjoner. Driftsbygningen er rehabilitert til selskapslokaler, mens tunet og åkerlappene fortsatt er daglig arbeidsplass. Vi dyrker blant annet potet, gulrot og utvalgte sesonggrønnsaker, og samarbeider tett med andre produsenter på Frosta.
            </p>
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap split rev">
          <div className="img"><Bilde src="/img/raago-pakking.jpg" alt="Pakking av grønnsakskasser i pakkesentralen i det gamle fjøset" /></div>
          <div className="body">
            <h2>Fra fjøs til pakkesentral</h2>
            <p>
              I 2014 gjorde Hanne og Gustav en enkel idé til handling: koble lokale råvarer direkte til folk. Det gamle kufjøset ble bygget om til kjølelager og pakkesentral, og RÅGO ble til.
            </p>
            <p>
              Samtidig utviklet de gården videre som møteplass. Resultatet er et sted der selskap, jord og råvarer henger naturlig sammen.
            </p>
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap split">
          <div className="img"><Bilde src="/img/raago-hero.jpg" alt="Gustav med en kasse grønnsaker fra RÅGO" /></div>
          <div className="body">
            <h2>Matkasser fra Frosta</h2>
            <p>
              RÅGO er merkevaren til Trondheims Kjøkkenhage AS, etablert på Myraunet gård i 2014. Konseptet er sesongbaserte matkasser med grønnsaker og lokalmat fra Frosta og resten av Trøndelag, levert hjem.
            </p>
            <p>
              I sesong løfter RÅGO fram rundt 100 ulike grønnsakstyper og samarbeider med over 50 produsenter i regionen. Kassene er solide gjenbrukskasser som vaskes og desinfiseres. RÅGO leverer i Trondheimsregionen, fra Melhus og Buvika i sør til Steinkjer i nord.
            </p>
          </div>
        </div>
      </section>
      <section className="reveal tid">
        <div className="wrap">
          <h2 className="over">Ti år med RÅGO</h2>
          <div className="years">
            {milepaeler.map(([ar, hva, tekst]) => (
              <div key={ar}>
                <b>{ar}</b>
                <h3>{hva}</h3>
                <p>{tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="reveal tett">
        <div className="wrap">
          <h2 className="over">Fra pakking til levering</h2>
          <Gallery
            rader={[
              [
                { src: "/img/raago-team.jpg", alt: "RÅGO-teamet med grønnsaker i pakkesentralen" },
                { src: "/img/raago-kasser.jpg", alt: "Ferdigpakkede kasser med grønnsaker" },
                { src: "/img/raago-dor.jpg", alt: "Levering av en kasse på døra" },
              ],
              [
                { src: "/img/raago-stand.jpg", alt: "RÅGO-stand med grønnsaker fra Trøndelag" },
                { src: "/img/raago-vinter.jpg", alt: "Varebil foran fjøset om vinteren" },
                { src: "/img/raago-tun.jpg", alt: "Tunet med våningshuset og det røde fjøset" },
              ],
            ]}
          />
        </div>
      </section>
      <section className="paper reveal">
        <Faq
          tittel="Spørsmål om RÅGO og gården"
          items={[
            { q: "Hvordan henger RÅGO sammen med Myraunet gård?", a: "RÅGO er merkevaren til Trondheims Kjøkkenhage AS, etablert på gården. Gården er base for både selskapslokalene og RÅGO." },
            { q: "Kan dere levere mat til arrangementet hos dere?", a: "Etter kapasitet og i sesong kan RÅGO og samarbeidspartnere bidra med lokale råvarer og servering. Dette avklares ved booking." },
            { q: "Hva betyr sesongbasert?", a: "Når en råvare er ute av sesong, venter vi til den er tilbake. Det gir bedre smak, mindre svinn og kortere vei fra jord til bord." },
          ]}
        />
      </section>
      <Avslutning tittel="Vil dere feire på gården?" tekst="Send oss datoen, så svarer vi vanligvis innen 24 timer." />
    </>
  );
}
