import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Julebord",
  description: "Julebord i Gildesalen på Myraunet Gård, Frosta. Plass til ca. 120 gjester, tømmervegger og snø på tunet.",
  alternates: { canonical: "/julebord" },
};

export default function JulebordPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-julebord"></use></svg>
              <p className="eyebrow">Julebord</p>
              <h1>Julebord i Gildesalen</h1>
            </div>
            <div className="side">
              <p>Tømmervegger, levende lys og snø på tunet. Plass til ca. 120 gjester, og ingen sluttid.</p>
              <Link className="btn" href="/kontakt">Sjekk om datoen er ledig</Link>
            </div>
          </div>
          <div className="photo">
            <img src="/bilder/tun-vinter.jpg" alt="Tunet i snø med lysslynger" />
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap split">
          <div className="img">
            <img src="/bilder/vinter-kveld.jpg" alt="Gården i snø ved blåtimen" loading="lazy" />
          </div>
          <div className="body">
            <p className="eyebrow" style={{ margin: "0" }}>Desember</p>
            <h2>Til firma, lag og vennegjenger</h2>
            <p>
              Gildesalen tar ca. 120 gjester. Mindre grupper får plass i Grisehuset. Dere tar med egen mat og drikke, og avtaler kokk eller catering selv.
            </p>
            <table><tbody>
              <tr>
                <td>Gildesalen</td>
                <td>kr 4 000</td>
              </tr>
              <tr>
                <td>Grisehuset</td>
                <td>kr 2 500</td>
              </tr>
              <tr>
                <td>Begge lokaler</td>
                <td>kr 5 000</td>
              </tr>
            </tbody></table>
          </div>
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Book julebordet tidlig</h2>
              <p style={{ color: "var(--mute)", marginTop: "10px" }}>Sjekk datoen i god tid.</p>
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
