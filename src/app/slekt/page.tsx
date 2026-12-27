import type { Metadata } from "next";
import Bildeviser from "@/components/site/Bildeviser";
import { innlogget, lesTre } from "@/lib/slekt";
import { loggUt } from "./handlinger";
import Innlogging from "./Innlogging";
import Levende from "./Levende";
import Slektstre from "./Slektstre";
import "./slekt.css";

export const metadata: Metadata = {
  title: "For familien",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

const album = [
  { nr: 1, tittel: "Fra det gamle albumet", tekst: "Vet du hvem de er? Si fra til Andreas, så skriver vi inn navnene." },
  { nr: 2, tittel: "Fra familiefilmene", tekst: "" },
];

export default async function SlektPage() {
  if (!(await innlogget())) {
    return (
      <div className="slekt-side"><section className="slekt-inn">
        <div className="wrap">
          <h1>For familien</h1>
          <p>Denne siden er bare for familien. Skriv inn passordet du har fått.</p>
          <Innlogging />
        </div>
      </section></div>
    );
  }

  const { levende, fortellinger, historie, personer, bilder } = await lesTre();
  return (
    <div className="slekt-side"><div className="slekt">
      <Bildeviser>
        <Slektstre fortellinger={fortellinger} historie={historie} personer={personer} bilder={bilder}>
          <Levende topp={levende} />
        </Slektstre>
        {album.map((a) => (
          <section key={a.nr} className={a.nr === 2 ? "paper" : ""}>
            <div className="wrap">
              <h2>{a.tittel}</h2>
              {a.tekst && <p className="ingress">{a.tekst}</p>}
              <div className="slekt-album">
                {Object.values(bilder).filter((b) => b.album === a.nr).map((b) => (
                  <figure key={b.navn} style={{ flex: `${(10 * b.b) / b.h} 1 ${(200 * b.b) / b.h}px` }}>
                    <button type="button" className="foto" data-tekst={b.tekst}>
                      <img src={`/slekt/bilde/${b.navn}`} alt={b.tekst} width={b.b} height={b.h} loading="lazy" />
                    </button>
                    <figcaption>{b.tekst}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        ))}
      </Bildeviser>
      <section className="tett">
        <div className="wrap slekt-bunn">
          <p>
            Treet bygger på MyHeritage og på kirkebøker og folketellinger i Digitalarkivet, hentet i desember 2026. Der det står en kilde, er opplysningen funnet der. Resten kommer fra andres slektstrær. Levende personer vises uten adresse og full fødselsdato.
          </p>
          <form action={loggUt}><button className="btn ghost">Logg ut</button></form>
        </div>
      </section>
    </div></div>
  );
}
