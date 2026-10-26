import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Historie",
  description: "Myraunet Gård på Frosta er nevnt første gang i 1557, som Myrum. Drevet av Hanne og Gustav Myraune siden 2013.",
  alternates: { canonical: "/historie" },
};

export default function HistoriePage() {
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <svg className="ic" aria-hidden="true"><use href="#i-tre"></use></svg>
              <p className="eyebrow">Historie</p>
              <h1>Nevnt første gang i 1557</h1>
            </div>
            <div className="side">
              <p>
                Gården het den gang Myrum. Kirka eide jorda til 1832, siden har den gått i slekta. I dag driver Hanne og Gustav den, og den bærer Olavsrosa fra Norsk Kulturarv.
              </p>
              <a className="btn" href="#brukerrekka">Se brukerrekka</a>
            </div>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: "clamp(40px,5vw,60px)" }}>
        <div className="wrap">
          <img className="blend" src="/gemini/tunet-akvarell.jpg" alt="Akvarell av tunet på Myraunet Gård: våningshuset, låven, stabburet og treet" loading="lazy" />
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap hist">
          <div className="img">
            <img src="/bilder/historie-arkiv.jpg" alt="Gamle svart-hvitt-bilder av gården" loading="lazy" />
          </div>
          <div>
            <p className="eyebrow">Tidslinje</p>
            <h2>Over 450 år på samme sted</h2>
            <div className="years">
              <div>
                <b>1557</b>
                <p>
                  Gården nevnes første gang, som Myrum. Torger Myrum står oppført som bruker fram til 1559.
                </p>
              </div>
              <div>
                <b>1600–1832</b>
                <p>
                  Prestbolet i Frosta, kirkas eiendom, eier gården. Brukerne driver jorda som leilendinger.
                </p>
              </div>
              <div>
                <b>1728</b>
                <p>Matrikkelen fører gården opp med en skyld på 2 øre og 12 marklag.</p>
              </div>
              <div>
                <b>1832</b>
                <p>
                  Jakob Sørensen Myraunet får det første kongelige skjøtet, og gården går over i privat eie.
                </p>
              </div>
              <div>
                <b>1835</b>
                <p>Buskapen er 1 hest, 3 kyr, 6 sauer og 1 gris.</p>
              </div>
              <div>
                <b>1864</b>
                <p>54 dekar dyrka jord og 4 dekar dyrkbar, pluss skog til brensel.</p>
              </div>
              <div>
                <b>1940-tallet</b>
                <p>Tradisjonell gårdsdrift med storfe gjennom 1940- og 50-tallet.</p>
              </div>
              <div>
                <b>1970-tallet</b>
                <p>Gården moderniseres gjennom 1970- og 80-tallet, og blir i familien.</p>
              </div>
              <div>
                <b>2013</b>
                <p>Hanne Askestad Myraune og Gustav Myraune tar over driften.</p>
              </div>
              <div>
                <b>2014</b>
                <p>Det gamle kufjøset blir pakkesentral for RÅGO.</p>
              </div>
              <div>
                <b>I dag</b>
                <p>Gården bærer Olavsrosa fra Norsk Kulturarv.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap split rev">
          <div className="img">
            <img src="/img/arkiv-1970.jpg" alt="Gården og dyrene på 1970- og 80-tallet, svart-hvitt- og fargebilder" loading="lazy" />
          </div>
          <div className="body">
            <p className="eyebrow" style={{ margin: "0" }}>1970- og 80-tallet</p>
            <h2>Dyr, fjøs og åker</h2>
            <p>
              Bildene fra arkivet viser gården mens den fortsatt var full av dyr. Det gamle kufjøset er i dag pakkesentral, og driftsbygningen er Gildesalen.
            </p>
            <Link className="btn ghost" href="/familiebedriften" style={{ justifySelf: "start" }}>
              Familien og RÅGO
            </Link>
          </div>
        </div>
      </section>
      <section id="brukerrekka" className="reveal">
        <div className="wrap">
          <div className="ark">
            <p className="eyebrow" style={{ textAlign: "center" }}>Brukerrekka</p>
            <h2>Alle som har drevet Myraunet</h2>
            <p className="sub">
              22 brukere fra 1557 til i dag. Navnet har skiftet mellom Myr, Myhr, Myrum og Myr-øfnet, og fra 1695 Myraunet: myr og audn, et øde sted eller gard.
            </p>
            <div className="periods">
              <span><b>1557–1832</b>{" kirkegods under Prestbolet"}</span>
              <span><b>1832–</b>{" privat eie"}</span>
              <span><b>2013–</b>{" Hanne og Gustav"}</span>
            </div>
            <ol>
              <li>
                <span className="i">01</span>
                <span className="y">1557–1559</span>
                <span className="n">Torger Myrum</span>
              </li>
              <li>
                <span className="i">02</span>
                <span className="y">1610–1626</span>
                <span className="n">Hallstein Myr</span>
              </li>
              <li>
                <span className="i">03</span>
                <span className="y">1626–1665</span>
                <span className="n">Thor Myr</span>
              </li>
              <li>
                <span className="i">04</span>
                <span className="y">1665–1684</span>
                <span className="n">Peder Arntsen</span>
              </li>
              <li>
                <span className="i">05</span>
                <span className="y">1684–1690</span>
                <span className="n">Peders enke</span>
              </li>
              <li>
                <span className="i">06</span>
                <span className="y">1690–1723</span>
                <span className="n">Arnt Pedersen Myraunet</span>
              </li>
              <li>
                <span className="i">07</span>
                <span className="y">1723–1728</span>
                <span className="n">Peder Arntsen</span>
              </li>
              <li>
                <span className="i">08</span>
                <span className="y">1728–1734</span>
                <span className="n">Ole Myraunet</span>
              </li>
              <li>
                <span className="i">09</span>
                <span className="y">1734–1739</span>
                <span className="n">Amund Olsen</span>
              </li>
              <li>
                <span className="i">10</span>
                <span className="y">1739–1757</span>
                <span className="n">Anders Amundsen</span>
              </li>
              <li>
                <span className="i">11</span>
                <span className="y">1757–1780</span>
                <span className="n">Ole Amundsen Myraunet</span>
              </li>
              <li>
                <span className="i">12</span>
                <span className="y">1780–1797</span>
                <span className="n">Ole Olsen Myraunet</span>
              </li>
              <li>
                <span className="i">13</span>
                <span className="y">1797–1832</span>
                <span className="n">Søren Aagesen</span>
              </li>
              <li>
                <span className="i">14</span>
                <span className="y">1832–1864</span>
                <span className="n">Jakob Sørensen Myraunet</span>
              </li>
              <li>
                <span className="i">15</span>
                <span className="y">1864–1866</span>
                <span className="n">Kristian Bernt Magnus Johan-Arntsen Richter</span>
              </li>
              <li>
                <span className="i">16</span>
                <span className="y">1866–1868</span>
                <span className="n">Torsten Olsen Vangberg</span>
              </li>
              <li>
                <span className="i">17</span>
                <span className="y">1868–1885</span>
                <span className="n">Johan Arnt Andreasen Hovdal</span>
              </li>
              <li>
                <span className="i">18</span>
                <span className="y">1885–1913</span>
                <span className="n">Mette Rekkebo og Gunnar Andreasen Hovdal</span>
              </li>
              <li>
                <span className="i">19</span>
                <span className="y">1913–1941</span>
                <span className="n">Dina Storset Myraunet og Lars Myraunet</span>
              </li>
              <li>
                <span className="i">20</span>
                <span className="y">1941–1982</span>
                <span className="n">Julianne Sandvik Myraunet og Gustav Johan Myraunet</span>
              </li>
              <li>
                <span className="i">21</span>
                <span className="y">1982–2012</span>
                <span className="n">Kjersti Sannes Myraune og Lars Myraune</span>
              </li>
              <li className="now">
                <span className="i">22</span>
                <span className="y">2013–</span>
                <span className="n">Hanne Askestad Myraune og Gustav Myraune</span>
              </li>
            </ol>
            <p className="src">Kilde: gårdshistorien på myraunet.no</p>
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap fam">
          <div className="img">
            <img src="/bilder/hanne-og-gustav.jpg" alt="Hanne og Gustav Myraune" loading="lazy" />
          </div>
          <div>
            <p className="eyebrow">Familien</p>
            <p className="q">
              Hanne og Gustav har drevet gården siden 2013. Kom gjerne innom og se den før dere bestemmer dere.
            </p>
            <p className="by">Hanne Askestad Myraune og Gustav Myraune</p>
          </div>
        </div>
      </section>
    </>
  );
}
