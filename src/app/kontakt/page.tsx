import type { Metadata } from "next";
import InquiryForm from "@/components/site/InquiryForm";
import Norgeskart, { reisetider } from "@/components/site/Norgeskart";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Sjekk om datoen er ledig på Myraunet Gård, Kvamdalsvegen 355, 7633 Frosta. Tlf 952 84 333.",
  alternates: { canonical: "/kontakt" },
};

export default async function KontaktPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; dato?: string }>;
}) {
  const { type, dato } = await searchParams;
  return (
    <>
      <section className="phero">
        <div className="wrap">
          <div className="top">
            <div>
              <p className="eyebrow">Kontakt</p>
              <h1>Sjekk om datoen er ledig</h1>
            </div>
            <div className="side">
              <p>Vi svarer vanligvis innen 24 timer. Dere kan også ringe eller komme innom og se gården.</p>
            </div>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: "clamp(40px,5vw,60px)" }}>
        <div className="wrap">
          <div className="date">
            <div>
              <p className="eyebrow">Forespørsel</p>
              <h2>Hva skal dere feire?</h2>
              <p>Gustav svarer på telefon 952 84 333 og på gustav@myraune.no.</p>
            </div>
            <InquiryForm kind="selskap" initialType={type} initialDato={dato} />
          </div>
        </div>
      </section>
      <section className="reveal">
        <div className="wrap finnfram">
          <div className="body">
            <p className="eyebrow" style={{ margin: "0" }}>Finn fram</p>
            <h2>Midt i Trøndelag, lett å komme til</h2>
            <p>Kvamdalsvegen 355, 7633 Frosta. Parkering for over 100 biler på gården.</p>
            <a className="btn ghost" style={{ justifySelf: "start" }} href="https://www.google.com/maps/search/?api=1&query=Kvamdalsvegen+355,+7633+Frosta" rel="noopener" target="_blank">
              Åpne i kart
            </a>
          </div>
          <Norgeskart />
          <ul className="reiser">
            {reisetider.map((r) => (
              <li key={r.hvordan}>
                <b>{r.tid}</b> {r.hvordan}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
