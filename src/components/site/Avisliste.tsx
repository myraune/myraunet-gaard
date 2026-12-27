"use client";

import { useState } from "react";
import type { Sak, Tema } from "@/lib/avisa";

const VALG: { id: Tema | "alle"; navn: string }[] = [
  { id: "alle", navn: "Alle" },
  { id: "gården", navn: "Myraunet Gård" },
  { id: "rågo", navn: "RÅGO" },
];

const dato = new Intl.DateTimeFormat("nb-NO", { day: "numeric", month: "long", timeZone: "UTC" });

export default function Avisliste({ saker }: { saker: Sak[] }) {
  const [valg, setValg] = useState<Tema | "alle">("alle");
  const synlige = saker.filter((s) => valg === "alle" || s.tema.includes(valg));
  const aar = [...new Set(synlige.map((s) => s.dato.slice(0, 4)))];

  return (
    <>
      <div className="filter" role="group" aria-label="Velg saker">
        {VALG.map(({ id, navn }) => (
          <button key={id} type="button" aria-pressed={valg === id} onClick={() => setValg(id)}>
            {navn} <span>{id === "alle" ? saker.length : saker.filter((s) => s.tema.includes(id)).length}</span>
          </button>
        ))}
      </div>
      {aar.map((a) => (
        <section className="aar" key={a} aria-label={a}>
          <h2>{a}</h2>
          <ul>
            {synlige.filter((s) => s.dato.startsWith(a)).map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener">
                  <img src={`/aviser/${s.logo}.png`} width={56} height={56} alt="" loading="lazy" />
                  <div>
                    <p className="kilde">
                      {s.avis}, <time dateTime={s.dato}>{dato.format(new Date(s.dato))}</time>
                      {s.side ? `, side ${s.side}` : ""}
                      {s.merknad ? `. ${s.merknad}` : ""}
                    </p>
                    <h3>{s.tittel}</h3>
                    <p>{s.tekst}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
