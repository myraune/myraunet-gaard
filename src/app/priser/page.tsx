import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Priser",
  description: "Priser for leie av Myraunet Gård: bryllupshelg kr 7 000, Gildesalen kr 4 000, Grisehuset kr 2 500, begge lokaler kr 5 000.",
  alternates: { canonical: "/priser" },
};

export default function PriserPage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <p className="eyebrow">Priser</p>
              <h1>Enkle priser</h1>
            </div>
            <div className="side">
              <p>Dere leier lokalet og tar med egen mat og drikke. Alle priser er inkludert mva.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "clamp(40px,5vw,60px)" }}>
        <div className="wrap prices">
          <div>
            <p className="eyebrow">Leie</p>
            <h2>Lokaler</h2>
          </div>
          <table><tbody>
            <tr>
              <td>Bryllupshelg<small>Fredag til søndag, inkl. rengjøring</small></td>
              <td>kr 7 000</td>
            </tr>
            <tr>
              <td>Gildesalen<small>kr 6 000 ved 3 dager eller mer</small></td>
              <td>kr 4 000</td>
            </tr>
            <tr>
              <td>Grisehuset<small>Ferdig vasket</small></td>
              <td>kr 2 500</td>
            </tr>
            <tr>
              <td>Begge lokaler</td>
              <td>kr 5 000</td>
            </tr>
            <tr>
              <td>Rengjøring<small>Gildesalen / Grisehuset</small></td>
              <td>kr 1 000 / 500</td>
            </tr>
            <tr>
              <td>Kjøkkenhjelp</td>
              <td>kr 300 per time</td>
            </tr>
            <tr>
              <td>Foto og film<small>Halv eller hel dag</small></td>
              <td>Etter avtale</td>
            </tr>
          </tbody></table>
        </div>
      </section>
      <section className="reveal" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="cta">
            <div>
              <h2>Klar til å sjekke datoen?</h2>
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
