import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kurs og konferanse",
  description: "Kurs, konferanse og samlinger på Myraunet Gård, Frosta. Gildesalen og Grisehuset som møterom, Stabburet til lunsj.",
  alternates: { canonical: "/bedrift" },
};

export default function BedriftPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-stabbur"></use></svg>
              <p className="eyebrow">Bedrift</p>
              <h1>Kurs og konferanse på gården</h1>
            </div>
            <div className="side">
              <p>Møt i Gildesalen eller Grisehuset, ta lunsjen i Stabburet og pausene ute på tunet.</p>
              <Link className="btn" href="/kontakt">Sjekk om datoen er ledig</Link>
            </div>
          </div>
          <div className="photo">
            <img src="/bilder/gildesalen-sal.jpg" alt="Gildesalen med tømmervegger" />
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Oppsett</p>
              <h2>Lokaler til møter og samlinger</h2>
            </div>
          </div>
          <ul className="incl">
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-fjos"></use></svg>
              <div>
                <b>Gildesalen</b>
                <span>
                  Store samlinger, ca. 120 personer. kr 4 000 per dag, kr 6 000 ved tre dager eller mer.
                </span>
              </div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-hus"></use></svg>
              <div><b>Grisehuset</b><span>Mindre grupper, ca. 35 personer. kr 2 500.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-stabbur"></use></svg>
              <div><b>Stabburet</b><span>Lunsj- eller pauserom.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-tun"></use></svg>
              <div><b>Tunet</b><span>Pauser ute mellom de gamle husene.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-parkering"></use></svg>
              <div><b>Parkering</b><span>Plass til over 100 biler.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-langbord"></use></svg>
              <div><b>Mat</b><span>Dere tar med egen mat eller avtaler catering selv.</span></div>
            </li>
          </ul>
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Planlegger dere en samling?</h2>
              <p style={{ color: "var(--mute)", marginTop: "10px" }}>Send datoene og hvor mange dere blir.</p>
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
