"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { Slektning } from "@/lib/slekt";

const sum = (p: Slektning, tell: (p: Slektning) => number): number => tell(p) + (p.barn ?? []).reduce((n, b) => n + sum(b, tell), 0);
const medNavn = (p: Slektning) => sum(p, (x) => (x.navn && !x.d ? 1 : 0));
const utenNavn = (p: Slektning) => sum(p, (x) => x.antall ?? 0);

/** Hver gren kjennes igjen på plassen i treet, for flere har samme navn. */
type Gren = { sti: string; p: Slektning };
const grener = (p: Slektning, sti = "0"): Gren[] =>
  kortUnder(p).length ? [{ sti, p }, ...kortUnder(p).flatMap((b, i) => grener(b, `${sti}-${i}`))] : [];
/** Andreas og Magnus er de eneste uten slektskap på kortet. */
const harMeg = (p: Slektning): boolean => (p.navn !== undefined && !p.rel) || (p.barn ?? []).some(harMeg);

/** "Barn ikke funnet" er en merknad under kortet, ikke et kort i raden. */
const kortUnder = (p: Slektning) => (p.barn ?? []).filter((b) => b.navn || b.antall);
/** Nederst i treet står ektefellen som tekst, så hele raden får plass. */
const visPar = (p: Slektning) => Boolean(p.partner && p.barn?.length);
const bredde = (p: Slektning, lukket: Set<string>, sti = "0"): number =>
  Math.max(visPar(p) ? 2 : 1, lukket.has(sti) ? 0 : kortUnder(p).reduce((n, b, i) => n + bredde(b, lukket, `${sti}-${i}`), 0));

function Ansikt({ navn, bilde }: { navn: string; bilde?: string }) {
  return bilde
    ? <img className="ansikt" src={`/slekt/bilde/${bilde}`} alt="" width={48} height={48} />
    : <span className="ansikt" aria-hidden="true">{navn[0]}</span>;
}

function Kort({ p }: { p: Slektning }) {
  if (!p.navn) return <span className="navn ukjent">{p.tom}</span>;
  const klasse = `navn${p.d ? " borte" : ""}${p.rel ? "" : " meg"}`;
  const innhold = (
    <>
      <Ansikt navn={p.navn} bilde={p.ansikt} />
      {p.rel && <small>{p.rel}</small>}
      <b>{p.navn}</b>
      {p.d && <i>{p.d}</i>}
      {p.partner && !visPar(p) && <i>Gift med {p.partner.navn}</i>}
      {p.usikker && <i>{p.usikker}</i>}
    </>
  );
  return p.sist
    ? <a className={klasse} href={p.sist.u} target="_blank" rel="noopener noreferrer" title={`Sist funnet i avisa i ${p.sist.t}`}>{innhold}</a>
    : <span className={klasse}>{innhold}</span>;
}

type LeddProps = { p: Slektning; sti: string; lukket: Set<string>; bytt: (sti: string, knapp: HTMLElement) => void };

function Ledd({ p, sti, lukket, bytt }: LeddProps) {
  const barn = kortUnder(p);
  const apen = barn.length > 0 && !lukket.has(sti);
  const antall = barn.reduce((n, b) => n + medNavn(b) + utenNavn(b), 0);
  const merknad = (p.barn ?? []).find((b) => !b.navn && !b.antall);
  return (
    <li className={[visPar(p) && "gift", barn.length && "gren", apen && "harbarn"].filter(Boolean).join(" ") || undefined}>
      <div className="par">
        <Kort p={p} />
        {visPar(p) && p.partner && (
          <span className={`navn${p.partner.d ? " borte" : ""}`}>
            <Ansikt navn={p.partner.navn} bilde={p.partner.ansikt} />
            <b>{p.partner.navn}</b>
            {p.partner.d && <i>{p.partner.d}</i>}
          </span>
        )}
        {barn.length > 0 && (
          <button type="button" className="bryter" data-sti={sti} aria-expanded={apen} aria-label={`${apen ? "Lukk" : "Åpne"} grenen under ${p.navn}, ${antall} etterkommere`} onClick={(e) => bytt(sti, e.currentTarget)}>
            {apen ? "−" : `+ ${antall}`}
          </button>
        )}
      </div>
      {merknad && <p className="merknad">{merknad.tom}</p>}
      {apen && <ul>{barn.map((b, i) => <Ledd key={b.navn ?? b.tom} p={b} sti={`${sti}-${i}`} lukket={lukket} bytt={bytt} />)}</ul>}
    </li>
  );
}

export default function Levende({ topp }: { topp: Slektning }) {
  const alle = grener(topp);
  // Starter med grenen til Andreas og Magnus åpen, så treet får plass på skjermen. De andre åpnes ledd for ledd.
  const [lukket, setLukket] = useState(() => new Set(alle.filter(({ sti, p }) => !harMeg(p) && (p.tre || sti.split("-").length === 2)).map(({ sti }) => sti)));
  const rulle = useRef<HTMLDivElement>(null);
  const trykket = useRef<{ sti: string; x: number } | null>(null);

  function bytt(sti: string, knapp: HTMLElement) {
    trykket.current = { sti, x: knapp.getBoundingClientRect().left };
    const ny = new Set(lukket);
    if (!ny.delete(sti)) ny.add(sti);
    setLukket(ny);
  }

  // Treet blir bredere eller smalere, så vi ruller med for at knappen skal bli liggende under pekeren.
  useLayoutEffect(() => {
    const t = trykket.current;
    const knapp = t && rulle.current?.querySelector(`[data-sti="${t.sti}"]`);
    if (t && knapp && rulle.current) rulle.current.scrollLeft += knapp.getBoundingClientRect().left - t.x;
    trykket.current = null;
  }, [lukket]);

  return (
    <section className="levende">
      <div className="wrap">
        <h2>Slekta som lever i dag</h2>
        <p className="ingress">
          Vi vet om minst {medNavn(topp) + utenNavn(topp)} etterkommere av Gunnar og Mette, og har navnet på {medNavn(topp)}. Grå kort er de som er døde. Trykk på et navn for å se avisa der vi sist fant det. Vi har ikke funnet dødsfall på noen av de andre, men dødslistene på nett stopper i 2017.
        </p>
        <div className="styring">
          <button type="button" className="btn ghost" disabled={lukket.size === 0} onClick={() => setLukket(new Set())}>Åpne alle grener</button>
          <button type="button" className="btn ghost" onClick={() => setLukket(new Set(alle.filter(({ p }) => p.tre).map(({ sti }) => sti)))}>Lukk grenene</button>
        </div>
      </div>
      <div className="wrap vid">
        <div className="rulle" ref={rulle} tabIndex={0} role="region" aria-label="Slektstre fra Gunnar og Mette til i dag">
          <div className="stamtre" style={{ "--n": bredde(topp, lukket) } as CSSProperties}>
            <ul><Ledd p={topp} sti="0" lukket={lukket} bytt={bytt} /></ul>
          </div>
        </div>
      </div>
      <div className="wrap"><p className="ingress">Mangler det noen, eller er noe feil? Si fra til Andreas.</p></div>
    </section>
  );
}
