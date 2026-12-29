import Link from "next/link";
import Bilde from "@/components/site/Bilde";
import Bildeviser from "@/components/site/Bildeviser";
import { Brodsmuler } from "@/components/site/Sidetopp";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Historien om Myraunet på Frosta siden 1557",
  beskrivelse: "Myraunet på Frosta er nevnt første gang i 1557, som Myrum. Les om slekta Myraune, se gamle bilder og finn alle som har drevet gården.",
  sti: "/historie",
  bilde: "/bilder/slekta/myraunet-1950.jpg",
  alt: "Myraunet omkring 1950",
});

type Bilde = { fil: string; b: number; h: number; alt: string; tekst?: string };

const slekta: { ar: string; navn: string; tekst: string; bilder: Bilde[] }[] = [
  {
    ar: "1874",
    navn: "Mette og Gunnar",
    tekst: "Gunnar Andreassen (1841–1933) vokste opp på ytre Hovdal, som sønn av Karen og Andreas. Han giftet seg med Mette Larsdatter Rekkebo (1845–1927). Broren Johan Arnt hadde hatt Myraunet siden 1868, og i 1874 kjøpte Mette og Gunnar gården. De tok gårdsnavnet som etternavn.",
    bilder: [{ fil: "slekta/gunnar-og-mette", b: 786, h: 416, alt: "Mette og Gunnar Myraunet som gamle, foran et bord med planter", tekst: "Mette og Gunnar" }],
  },
  {
    ar: "1913",
    navn: "Dina og Lars",
    tekst: "Sønnen Lars (1873–1940) kjøpte gården av foreldrene og drev den sammen med Dina Størset (1876–1951).",
    bilder: [
      { fil: "slekta/dina", b: 588, h: 855, alt: "Portrett av Dina Myraunet", tekst: "Dina" },
      { fil: "slekta/lars", b: 593, h: 855, alt: "Portrett av Lars Myraunet som ung", tekst: "Lars" },
    ],
  },
  {
    ar: "1941",
    navn: "Julianne og Gustav Johan",
    tekst: "Gustav Johan (1917–1985) overtok året etter at faren døde. Samme år giftet han seg med Julianne Sandvik (1913–1998), og de drev gården i over 40 år. Familiebildet er fra omkring 1953.",
    bilder: [
      { fil: "slekta/gustav-familie-1953", b: 1007, h: 653, alt: "Gustav Myraunet med familien på plenen foran hovedhuset", tekst: "Gustav med familien, omkring 1953" },
      { fil: "slekta/gustav-johan", b: 205, h: 296, alt: "Portrett i farger av Gustav Johan Myraunet i smoking og sløyfe", tekst: "Gustav Johan" },
    ],
  },
  {
    ar: "1982",
    navn: "Kjersti og Lars",
    tekst: "Kjersti Sannes Myraune og Lars Myraune drev gården i 30 år. Lars var også ordfører på Frosta og stortingsrepresentant. Her er de med barna, og med barn og barnebarn.",
    bilder: [
      { fil: "slekta/lars-kjersti-barna", b: 988, h: 665, alt: "Kjersti og Lars Myraune med barna, i bunad og med gamle gårdsredskaper", tekst: "Kjersti og Lars med barna" },
      { fil: "slekta/lars-kjersti-barnebarn", b: 1400, h: 936, alt: "Kjersti og Lars Myraune med barn og barnebarn under bjørkene, flere i bunad", tekst: "Kjersti og Lars med barn og barnebarn" },
    ],
  },
  {
    ar: "2013",
    navn: "Hanne og Gustav",
    tekst: "Hanne Askestad Myraune og Gustav Myraune driver gården i dag, med selskapslokalene og RÅGO.",
    bilder: [{ fil: "/img/hanne-gustav-gronnsaker", b: 980, h: 653, alt: "Hanne og Gustav Myraune med kasser av grønnsaker foran bilen", tekst: "Hanne og Gustav med kasser fra RÅGO" }],
  },
  {
    ar: "I dag",
    navn: "Familien Myraune",
    tekst: "Familien samlet i Sør-Frankrike. To fettere mangler på bildet.",
    bilder: [{ fil: "slekta/familien-i-dag", b: 1024, h: 768, alt: "Familien Myraune samlet på en terrasse i Sør-Frankrike", tekst: "Familien samlet i Sør-Frankrike" }],
  },
  {
    ar: "Neste",
    navn: "Andreas og Magnus",
    tekst: "Andreas og Magnus er de eldste barna til Hanne og Gustav, og neste generasjon på Myraunet.",
    bilder: [{ fil: "slekta/andreas-og-magnus", b: 614, h: 768, alt: "Andreas Myraune i dress og Magnus Myraune i uniform", tekst: "Andreas til venstre, Magnus til høyre" }],
  },
];

