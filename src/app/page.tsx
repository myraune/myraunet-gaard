import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "@/components/site/Gallery";
import Segl from "@/components/site/Segl";

export const metadata: Metadata = {
  title: { absolute: "Myraunet Gård - Selskapslokaler på Frosta i Trøndelag" },
  description: "Myraunet Gård på Frosta. Selskapslokaler i gamle gårdsbygninger for bryllup, selskap, julebord, kurs og fotografering.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="cover">
        <img src="/bilder/tunet-sommer.jpg" alt="Tunet mellom de røde bygningene en sommerdag, gjester ved langbord" fetchPriority="high" />
        <div className="cover-in">
          <svg className="t" viewBox="0 0 198.56 71.29" aria-hidden="true">
            <use href="#tegning-tykk"></use>
          </svg>
          <h1>
            <svg className="s" viewBox="0 0 797.2 146.0" role="img" aria-label="Myraunet Gård">
              <use href="#skrift"></use>
            </svg>
          </h1>
          <p className="since">Selskapslokaler på Frosta, siden 1557</p>
          <a className="btn lys" href="#velkommen">Se gården</a>
        </div>
      </section>
      <section id="velkommen" className="welcome">
        <div className="wrap">
          <h2>Feir på et gårdstun som har stått her siden 1557.</h2>
          <p>
            Gildesalen, Grisehuset og Stabburet ligger rundt ett tun på Frosta. Dere leier lokalet, tar med egen mat og drikke, og festen har ingen sluttid.
          </p>
          <form className="quick" action="/kontakt" method="get">
            <select name="type" aria-label="Anledning">
              <option>Bryllup</option>
              <option>Konfirmasjon eller selskap</option>
              <option>Julebord</option>
              <option>Kurs eller konferanse</option>
              <option>Foto eller film</option>
            </select>
            <input type="date" name="dato" aria-label="Dato" />
            <button className="btn" type="submit">Sjekk dato</button>
          </form>
          <div className="usp">
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-vielse"></use></svg>
              <div><b>Bryllupshelg kr 7 000</b><span>Fredag til søndag, inkl. rengjøring</span></div>
            </div>
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-julebord"></use></svg>
              <div><b>Ingen sluttid</b><span>Festen varer så lenge dere vil</span></div>
            </div>
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-langbord"></use></svg>
              <div><b>Egen mat og drikke</b><span>Kjøkkenet følger med</span></div>
            </div>
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-parkering"></use></svg>
              <div><b>120 gjester</b><span>Og parkering til over 100 biler</span></div>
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
                <h3>Selskap</h3>
                <p>Konfirmasjon og familiefest.</p>
              </div>
            </Link>
            <Link href="/julebord">
              <img src="/bilder/tun-vinter.jpg" alt="Tunet i snø med lysslynger" loading="lazy" />
              <div className="tx">
                <svg className="ic" aria-hidden="true"><use href="#i-julebord"></use></svg>
                <h3>Julebord</h3>
                <p>Tømmervegger og snø på tunet.</p>
              </div>
            </Link>
            <Link href="/bedrift">
              <img src="/bilder/gildesalen-sal.jpg" alt="Gildesalen med tømmervegger" loading="lazy" />
              <div className="tx">
                <svg className="ic" aria-hidden="true"><use href="#i-stabbur"></use></svg>
                <h3>Kurs og konferanse</h3>
                <p>Lunsj i Stabburet.</p>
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
          <img className="blend" src="/gemini/tunet-akvarell.jpg" alt="Akvarell av tunet på Myraunet Gård: våningshuset, låven, stabburet og treet" loading="lazy" />
          <div className="body">
            <p className="eyebrow" style={{ margin: "0" }}>Velkommen</p>
            <p className="lead">Vi driver gården sammen og har gjort den klar for de store dagene.</p>
            <p>
              Alt ligger samlet rundt tunet: Gildesalen til middagen, Grisehuset til de mindre selskapene, Stabburet til lunsj og pauser, og plenen til vielsen.
            </p>
            <div className="signatur">
              <Segl className="segl-stempel" />
              <p className="eyebrow" style={{ margin: "0" }}>Hanne og Gustav</p>
            </div>
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Lokaler</p>
              <h2>Tre hus rundt ett tun</h2>
            </div>
            <p>Lei ett lokale eller begge. Stabburet er med som rom for lunsj og pauser.</p>
          </div>
          <div className="halls">
            <Link className="hall" href="/lokaler#gildesalen" style={{ textDecoration: "none" }}>
              <div className="img">
                <img src="/bilder/gildesalen-sal.jpg" alt="Gildesalen pyntet med hvite stoltrekk og tømmervegger" loading="lazy" />
              </div>
              <h3>Gildesalen</h3>
              <p>Den store salen, med tømmervegger og runde stolper.</p>
              <dl>
                <dt>Størrelse</dt>
                <dd>180 kvm</dd>
                <dt>Gjester</dt>
                <dd>ca. 120</dd>
                <dt>Pris</dt>
                <dd>kr 4 000</dd>
              </dl>
            </Link>
            <Link className="hall" href="/lokaler#grisehuset" style={{ textDecoration: "none" }}>
              <div className="img">
                <img src="/bilder/grisehuset.jpg" alt="Grisehuset med bord satt opp i hestesko" loading="lazy" />
              </div>
              <h3>Grisehuset</h3>
              <p>Det mindre lokalet, levert ferdig vasket.</p>
              <dl>
                <dt>Størrelse</dt>
                <dd>80 kvm</dd>
                <dt>Gjester</dt>
                <dd>ca. 35</dd>
                <dt>Pris</dt>
                <dd>kr 2 500</dd>
              </dl>
            </Link>
            <Link className="hall" href="/lokaler#stabburet" style={{ textDecoration: "none" }}>
              <div className="img">
                <img src="/bilder/stabburet.jpg" alt="Det røde stabburet" loading="lazy" />
              </div>
              <h3>Stabburet</h3>
              <p>Det gamle stabburet, brukt som lunsj- eller pauserom.</p>
              <dl>
                <dt>Bruk</dt>
                <dd>Lunsj og pauser</dd>
              </dl>
            </Link>
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Slik booker dere</p>
              <h2>Tre steg til datoen er deres</h2>
            </div>
          </div>
          <div className="steps">
            <div>
              <span className="n">1</span>
              <h3>Sjekk datoen</h3>
              <p>Send oss dato og anledning. Vi svarer vanligvis innen 24 timer.</p>
            </div>
            <div>
              <span className="n">2</span>
              <h3>Kom og se gården</h3>
              <p>Vi viser dere rundt i lokalene og på tunet før dere bestemmer dere.</p>
            </div>
            <div>
              <span className="n">3</span>
              <h3>Datoen er deres</h3>
              <p>Dere ordner mat, pynt og program selv, og vi er en telefon unna.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap line">
          <div>
            <p className="eyebrow">Brukerrekka</p>
            <h2>22 brukere siden 1557</h2>
            <p style={{ color: "var(--mute)", margin: "16px 0 22px", maxWidth: "36ch" }}>
              Fra Torger Myrum til Hanne og Gustav. Slekta som driver gården i dag, kom hit i 1874.
            </p>
            <Link className="btn ghost" href="/historie#brukerrekka">Se hele rekka</Link>
          </div>
          <ol>
            <li className="now"><span>2013–</span>Hanne Askestad Myraune og Gustav Myraune</li>
            <li><span>1982–2012</span>Kjersti Sannes Myraune og Lars Myraune</li>
            <li><span>1941–1982</span>Julianne Sandvik Myraunet og Gustav Johan Myraunet</li>
            <li><span>1913–1941</span>Dina Størset Myraunet og Lars Myraunet</li>
            <li className="more"><span></span>17 brukere til</li>
            <li><span>1557–1559</span>Torger Myrum</li>
          </ol>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap split rev">
          <div className="img">
            <img src="/img/hanne-gustav-gronnsaker.jpg" alt="Hanne og Gustav med kasser av grønnsaker" loading="lazy" />
          </div>
          <div className="body">
            <p className="eyebrow" style={{ margin: "0" }}>Familiebedriften</p>
            <h2>Gården lever fortsatt</h2>
            <p>
              Hanne og Gustav driver både selskapslokalene og RÅGO, matkassene med grønnsaker fra Frosta som pakkes i det gamle fjøset.
            </p>
            <Link className="btn ghost" href="/familiebedriften" style={{ justifySelf: "start" }}>
              Familien og RÅGO
            </Link>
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
              {"w": "w6", "src": "/img/tun-arrangement.jpg", "alt": "Gjester og telt på tunet"},
              {"w": "w6", "src": "/img/gildesalen-bord-6.jpg", "alt": "Bord med blomster i Gildesalen"},
              {"w": "w3", "src": "/bilder/detalj-blomster.jpg", "alt": "Markblomster i vase på et trebord"},
              {"w": "w3", "src": "/img/stemning.jpg", "alt": "Dekket bord mot tømmervegg"},
              {"w": "w3", "src": "/bilder/tunet-sommer.jpg", "alt": "Gjester ved langbord på tunet"},
              {"w": "w3", "src": "/img/detalj-vase.jpg", "alt": "Vase med blomster og glass"}
            ]}
          />
          <p style={{ marginTop: "22px" }}>
            <Link className="btn ghost" href="/galleri">Se alle bildene</Link>
          </p>
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Kom og se gården</h2>
              <p style={{ color: "var(--mute)", marginTop: "10px" }}>
                Vi viser dere gjerne rundt før dere bestemmer dere.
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
