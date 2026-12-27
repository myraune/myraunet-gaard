import type { ReactNode } from "react";
import { site } from "@/lib/content";
import Bilde from "./Bilde";
import JsonLd from "./JsonLd";

export default function Sidetopp({
  tittel,
  tekst,
  sti,
  navn,
  bilde,
  children,
}: {
  tittel: string;
  tekst: string;
  /** Adressen og navnet på siden, til brødsmulene Google viser i søket. */
  sti: string;
  navn: string;
  bilde?: { src: string; alt: string; style?: React.CSSProperties };
  children?: ReactNode;
}) {
  return (
    <section className={bilde ? "topp" : "topp uten-bilde"}>
      <Brodsmuler sti={sti} navn={navn} />
      <div className="wrap">
        <div>
          <h1>{tittel}</h1>
          <p>{tekst}</p>
          {children && <div className="hopp">{children}</div>}
        </div>
        {bilde && (
          <figure>
            <Bilde {...bilde} forst sizes="(max-width:999px) 100vw, 55vw" />
          </figure>
        )}
      </div>
    </section>
  );
}

export function Brodsmuler({ sti, navn }: { sti: string; navn: string }) {
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: site.url },
          { "@type": "ListItem", position: 2, name: navn, item: `${site.url}${sti}` },
        ],
      }}
    />
  );
}
