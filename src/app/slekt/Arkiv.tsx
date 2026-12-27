"use client";

import { useState } from "react";
import type { Arkivsak, Slektsbilde } from "@/lib/slekt";

const TYPER: [Arkivsak["type"], string][] = [
  ["avis", "Aviser"], ["bok", "Bygdebøker"], ["kirkebok", "Kirkebøker"], ["telling", "Folketellinger"], ["bilde", "Bilder"], ["ting", "Ting"], ["brev", "Brev og papirer"],
];
const MND = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];

function skrivDato(dato: string) {
  const [ar, mnd, dag] = dato.split("-");
  return ar && [dag && `${Number(dag)}.`, mnd && MND[Number(mnd) - 1], ar].filter(Boolean).join(" ");
}

/** Ting uten dato kommer alltid sist, uansett hvilken vei lista er sortert. */
const sorter = (nyest: boolean) => (a: Arkivsak, b: Arkivsak) =>
  !a.dato || !b.dato ? Number(!a.dato) - Number(!b.dato) : (nyest ? -1 : 1) * a.dato.localeCompare(b.dato);

export default function Arkiv({ saker, bilder }: { saker: Arkivsak[]; bilder: Record<string, Slektsbilde> }) {
  const [sok, setSok] = useState("");
  const [type, setType] = useState<Arkivsak["type"] | null>(null);
  const [nyest, setNyest] = useState(false);

  const ord = sok.trim().toLowerCase().split(/\s+/);
  const funnet = saker.filter((s) => {
    const alt = [s.tittel, s.tekst, s.kilde, skrivDato(s.dato), ...s.folk.map((f) => f.navn)].join(" ").toLowerCase();
    return ord.every((o) => alt.includes(o));
  });
  const vist = funnet.filter((s) => !type || s.type === type).sort(sorter(nyest));

  return (
    <section>
      <div className="wrap">
        <div className="alle-topp">
          <div>
            <h2>Arkivet</h2>
            <p className="ingress">Aviser, bygdebøker, kirkebøker og bilder om slekta og gården.</p>
          </div>
          <label>
            Søk etter navn, sted eller år
            <input type="search" value={sok} onChange={(e) => setSok(e.target.value)} />
          </label>
        </div>
        <div className="typer" role="group" aria-label="Vis bare">
          <button type="button" aria-pressed={!type} onClick={() => setType(null)}>Alt<span>{funnet.length}</span></button>
          {TYPER.filter(([t]) => saker.some((s) => s.type === t)).map(([t, navn]) => (
            <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)}>{navn}<span>{funnet.filter((s) => s.type === t).length}</span></button>
          ))}
        </div>
        <div className="arkiv-rad">
          <p aria-live="polite">{vist.length ? `Viser ${vist.length} av ${saker.length}` : "Ingen treff. Prøv et annet ord."}</p>
          <button type="button" onClick={() => setNyest(!nyest)}>{nyest ? "Vis eldste først" : "Vis nyeste først"}</button>
        </div>
        <ul className="arkiv">
          {vist.map((s) => {
            const b = s.bilde ? bilder[s.bilde] : null;
            return (
              <li key={s.id}>
                {b && (
                  <button type="button" className="foto" data-tekst={s.tittel}>
                    <img src={`/slekt/bilde/${b.navn}`} alt={s.tittel} width={b.b} height={b.h} loading="lazy" />
                  </button>
                )}
                <div className="innhold">
                  <small>{[s.nar || skrivDato(s.dato) || "Uten dato", s.kilde].filter(Boolean).join(" · ")}</small>
                  <b>{s.u ? <a href={s.u} target="_blank" rel="noopener noreferrer">{s.tittel}</a> : s.tittel}</b>
                  {s.tekst && <p>{s.tekst}</p>}
                  {s.folk.length > 0 && (
                    <div className="folk">{s.folk.map((f) => f.nr ? <a key={f.navn} href={`#p${f.nr}`}>{f.navn}</a> : <span key={f.navn}>{f.navn}</span>)}</div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
