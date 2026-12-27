import Link from "next/link";
import Bilde from "@/components/site/Bilde";
import InquiryForm from "@/components/site/InquiryForm";
import Norgeskart, { reisetider } from "@/components/site/Norgeskart";
import { Brodsmuler } from "@/components/site/Sidetopp";
import { site } from "@/lib/content";
import { meta } from "@/lib/seo";

export const metadata = meta({
  tittel: "Kontakt oss og sjekk ledig dato",
  beskrivelse: "Sjekk om datoen er ledig på Myraunet Gård, Kvamdalsvegen 355, 7633 Frosta. Tlf 952 84 333. 70 minutter fra Trondheim, 40 minutter fra Værnes.",
  sti: "/kontakt",
  bilde: "/bilder/gaarden-skilt.jpg",
  alt: "Skiltet Myraunet Gård på plenen foran låven",
});

export default async function KontaktPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; dato?: string }>;
}) {
  const { type, dato } = await searchParams;
  return (
    <>
      <Brodsmuler sti="/kontakt" navn="Kontakt oss" />
      <section className="todelt">
        <div className="wrap">
          <div>
            <h1>Sjekk om datoen er ledig</h1>
            <p>Vi svarer vanligvis innen 24 timer. Dere kan også ringe Gustav eller komme innom og se gården.</p>
            <p className="direkte">
              <a href={site.phoneHref}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <div className="img"><Bilde src="/bilder/hanne-og-gustav.jpg" alt="Hanne og Gustav Myraune" forst /></div>
          </div>
          <InquiryForm kind="selskap" initialType={type} initialDato={dato} />
        </div>
      </section>
      <section className="paper reveal">
        <div className="wrap finnfram">
          <div className="body">
            <h2>Midt i Trøndelag, lett å komme til</h2>
            <p>Kvamdalsvegen 355, 7633 Frosta. Parkering for over 100 biler på gården.</p>
            <table><tbody>
              {reisetider.map((r) => (
                <tr key={r.hvordan}><td>{r.hvordan}</td><td>{r.tid}</td></tr>
              ))}
            </tbody></table>
            <div className="knapper">
            <a className="btn ghost" href="https://www.google.com/maps/search/?api=1&query=Kvamdalsvegen+355,+7633+Frosta" rel="noopener" target="_blank">
              Åpne i kart
            </a>
            <Link className="btn ghost" href="/overnatting">Overnatting på Frosta</Link>
            </div>
          </div>
          <Norgeskart />
        </div>
      </section>
    </>
  );
}
