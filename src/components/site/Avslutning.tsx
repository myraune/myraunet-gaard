import Link from "next/link";
import { site } from "@/lib/content";

export default function Avslutning({ tittel, tekst }: { tittel: string; tekst: string }) {
  return (
    <section className="slutt">
      <div className="wrap">
        <div className="cta">
          <div>
            <h2>{tittel}</h2>
            <p>{tekst}</p>
          </div>
          <div className="btns">
            <Link className="btn" href="/kontakt">Sjekk dato</Link>
            <a className="btn ghost" href={site.phoneHref}>Ring {site.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
