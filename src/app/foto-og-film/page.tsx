import type { Metadata } from "next";
import InquiryForm from "@/components/site/InquiryForm";

export const metadata: Metadata = {
  title: "Foto og film",
  description: "Lei Myraunet Gård som location til reklamefilm, produktbilder, motefoto og andre opptak. Røde gårdsbygninger, tømmervegger og tun på Frosta.",
  alternates: { canonical: "/foto-og-film" },
};

export default function FotoOgFilmPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-kamera"></use></svg>
              <p className="eyebrow">Foto og film</p>
              <h1>Gården som location</h1>
            </div>
            <div className="side">
              <p>
                Lei tunet, husene og lokalene til reklamefilm, produktbilder, photoshoots og andre opptak. Halv eller hel dag.
              </p>
              <a className="btn" href="#foresporsel">Send forespørsel</a>
            </div>
          </div>
          <div className="photo">
            <img src="/bilder/vinter-kveld.jpg" alt="Gården i snø ved blåtimen" style={{ objectPosition: "50% 80%" }} />
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Motiver</p>
              <h2>Dette kan dere filme og fotografere</h2>
            </div>
            <p>Alt ligger samlet rundt ett tun, så crewet slipper å flytte seg langt mellom oppsettene.</p>
          </div>
          <div className="motiv">
            <div>
              <div className="img">
                <img src="/bilder/tunet-sommer.jpg" alt="Røde gårdsbygninger rundt tunet" loading="lazy" />
              </div>
              <h3>Røde gårdsbygninger</h3>
              <p>Låve, fjøs og tun med klassisk trøndersk gårdsuttrykk.</p>
            </div>
            <div>
              <div className="img">
                <img src="/bilder/gildesalen-sal.jpg" alt="Tømmervegger og runde stolper i Gildesalen" loading="lazy" />
              </div>
              <h3>Tømmer og stolper</h3>
              <p>Gildesalen har tømmervegger og runde stolper, fint for varme interiørbilder.</p>
            </div>
            <div>
              <div className="img">
                <img src="/bilder/hovedhuset-trapp.jpg" alt="Steintrappen opp til det hvite våningshuset" loading="lazy" />
              </div>
              <h3>Våningshuset</h3>
              <p>Hvitt hus med steintrapp og hage.</p>
            </div>
            <div>
              <div className="img">
                <img src="/bilder/stabburet.jpg" alt="Det røde stabburet" loading="lazy" />
              </div>
              <h3>Stabburet</h3>
              <p>Gammelt rødt stabbur på tunet.</p>
            </div>
            <div>
              <div className="img">
                <img src="/bilder/tun-vinter.jpg" alt="Tunet i snø med lysslynger" loading="lazy" />
              </div>
              <h3>Vinter</h3>
              <p>Snø på tunet gir et helt annet motiv enn sommeren.</p>
            </div>
            <div>
              <div className="img">
                <img src="/bilder/detalj-bord.jpg" alt="Borddekking mot tømmervegg" loading="lazy" />
              </div>
              <h3>Detaljer</h3>
              <p>Langbord, tømmervegger og gamle materialer til produktbilder.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Slik fungerer det</p>
              <h2>Enkel leie for produksjoner</h2>
            </div>
          </div>
          <ul className="incl">
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-kamera"></use></svg>
              <div>
                <b>Halv eller hel dag</b>
                <span>Pris etter avtale ut fra lengde, crew og hvilke rom dere trenger.</span>
              </div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-tun"></use></svg>
              <div><b>Hele tunet</b><span>Ute, inne eller begge deler.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-parkering"></use></svg>
              <div><b>Parkering</b><span>Plass til produksjonsbiler og crew.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-fjos"></use></svg>
              <div><b>Innendørs</b><span>Gildesalen og Grisehuset kan brukes som sett eller base.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-stabbur"></use></svg>
              <div><b>Pause og mat</b><span>Stabburet kan brukes som lunsj- eller pauserom.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-tre"></use></svg>
              <div><b>Alle årstider</b><span>Sommer, høst og vinter gir ulike motiver.</span></div>
            </li>
          </ul>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Spørsmål</p>
              <h2>Før dere booker</h2>
            </div>
          </div>
          <div className="faq">
            <details>
              <summary>Hva koster det?</summary>
              <p>
                Prisen avtales ut fra hvor lenge dere er her, hvor stort crewet er og hvilke rom dere trenger. Send en forespørsel, så får dere pris.
              </p>
            </details>
            <details>
              <summary>Kan vi komme på befaring?</summary>
              <p>Ja, ring oss så avtaler vi en tid.</p>
            </details>
            <details>
              <summary>Kan vi bruke gårdens navn og bygninger i reklame?</summary>
              <p>Det avtaler vi i forkant av hver produksjon.</p>
            </details>
            <details>
              <summary>Hvor mange kan vi være?</summary>
              <p>Det kommer an på oppsettet. Skriv hvor mange dere blir i forespørselen.</p>
            </details>
          </div>
        </div>
      </section>
      <section id="foresporsel" className="reveal" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="date">
            <div>
              <p className="eyebrow">Forespørsel</p>
              <h2>Fortell om produksjonen</h2>
              <p>Vi svarer med pris og ledige dager. Dere kan også ringe 952 84 333.</p>
            </div>
            <InquiryForm kind="foto" />
          </div>
        </div>
      </section>
    </>
  );
}
