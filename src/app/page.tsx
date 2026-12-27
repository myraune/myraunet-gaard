import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "@/components/site/Gallery";

export const metadata: Metadata = {
  title: { absolute: "Myraunet Gård - Selskapslokaler på Frosta i Trøndelag" },
  description: "Myraunet Gård på Frosta. Selskapslokaler i gamle gårdsbygninger for bryllup, konfirmasjon, familiefest, bursdag, foto og film.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="cover">
        <img src="/bilder/tunet-sommer.jpg" alt="Tunet mellom de røde bygningene en sommerdag, gjester ved langbord" fetchPriority="high" />
        <div className="cover-in">
          <h1>
            <svg className="s" viewBox="0 0 797.2 146.0" role="img" aria-label="Myraunet Gård">
              <use href="#skrift"></use>
            </svg>
          </h1>
          <p className="since">Selskapslokaler på Frosta</p>
          <a className="btn lys" href="#velkommen">Se gården</a>
        </div>
      </section>
      <section id="velkommen" className="welcome">
        <div className="wrap">
          <h2>Et klassisk trøndertun, en fin ramme rundt ditt selskap.</h2>
          <p>
            Gildesalen ligger i låven fra 1923, og er et rustikt selskapslokale med tømmervegger i gammelfjøset på gården. Passer godt for enhver anledning.
          </p>
          <form className="quick" action="/kontakt" method="get">
            <select name="type" aria-label="Anledning">
              <option>Bryllup</option>
              <option>Konfirmasjon</option>
              <option>Familiefest</option>
              <option>Bursdagsfest</option>
              <option>Foto og film</option>
            </select>
            <input type="date" name="dato" aria-label="Dato" />
            <button className="btn" type="submit">Sjekk dato</button>
          </form>
          <div className="usp tre">
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-vielse"></use></svg>
              <div><b>Bryllupshelg kr 10 000</b><span>Torsdag til søndag, inkl. vask og mva.</span></div>
            </div>
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-langbord"></use></svg>
              <div><b>Kjøkken til disposisjon</b><span>Dekketøy til 100 personer</span></div>
            </div>
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-fjos"></use></svg>
              <div><b>Inntil 100 personer</b><span>I Gildesalen</span></div>
            </div>
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Hva skal dere feire?</p>
              <h2>Ett tun, mange anledninger</h2>
            </div>
          </div>
          <div className="occ">
            <Link className="big" href="/bryllup">
              <img src="/img/gildesalen-dekket-bred.jpg" alt="Gildesalen dekket til bryllup" loading="lazy" />
              <div className="tx">
                <svg className="ic" aria-hidden="true"><use href="#i-vielse"></use></svg>
                <h3>Bryllup</h3>
                <p>Hele helga, vielse på tunet og middag i Gildesalen.</p>
              </div>
            </Link>
            <Link href="/selskap">
              <img src="/bilder/gildesalen-langbord.jpg" alt="Langbord med markblomster" loading="lazy" />
              <div className="tx">
                <svg className="ic" aria-hidden="true"><use href="#i-langbord"></use></svg>
                <h3>Konfirmasjon</h3>
                <p>Langbord til hele familien.</p>
              </div>
            </Link>
            <Link href="/selskap">
              <img src="/img/tun-arrangement.jpg" alt="Gjester og telt på tunet" loading="lazy" />
              <div className="tx">
                <svg className="ic" aria-hidden="true"><use href="#i-tun"></use></svg>
                <h3>Familiefest</h3>
                <p>Inne i Gildesalen og ute på tunet.</p>
              </div>
            </Link>
            <Link href="/selskap">
              <img src="/bilder/gildesalen-sal.jpg" alt="Gildesalen med tømmervegger" loading="lazy" />
              <div className="tx">
                <svg className="ic" aria-hidden="true"><use href="#i-bukett"></use></svg>
                <h3>Bursdagsfest</h3>
                <p>Dere pynter som dere vil.</p>
              </div>
            </Link>
            <Link href="/foto-og-film">
              <img src="/bilder/hovedhuset-trapp.jpg" alt="Steintrappen opp til våningshuset" loading="lazy" />
              <div className="tx">
                <svg className="ic" aria-hidden="true"><use href="#i-kamera"></use></svg>
                <h3>Foto og film</h3>
                <p>Lei gården som location.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "0" }}>
        <div className="wrap paint">
          <img src="/bilder/gaarden-skilt.jpg" width={1800} height={1200} alt="Skiltet Myraunet Gård på plenen foran den røde låven og det hvite våningshuset" loading="lazy" />
          <div className="body">
            <p className="eyebrow" style={{ margin: "0" }}>Velkommen</p>
            <h2>Vi gir deg rammene til den store dagen</h2>
            <p>
              Vertskapet, Hanne og Gustav, er tilgjengelige for deg hele dagen. Trenger du litt ekstra plass, kan du også leie det gamle grisehuset, for eksempel som mingleområde.
            </p>
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <h2>Slik booker dere</h2>
            </div>
          </div>
          <div className="steps">
            <div>
              <span className="n">1</span>
              <h3>Sjekk datoen</h3>
              <p>Send oss en epost, vi svarer vanligvis innen 24 timer.</p>
            </div>
            <div>
              <span className="n">2</span>
              <h3>Kom og se</h3>
              <p>Vi viser dere rundt i lokalene og på tunet når dere spør.</p>
            </div>
            <div>
              <span className="n">3</span>
              <h3>Den store dagen</h3>
              <p>Dere får tilgang til lokalet etter avtale, pynter og ordner servering etter eget ønske.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Galleri</p>
              <h2>Fra gården</h2>
            </div>
          </div>
          <Gallery
            items={[
              {"w": "w6", "src": "/bilder/tun-bryllup.jpg", "alt": "Bryllupsfølge ved langbord foran den røde låven"},
              {"w": "w6", "src": "/img/gildesalen-bord-6.jpg", "alt": "Bord med blomster i Gildesalen"},
              {"w": "w3", "src": "/bilder/detalj-blomster.jpg", "alt": "Markblomster i vase på et trebord"},
              {"w": "w3", "src": "/img/stemning.jpg", "alt": "Dekket bord mot tømmervegg"},
              {"w": "w3", "src": "/bilder/tunet-sommer.jpg", "alt": "Gjester ved langbord på tunet"},
              {"w": "w3", "src": "/img/detalj-vase.jpg", "alt": "Vase med blomster og glass"}
            ]}
          />
          <div className="knapper">
            <Link className="btn" href="/kontakt">Kontakt oss</Link>
            <Link className="btn ghost" href="/galleri">Se alle bildene</Link>
          </div>
        </div>
      </section>
    </>
  );
}