const album: Bilde[][] = [
  [
    { fil: "slekta/11-stor-gruppe-ved-doera", b: 1200, h: 893, alt: "Stor gruppe samlet foran inngangsdøra" },
    { fil: "slekta/15-seks-i-atelier", b: 918, h: 1358, alt: "Familien til Gunnar Myraunet, tre sittende og tre stående, fotografert foran et malt bakteppe", tekst: "Familien til Gunnar Myraunet" },
    { fil: "slekta/08-familie-paa-trappa", b: 1073, h: 1400, alt: "Familie med tre barn på trappa" },
    { fil: "slekta/01-fire-ved-grunnmuren", b: 837, h: 1324, alt: "To kvinner, en mann og et lite barn ved grunnmuren" },
    { fil: "slekta/12-eldre-med-barn-paa-fanget", b: 983, h: 1310, alt: "Eldre kvinne med et barn på fanget" },
    { fil: "slekta/09-mann-med-barnevogn", b: 1033, h: 1349, alt: "Lars Myraunet med Gustav i barnevogn", tekst: "Lars med Gustav" },
    { fil: "slekta/07-par-i-atelier", b: 871, h: 1400, alt: "Dina og Lars Myraunet fotografert i atelier", tekst: "Dina og Lars" },
  ],
  [
    { fil: "slekta/06-tre-i-hestevogn", b: 1130, h: 734, alt: "Lars og Bergitte i hestevogn på et tun, sammen med en tredje person", tekst: "Lars og Bergitte i vogna" },
    { fil: "slekta/05-mann-med-foll", b: 1156, h: 786, alt: "Mann med føll foran en driftsbygning" },
    { fil: "slekta/lars-kjorer-hoy", b: 1007, h: 719, alt: "Lars med hest og høylass på veien", tekst: "Lars kjører høy" },
    { fil: "slekta/traktor-og-folk", b: 1007, h: 650, alt: "Voksne og barn samlet rundt en traktor på jordet", tekst: "Voksne og barn ved traktoren" },
  ],
];

const garden: { tittel: string; bilder: Bilde[] }[] = [
  { tittel: "Gården på 1940- og 50-tallet", bilder: [
    { fil: "garden/1950-lia", b: 916, h: 626, alt: "Myraunet med låve og hovedhus under den skogkledde lia", tekst: "Myraunet Gård, 1940- og 50-tallet" },
    { fil: "garden/1950-slatten", b: 732, h: 626, alt: "Gården sett fra jordet, med nyslått høy i forgrunnen", tekst: "Myraunet Gård, 1940- og 50-tallet" },
    { fil: "garden/1950-traktor", b: 500, h: 538, alt: "Traktor med høylass foran hesjene", tekst: "Myraunet Gård, 1940- og 50-tallet" },
    { fil: "garden/1950-ku", b: 520, h: 538, alt: "Kvinne med ei ku på beite", tekst: "Myraunet Gård, 1940- og 50-tallet" },
    { fil: "garden/1950-hoyonn", b: 579, h: 538, alt: "Høyonn med voksne og barn ved hesja", tekst: "Myraunet Gård, 1940- og 50-tallet" },
  ] },
  { tittel: "Gården på 1970- og 80-tallet", bilder: [
    { fil: "garden/1970-garden", b: 1633, h: 598, alt: "Myraunet i farger, med rød låve, hvitt hovedhus og siloer", tekst: "Myraunet Gård, 1970- og 80-tallet" },
    { fil: "garden/1970-barn-paa-ku", b: 339, h: 516, alt: "Barn som sitter på ei ku i fjøset", tekst: "Myraunet Gård, 1970- og 80-tallet" },
    { fil: "garden/1970-kalv", b: 325, h: 516, alt: "Kvinne som gir en kalv melk fra flaske", tekst: "Myraunet Gård, 1970- og 80-tallet" },
    { fil: "garden/1970-fjoset", b: 382, h: 516, alt: "Kyr på bås i fjøset", tekst: "Myraunet Gård, 1970- og 80-tallet" },
    { fil: "garden/1970-matpause", b: 440, h: 508, alt: "Matpause på jordet ved traktoren", tekst: "Myraunet Gård, 1970- og 80-tallet" },
  ] },
  { tittel: "Fra lufta i 2000", bilder: [
    { fil: "garden/2000-flyfoto-myraunet", b: 2000, h: 1417, alt: "Flyfoto av Myraunet med de røde låvene, det hvite hovedhuset og lia bak", tekst: "Myraunet fra lufta, 2000" },
    { fil: "garden/2000-flyfoto-kvamdalen", b: 2000, h: 1420, alt: "Flyfoto av Myraunet sett fra en annen kant, med jordene og skogen bak", tekst: "Myraunet fra en annen kant, 2000" },
  ] },
];

