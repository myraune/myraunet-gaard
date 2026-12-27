import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lokaler",
  description: "Gildesalen (180 kvm, ca. 120 gjester), Grisehuset (80 kvm, ca. 35 gjester) og Stabburet på Myraunet Gård, Frosta.",
  alternates: { canonical: "/lokaler" },
};

export default function LokalerPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-tun"></use></svg>
              <p className="eyebrow">Lokaler</p>
              <h1>Tre hus rundt ett tun</h1>
            </div>
            <div className="side">
              <p>
                Gildesalen til de store selskapene, Grisehuset til de små, og Stabburet til lunsj og pauser.
              </p>
              <Link className="btn" href="/kontakt">Sjekk om datoen er ledig</Link>
            </div>
          </div>
          <div className="photo">
            <img src="/bilder/tunet-sommer.jpg" alt="Tunet mellom de røde bygningene, gjester ved langbord" />
          </div>
        </div>
      </section>
      <section id="gildesalen" className="reveal">
        <div className="wrap split">
          <div className="img">
            <img src="/img/gildesalen-dekket-bred.jpg" alt="Gildesalen dekket med lange bord og hvite stoltrekk" loading="lazy" />
          </div>
          <div className="body">
            <svg className="ic" aria-hidden="true"><use href="#i-fjos"></use></svg>
            <p className="eyebrow" style={{ margin: "0" }}>180 kvm, ca. 120 gjester</p>
            <h2>Gildesalen</h2>
            <p>
              Den store salen, med tømmervegger og runde stolper. Her står middagen i bryllup og konfirmasjon, og julebordet i desember. Kjøkkenet følger med, og kjøkkenhjelp kan leies for kr 300 per time.
            </p>
            <table><tbody>
              <tr>
                <td>Leie</td>
                <td>kr 4 000</td>
              </tr>
              <tr>
                <td>Tre dager eller mer</td>
                <td>kr 6 000</td>
              </tr>
              <tr>
                <td>Rengjøring</td>
                <td>kr 1 000</td>
              </tr>
              <tr>
                <td>Kjøkkenhjelp</td>
                <td>kr 300 per time</td>
              </tr>
            </tbody></table>
          </div>
        </div>
      </section>
      <section id="grisehuset" className="paper reveal">
        <div className="wrap split rev">
          <div className="img">
            <img src="/bilder/grisehuset.jpg" alt="Grisehuset med bord satt opp i hestesko" loading="lazy" />
          </div>
          <div className="body">
            <svg className="ic" aria-hidden="true"><use href="#i-hus"></use></svg>
            <p className="eyebrow" style={{ margin: "0" }}>80 kvm, ca. 35 gjester</p>
            <h2>Grisehuset</h2>
            <p>Det mindre lokalet, levert ferdig vasket. Passer til mindre selskap, møter og kurs.</p>
            <table><tbody>
              <tr>
                <td>Leie</td>
                <td>kr 2 500</td>
              </tr>
              <tr>
                <td>Rengjøring</td>
                <td>kr 500</td>
              </tr>
            </tbody></table>
          </div>
        </div>
      </section>
      <section id="stabburet" className="reveal">
        <div className="wrap split">
          <div className="img">
            <img src="/bilder/stabburet.jpg" alt="Det røde stabburet" loading="lazy" />
          </div>
          <div className="body">
            <svg className="ic" aria-hidden="true"><use href="#i-stabbur"></use></svg>
            <p className="eyebrow" style={{ margin: "0" }}>Lunsj- og pauserom</p>
            <h2>Stabburet</h2>
            <p>Det gamle stabburet på tunet, brukt som lunsj- eller pauserom til kurs, møter og selskap.</p>
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="eyebrow">Ute</p>
              <h2>Tunet og resten av gården</h2>
            </div>
          </div>
          <ul className="incl">
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-vielse"></use></svg>
              <div><b>Vielse på tunet</b><span>Seremonien kan stå ute mellom husene.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-tre"></use></svg>
              <div><b>Treet midt på tunet</b><span>Samlingspunkt til bilder og mingling.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-parkering"></use></svg>
              <div><b>Parkering</b><span>Plass til over 100 biler.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-langbord"></use></svg>
              <div><b>Begge lokaler</b><span>Gildesalen og Grisehuset sammen for kr 5 000.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-bukett"></use></svg>
              <div><b>Egen pynt</b><span>Dere pynter som dere vil.</span></div>
            </li>
            <li>
              <svg className="ic" aria-hidden="true"><use href="#i-tun"></use></svg>
              <div><b>Hele tunet</b><span>Bygningene ligger samlet rundt tunet.</span></div>
            </li>
          </ul>
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Vil dere se lokalene?</h2>
              <p style={{ color: "var(--mute)", marginTop: "10px" }}>
                Ring eller send oss en dato, så avtaler vi en visning.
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
