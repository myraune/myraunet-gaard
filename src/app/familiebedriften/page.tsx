import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "@/components/site/Gallery";

export const metadata: Metadata = {
  title: "Familien og RÅGO",
  description: "Hanne og Gustav Myraune driver Myraunet Gård med selskapslokaler, jordbruk og RÅGO, matkasser med grønnsaker fra Frosta pakket i det gamle fjøset.",
  alternates: { canonical: "/familiebedriften" },
};

export default function FamiliebedriftenPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-tun"></use></svg>
              <p className="eyebrow">Familiebedriften</p>
              <h1>Selskap, jord og råvarer på samme gård</h1>
            </div>
            <div className="side">
              <p>
                På Myraunet gård har jorda forsørget mange generasjoner. I dag driver Hanne og Gustav selskapslokalene, åkrene og RÅGO herfra.
              </p>
              <Link className="btn" href="/kontakt">Sjekk dato for selskap</Link>
            </div>
          </div>
          <div className="photo">
            <img src="/img/hanne-gustav-gronnsaker.jpg" alt="Hanne og Gustav med kasser av grønnsaker foran bilen" style={{ objectPosition: "50% 12%" }} />
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap intro">
          <p className="eyebrow">Røtter og drift</p>
          <div className="body">
            <p className="lead">Myraunet gård ligger midt på Frosta, kjent som Trondheims kjøkkenhage.</p>
            <p>
              Her har det vært husdyr og grønnsaker i generasjoner. Driftsbygningen er rehabilitert til selskapslokaler, mens tunet og åkerlappene fortsatt er daglig arbeidsplass. Vi dyrker blant annet potet, gulrot og utvalgte sesonggrønnsaker, og samarbeider tett med andre produsenter på Frosta.
            </p>
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap split">
          <div className="img">
            <img src="/img/raago-pakking.jpg" alt="Pakking av grønnsakskasser i pakkesentralen i det gamle fjøset" loading="lazy" />
          </div>
          <div className="body">
            <p className="eyebrow" style={{ margin: "0" }}>2014</p>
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
      <section className="reveal">
        <div className="wrap split rev">
          <div className="img">
            <img src="/img/raago-hero.jpg" alt="Gustav med en kasse grønnsaker fra RÅGO" loading="lazy" />
          </div>
          <div className="body">
            <p className="eyebrow" style={{ margin: "0" }}>RÅGO</p>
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
      <section className="paper reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Milepæler</p>
              <h2>Ti år med RÅGO</h2>
            </div>
          </div>
          <ul className="events">
            <li>
              <span className="k">2014</span>
              <h3>Oppstart</h3>
              <p>Lansert under Trøndersk Matfestival. De første 50 abonnementene solgt.</p>
            </li>
            <li>
              <span className="k">2015</span>
              <h3>Vekst</h3>
              <p>Fra 150 til 600 kunder fram til 2017. Fjøset tas i bruk som pakkesentral.</p>
            </li>
            <li>
              <span className="k">2018</span>
              <h3>Bygdeutviklingsprisen</h3>
              <p>Tildelt Bygdeutviklingsprisen for Trøndelag.</p>
            </li>
            <li>
              <span className="k">2019</span>
              <h3>Gasellebedrift</h3>
              <p>Kåret til Gasellebedrift fire år på rad, 2019 til 2022.</p>
            </li>
            <li>
              <span className="k">2022</span>
              <h3>Bærekraftsprisen</h3>
              <p>Bærekraftsprisen på Trøndersk Matfestival.</p>
            </li>
            <li>
              <span className="k">2024</span>
              <h3>Ti år</h3>
              <p>Ti år med RÅGO, og stabil drift.</p>
            </li>
          </ul>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">I bilder</p>
              <h2>Fra pakking til levering</h2>
            </div>
          </div>
          <Gallery
            items={[
              {"w": "w6", "src": "/img/raago-team.jpg", "alt": "RÅGO-teamet med grønnsaker i pakkesentralen"},
              {"w": "w6", "src": "/img/raago-aker.jpg", "alt": "Hanne og Gustav i grønnsaksåkeren"},
              {"w": "w4", "src": "/img/raago-kasser.jpg", "alt": "Ferdigpakkede kasser med grønnsaker"},
              {"w": "w4", "src": "/img/raago-dor.jpg", "alt": "Levering av en kasse på døra"},
              {"w": "w4", "src": "/img/raago-stand.jpg", "alt": "RÅGO-stand med grønnsaker fra Trøndelag"},
              {"w": "w6", "src": "/img/raago-vinter.jpg", "alt": "Varebil foran fjøset om vinteren"},
              {"w": "w6", "src": "/img/raago-tun.jpg", "alt": "Tunet med våningshuset og det røde fjøset"}
            ]}
          />
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Spørsmål</p>
              <h2>RÅGO og gården</h2>
            </div>
          </div>
          <div className="faq">
            <details>
              <summary>Hvordan henger RÅGO sammen med Myraunet gård?</summary>
              <p>
                RÅGO er merkevaren til Trondheims Kjøkkenhage AS, etablert på gården. Gården er base for både selskapslokalene og RÅGO.
              </p>
            </details>
            <details>
              <summary>Kan dere levere mat til arrangementet hos dere?</summary>
              <p>
                Etter kapasitet og i sesong kan RÅGO og samarbeidspartnere bidra med lokale råvarer og servering. Dette avklares ved booking.
              </p>
            </details>
            <details>
              <summary>Hva betyr sesongbasert?</summary>
              <p>
                Når en råvare er ute av sesong, venter vi til den er tilbake. Det gir bedre smak, mindre svinn og kortere vei fra jord til bord.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Vil dere feire på gården?</h2>
              <p style={{ color: "var(--mute)", marginTop: "10px" }}>
                Send oss datoen, så svarer vi vanligvis innen 24 timer.
              </p>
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
