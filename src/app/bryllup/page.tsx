import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "@/components/site/Gallery";

export const metadata: Metadata = {
  title: "Bryllup",
  description: "Bryllup på Myraunet Gård: hele helga torsdag til søndag for kr 10 000 inkl. vask og mva. Vielse på tunet, ingen sluttid.",
  alternates: { canonical: "/bryllup" },
};

export default function BryllupPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-vielse"></use></svg>
              <p className="eyebrow">Bryllup</p>
              <h1>Hele helga på gården</h1>
            </div>
            <div className="side">
              <p>
                Dere har gården fra torsdag til søndag, med vielse på tunet og fest uten sluttid. Kr 10 000 inkludert vask og mva.
              </p>
              <Link className="btn" href="/kontakt">Sjekk om datoen er ledig</Link>
            </div>
          </div>
          <div className="photo">
            <img src="/bilder/tun-bryllup.jpg" alt="Bryllupsfølge ved langbord foran den røde låven" />
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Helga</p>
              <h2>Torsdag til søndag</h2>
            </div>
            <p>Dere har god tid. Ingen trenger å stresse med rigging eller rydding.</p>
          </div>
          <div className="days">
            <div className="day">
              <span className="n">Torsdag og fredag</span>
              <h3>Pynt og rigg</h3>
              <p>Dere kommer når det passer, dekker bord og pynter i ro og mak.</p>
            </div>
            <div className="day">
              <span className="n">Lørdag</span>
              <h3>Vielse og fest</h3>
              <p>Vielse på tunet om været tillater det, middag i Gildesalen og fest uten sluttid.</p>
            </div>
            <div className="day">
              <span className="n">Søndag</span>
              <h3>Rydding og hjemreise</h3>
              <p>Dere rydder i eget tempo. Vasken er med i prisen.</p>
            </div>
          </div>
          <div className="wed">
            <div>
              <p className="eyebrow" style={{ marginBottom: "6px" }}>Hele helga, torsdag til søndag</p>
              <b>kr 10 000</b>
              {" "}
              <span style={{ color: "var(--mute)" }}>inkl. vask og mva.</span>
            </div>
            <Link className="btn" href="/kontakt">Sjekk datoen deres</Link>
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Inkludert</p>
              <h2>Dette får dere</h2>
            </div>
          </div>
          <ul className="incl">
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-fjos"></use></svg>
              <div><b>Gildesalen</b><span>180 kvm og plass til inntil 100 gjester.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-vielse"></use></svg>
              <div><b>Vielse på tunet</b><span>Seremonien kan stå ute mellom husene.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-langbord"></use></svg>
              <div>
                <b>Egen mat og drikke</b>
                <span>Kjøkkenet følger med. Kjøkkenhjelp kr 300 per time.</span>
              </div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-julebord"></use></svg>
              <div><b>Ingen sluttid</b><span>Festen varer så lenge dere vil.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-bukett"></use></svg>
              <div><b>Vask og dekketøy</b><span>Vasken er med i helgeprisen, og vi har dekketøy til 100 personer.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-parkering"></use></svg>
              <div><b>Parkering</b><span>Plass til over 100 biler.</span></div>
            </li>
          </ul>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Galleri</p>
              <h2>Bryllup på gården</h2>
            </div>
          </div>
          <Gallery
            items={[
              {"w": "w6", "src": "/bilder/tun-bryllup.jpg", "alt": "Bryllupsfølge ved langbord foran låven"},
              {"w": "w6", "src": "/img/gildesalen-bord-6.jpg", "alt": "Bord med blomster og bordnummer i Gildesalen"},
              {"w": "w4", "src": "/bilder/detalj-blomster.jpg", "alt": "Markblomster i vase"},
              {"w": "w4", "src": "/bilder/detalj-bord.jpg", "alt": "Borddekking mot tømmervegg"},
              {"w": "w4", "src": "/bilder/hovedhuset-trapp.jpg", "alt": "Steintrappen til våningshuset"}
            ]}
          />
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Spørsmål</p>
              <h2>Det de fleste lurer på</h2>
            </div>
          </div>
          <div className="faq">
            <details>
              <summary>Kan vi ha med egen mat og drikke?</summary>
              <p>
                Ja. Dere står fritt til å velge mat, drikke og hvem som serverer. Kjøkkenet følger med, og kjøkkenhjelp kan leies for kr 300 per time.
              </p>
            </details>
            <details>
              <summary>Er det sluttid?</summary>
              <p>Nei, det er ingen sluttid.</p>
            </details>
            <details>
              <summary>Kan vielsen være ute?</summary>
              <p>Ja, vielse på tunet går fint når været tillater det.</p>
            </details>
            <details>
              <summary>Hvor skal gjestene sove?</summary>
              <p>
                Gården har ikke egne senger, men Frosta har hotell, leiligheter og sjøbuer i nærheten. Se siden om overnatting.
              </p>
            </details>
            <details>
              <summary>Hvor mange biler er det plass til?</summary>
              <p>Over 100.</p>
            </details>
          </div>
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Er datoen deres ledig?</h2>
              <p style={{ color: "var(--mute)", marginTop: "10px" }}>
                Send oss datoen, så svarer vi så fort vi kan.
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
