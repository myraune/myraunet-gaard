import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Selskap og konfirmasjon",
  description: "Konfirmasjon og selskap på Myraunet Gård. Gildesalen ca. 120 gjester, Grisehuset ca. 35. Egen mat og drikke.",
  alternates: { canonical: "/selskap" },
};

export default function SelskapPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-langbord"></use></svg>
              <p className="eyebrow">Selskap</p>
              <h1>Konfirmasjon og familiefest</h1>
            </div>
            <div className="side">
              <p>
                Samle hele familien ved langbord i Gildesalen, eller de nærmeste i Grisehuset. Dere tar med egen mat og drikke.
              </p>
              <Link className="btn" href="/kontakt">Sjekk om datoen er ledig</Link>
            </div>
          </div>
          <div className="photo">
            <img src="/bilder/gildesalen-langbord.jpg" alt="Langbord med markblomster og lys i Gildesalen" />
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Velg lokale</p>
              <h2>Stort eller lite selskap</h2>
            </div>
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
      <section className="paper reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Praktisk</p>
              <h2>Slik fungerer det</h2>
            </div>
          </div>
          <ul className="incl">
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-langbord"></use></svg>
              <div>
                <b>Egen mat og drikke</b>
                <span>Kjøkkenet følger med. Kjøkkenhjelp kr 300 per time.</span>
              </div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-bukett"></use></svg>
              <div><b>Egen pynt</b><span>Dere pynter som dere vil.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-parkering"></use></svg>
              <div><b>Parkering</b><span>Plass til over 100 biler.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-fjos"></use></svg>
              <div><b>Gildesalen</b><span>kr 4 000, rengjøring kr 1 000.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-hus"></use></svg>
              <div><b>Grisehuset</b><span>kr 2 500, ferdig vasket.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-tun"></use></svg>
              <div><b>Begge lokaler</b><span>kr 5 000.</span></div>
            </li>
          </ul>
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Når er konfirmasjonen?</h2>
              <p style={{ color: "var(--mute)", marginTop: "10px" }}>
                Send datoen og antall gjester, så svarer vi raskt.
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
