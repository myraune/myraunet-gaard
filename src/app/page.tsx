import Link from "next/link";
import Bilde from "@/components/site/Bilde";
import Gallery from "@/components/site/Gallery";
import { VB_SKRIFT } from "@/components/site/symbols";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Myraunet Gård | Selskapslokaler på Frosta i Trøndelag",
  beskrivelse: "Lei selskapslokale på gård på Frosta, 70 minutter fra Trondheim. Gildesalen tar inntil 100 gjester. Bryllup, konfirmasjon, familiefest og bursdag.",
  sti: "/",
  bilde: "/bilder/tunet-sommer.jpg",
  alt: "Tunet på Myraunet Gård en sommerdag",
});

const anledninger = [
  { href: "/bryllup", navn: "Bryllup", tekst: "Hele helga, vielse på tunet og middag i Gildesalen.", src: "/bilder/tun-bryllup.jpg", alt: "Bryllupsfølge ved langbord foran den røde låven" },
  { href: "/selskap", navn: "Konfirmasjon", tekst: "Langbord til hele familien.", src: "/bilder/gildesalen-langbord.jpg", alt: "Langbord med markblomster" },
  { href: "/selskap", navn: "Familiefest", tekst: "Inne i Gildesalen og ute på tunet.", src: "/img/tun-arrangement.jpg", alt: "Gjester og telt på tunet" },
  { href: "/selskap", navn: "Bursdagsfest", tekst: "Dere pynter som dere vil.", src: "/bilder/grisehuset.jpg", alt: "Grisehuset med bord i hestesko" },
  { href: "/foto-og-film", navn: "Foto og film", tekst: "Lei gården som location.", src: "/bilder/tun-vinter.jpg", alt: "Tunet i snø med lysslynger" },
];

export default function HomePage() {
  return (
    <>
      <section className="cover">
        <Bilde src="/bilder/tunet-sommer.jpg" alt="Tunet mellom de røde bygningene en sommerdag, gjester ved langbord" forst sizes="100vw" />
        <div className="cover-in">
          <h1>
            <svg className="s" viewBox={VB_SKRIFT} role="img" aria-label="Myraunet Gård">
              <use href="#skrift"></use>
            </svg>
          </h1>
          <p>Selskapslokaler på Frosta</p>
        </div>
        <a className="btn lys" href="#velkommen">Se gården</a>
      </section>
      <section id="velkommen" className="welcome">
        <div className="wrap">
          <div>
            <h2>Et klassisk trøndertun, en fin ramme rundt ditt selskap.</h2>
            <p>
              Gildesalen ligger i låven fra 1923, og er et rustikt selskapslokale med tømmervegger i gammelfjøset på gården. Passer godt for enhver anledning.
            </p>
            <p>
              Rundt tunet ligger 637 mål med jorder og skog sammen med nabogården Rønningen, av det 200 mål dyrka mark og 370 mål skog.
            </p>
          </div>
          <form className="quick" action="/kontakt" method="get">
            <label>
              Anledning
              <select name="type">
                <option>Bryllup</option>
                <option>Konfirmasjon</option>
                <option>Familiefest</option>
                <option>Bursdagsfest</option>
                <option>Foto og film</option>
              </select>
            </label>
            <label>
              Dato
              <input type="date" name="dato" />
            </label>
            <button className="btn" type="submit">Sjekk dato</button>
          </form>
          <ul className="usp">
            <li><b>Bryllupshelg kr 10 000</b><span>Torsdag til søndag, inkl. vask og mva.</span></li>
            <li><b>Kjøkken til disposisjon</b><span>Dekketøy til 100 personer</span></li>
            <li><b>Inntil 100 personer</b><span>I Gildesalen</span></li>
          </ul>
        </div>
      </section>
      <section className="reveal tett">
        <div className="wrap">
          <h2 className="over">Ett tun, mange anledninger</h2>
          <div className="occ">
            {anledninger.map((a, i) => (
              <Link key={a.navn} className={i === 0 ? "big" : undefined} href={a.href}>
                <Bilde src={a.src} alt={a.alt} sizes={i === 0 ? "(max-width:900px) 100vw, 40vw" : "(max-width:520px) 100vw, 30vw"} />
                <div className="tx">
                  <h3>{a.navn}</h3>
                  <p>{a.tekst}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap split">
          <div className="img">
            <Bilde src="/bilder/gaarden-skilt.jpg" alt="Skiltet Myraunet Gård på plenen foran den røde låven og det hvite våningshuset" />
          </div>
          <div className="body">
            <h2>Vi gir deg rammene til den store dagen</h2>
            <p>
              Vertskapet, Hanne og Gustav, er tilgjengelige for deg hele dagen. Trenger du litt ekstra plass, kan du også leie det gamle grisehuset, for eksempel som mingleområde.
            </p>
            <div className="knapper">
              <Link className="btn ghost" href="/lokaler">Se lokalene</Link>
              <Link className="btn ghost" href="/priser">Se prisene</Link>
              <Link className="btn ghost" href="/overnatting">Overnatting på Frosta</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap">
          <h2 className="over">Slik booker dere</h2>
          <div className="steps">
            <div>
              <h3>Sjekk datoen</h3>
              <p>Send oss en epost, vi svarer vanligvis innen 24 timer.</p>
            </div>
            <div>
              <h3>Kom og se</h3>
              <p>Vi viser dere rundt i lokalene og på tunet når dere spør.</p>
            </div>
            <div>
              <h3>Den store dagen</h3>
              <p>Dere får tilgang til lokalet etter avtale, pynter og ordner servering etter eget ønske.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="reveal tett">
        <div className="wrap">
          <h2 className="over">Fra gården</h2>
          <Gallery
            rader={[
              [
                { src: "/img/gildesalen-dekket-bred.jpg", alt: "Gildesalen dekket med lange bord og hvite stoltrekk" },
                { src: "/img/bord-nummer.jpg", alt: "Bordnummer og blomster" },
                { src: "/img/tun-folk.jpg", alt: "Folk samlet på tunet foran våningshuset" },
              ],
              [
                { src: "/img/bord-blomster.jpg", alt: "Blomster i vase på festbordet" },
                { src: "/bilder/detalj-blomster.jpg", alt: "Markblomster i vase på et trebord" },
                { src: "/bilder/gildesalen-sal.jpg", alt: "Gildesalen med tømmervegger" },
              ],
            ]}
          />
          <div className="knapper">
            <Link className="btn" href="/kontakt">Kontakt oss</Link>
            <Link className="btn ghost" href="/galleri">Se alle bildene</Link>
          </div>
        </div>
      </section>
    </>
  );
}