// Ganget med 10 fordi flex-grow under 1 ikke fyller hele bredden.
const forhold = (b: Bilde) => (10 * b.b) / b.h;

function Foto({ bilde }: { bilde: Bilde }) {
  const src = `${bilde.fil.startsWith("/") ? "" : "/bilder/"}${bilde.fil}.jpg`;
  return (
    <button type="button" className="foto" data-tekst={bilde.tekst ?? ""} style={{ flex: `${forhold(bilde)} 1 0` }}>
      <Bilde src={src} alt={bilde.alt} sizes="(max-width:700px) 50vw, 25vw" />
    </button>
  );
}

export default function HistoriePage() {
  return (
    <div className="historie">
      <Brodsmuler sti="/historie" navn="Historie" />
      <section className="topp">
        <div className="wrap">
          <div>
            <h1>Gården ble nevnt første gang i 1557</h1>
            <p>
              Gården het den gang Myrum. Kirka eide jorda til 1832. Slekta som driver gården i dag, kom hit fra Hovdal i 1874, og Hanne og Gustav er femte generasjon.
            </p>
            <div className="hopp">
              <a className="btn" href="#slekta">Slekta</a>
              <a className="btn ghost" href="#familiealbumet">Bildene</a>
              <a className="btn ghost" href="#brukerrekka">Brukerrekka</a>
            </div>
          </div>
          <figure>
            <Bilde src="/bilder/slekta/myraunet-1950.jpg" alt="Hovedhuset, låven og stabburet på Myraunet, med hesjer på jordet" forst />
            <figcaption>Myraunet omkring 1950</figcaption>
          </figure>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap tid">
          <div>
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
                <b>1874</b>
                <p>Mette og Gunnar kjøper Myraunet og flytter hit. Gården har vært i slekta siden.</p>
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
      <Bildeviser>
        <section id="slekta" className="reveal">
          <div className="wrap">
            <h2>Fem generasjoner på Myraunet</h2>
            <p className="for-myraunet">
              Før Myraunet bodde slekta på Hovdal. I folketellingen fra 1801 står gårdmann Villum Joensen og Bereth Helgesdatter der med fem barn. Sønnen Joen var 23 år og soldat. Ifølge slektstrær på MyHeritage var han far til Andreas og farfar til Gunnar.
            </p>
            <div className="ledd">
              {[slekta.slice(0, 2), slekta.slice(2, 4), slekta.slice(4)].map((rad) => (
                <ol key={rad[0].ar}>
                  {rad.map((ledd) => (
                    <li key={ledd.ar} style={{ flex: `${ledd.bilder.reduce((sum, b) => sum + forhold(b), 0)} 1 ${(ledd.bilder.length - 1) * 10}px` }}>
                      <div className="foto-rad">
                        {ledd.bilder.map((b) => <Foto key={b.fil} bilde={b} />)}
                      </div>
                      <h3><span>{ledd.ar}</span> {ledd.navn}</h3>
                      <p>{ledd.tekst}</p>
                    </li>
                  ))}
                </ol>
              ))}
            </div>
            <p className="kilde">Kilder: kirkebøker og folketellinger i Digitalarkivet, slektstrær på MyHeritage, Frostingen 1933 og gårdens egen historie</p>
            <div className="solv">
              <Bilde src="/img/gildesalen-dekket-bred.jpg" alt="Gammelfjøset i dag, dekket til fest med lange bord og hvite stoltrekk" />
              <div>
                <h3>Festlokalet begynte med et sølvbryllup</h3>
                <p>
                  Kjersti og Lars skulle holde sølvbryllup, og da fikk de ideen om å arrangere det i gammelfjøset. Fjøset ble vasket og pyntet, og det ble sølvbryllup!
                </p>
                <p>
                  Litt etter litt ble lokalene forbedret med stort kjøkken og sanitæranlegg i kjelleren. Siden har Kjersti og Lars, og senere Hanne og Gustav, holdt flere bryllup og mange andre trivelige og livlige selskaper. Det er plass til ca. 100 feststemte personer i gammelfjøset på Myraunet.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="familiealbumet" className="paper reveal">
          <div className="wrap">
            <h2>Slekta i bilder</h2>
            <div className="fotoalbum">
              {album.map((rad) => (
                <div className="foto-rad" key={rad[0].fil}>
                  {rad.map((b) => <Foto key={b.fil} bilde={b} />)}
                </div>
              ))}
            </div>
            {garden.map((tiar) => (
              <div className="tiar" key={tiar.tittel}>
                <h3>{tiar.tittel}</h3>
                <div className="fotoalbum">
                  <div className="foto-rad">
                    {tiar.bilder.map((b) => <Foto key={b.fil} bilde={b} />)}
                  </div>
                </div>
              </div>
            ))}
            <p className="kilde">Trykk på et bilde for å se det stort. Bilder og navn: familiens album og Frosta historielag.</p>
          </div>
        </section>
      </Bildeviser>
      <section id="brukerrekka" className="reveal">
        <div className="wrap">
          <div className="ark">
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
                <span className="n">Dina Størset Myraunet og Lars Myraunet</span>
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
            <p className="src">Kilde: gårdens egen liste over drivere. Folketellingen fra 1875 og Frostingen 1933 tyder på at Mette og Gunnar overtok allerede i 1874.</p>
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap fam">
          <div className="img">
            <Bilde src="/bilder/hanne-og-gustav-raago.jpg" alt="Hanne og Gustav Myraune foran RÅGO-bilen" />
          </div>
          <div>
            <h2>Hanne og Gustav har drevet gården siden 2013</h2>
            <p>
              De driver også matkassa RÅGO, hvor de pakker og leverer lokalmat fra Trøndelag hjem til familier fra Steinkjer i nord til Orkanger i sør. Målet er å gjøre det enkelt å handle lokalmat, regelmessig hele året.
            </p>
            <div className="knapper">
              <a className="btn" href="https://raago.no" rel="noopener" target="_blank">Gå til RÅGO</a>
              <Link className="btn ghost" href="/familiebedriften">Mer om familien og RÅGO</Link>
            </div>
          </div>
        </div>
      </section>
      <section id="gunnar" className="reveal">
        <div className="wrap nekrolog">
          <a href="https://www.nb.no/items/78230c756fd592e28e3ad18408f52937">
            <img src="/bilder/nekrolog-1933.jpg" width={760} height={1974} alt="Avisutklipp om Gunnar Myraunet fra Frostingen i 1933" loading="lazy" />
          </a>
          <div>
            <h2>Gunnar ble 92 år på 1930-tallet</h2>
            <p className="q">Bygdeavisa skrev at han «kunde fortelle mang ei historie fra gammal tid».</p>
            <p className="src">
              <a href="https://www.nb.no/items/78230c756fd592e28e3ad18408f52937">Les Frostingen fra 22. desember 1933 hos Nasjonalbiblioteket</a>
              {" "}eller se <Link href="/i-avisa">alle avissakene om Myraunet og RÅGO</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
