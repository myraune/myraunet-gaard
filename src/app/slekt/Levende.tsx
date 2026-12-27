import type { CSSProperties } from "react";
import type { Slektning } from "@/lib/slekt";

const sum = (p: Slektning, tell: (p: Slektning) => number): number => tell(p) + (p.barn ?? []).reduce((n, b) => n + sum(b, tell), 0);
const medNavn = (p: Slektning) => sum(p, (x) => (x.navn && !x.d ? 1 : 0));
const utenNavn = (p: Slektning) => sum(p, (x) => x.antall ?? 0);

/** De som får et eget tre under oversikten. */
const egneTrar = (p: Slektning): Slektning[] => (p.tre ? [p] : (p.barn ?? []).flatMap(egneTrar));

/** "Barn ikke funnet" er en merknad under kortet, ikke et kort i raden. */
const kortUnder = (p: Slektning) => (p.barn ?? []).filter((b) => b.navn || b.antall);
/** Nederst i treet står ektefellen som tekst, så hele raden får plass. */
const visPar = (p: Slektning) => Boolean(p.partner && p.barn?.length);
const bredde = (p: Slektning, stopp: boolean): number =>
  Math.max(visPar(p) ? 2 : 1, stopp && p.tre ? 0 : kortUnder(p).reduce((n, b) => n + bredde(b, stopp), 0));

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

function Ledd({ p, stopp }: { p: Slektning; stopp: boolean }) {
  const slutt = stopp && p.tre;
  const barn = slutt ? [] : kortUnder(p);
  const merknad = (p.barn ?? []).find((b) => !b.navn && !b.antall);
  return (
    <li className={[visPar(p) && "gift", barn.length && "harbarn"].filter(Boolean).join(" ") || undefined}>
      <div className="par">
        <Kort p={p} />
        {visPar(p) && p.partner && (
          <span className={`navn${p.partner.d ? " borte" : ""}`}>
            <Ansikt navn={p.partner.navn} bilde={p.partner.ansikt} />
            <b>{p.partner.navn}</b>
            {p.partner.d && <i>{p.partner.d}</i>}
          </span>
        )}
      </div>
      {slutt && <p className="merknad"><a href={`#${anker(p)}`}>Se {medNavn(p) + utenNavn(p)} etterkommere</a></p>}
      {!slutt && merknad && <p className="merknad">{merknad.tom}</p>}
      {barn.length > 0 && <ul>{barn.map((b) => <Ledd key={b.navn ?? b.tom} p={b} stopp={stopp} />)}</ul>}
    </li>
  );
}

const anker = (p: Slektning) => `tre-${p.tre?.toLowerCase().replaceAll(" ", "-")}`;

function Stamtre({ p, stopp = false, navn }: { p: Slektning; stopp?: boolean; navn: string }) {
  return (
    <div className="rulle" tabIndex={0} role="region" aria-label={navn}>
      <div className="stamtre" style={{ "--n": bredde(p, stopp) } as CSSProperties}><ul><Ledd p={p} stopp={stopp} /></ul></div>
    </div>
  );
}

export default function Levende({ topp }: { topp: Slektning }) {
  return (
    <section className="levende">
      <div className="wrap">
        <h2>Slekta som lever i dag</h2>
        <p className="ingress">
          Vi vet om minst {medNavn(topp) + utenNavn(topp)} etterkommere av Gunnar og Mette, og har navnet på {medNavn(topp)}. Grå kort er de som er døde. Trykk på et navn for å se avisa der vi sist fant det. Vi har ikke funnet dødsfall på noen av de andre, men dødslistene på nett stopper i 2017.
        </p>
      </div>
      <div className="wrap vid slektstrar">
        <Stamtre p={topp} stopp navn="Oversikt fra Gunnar og Mette" />
        {egneTrar(topp).map((p) => (
          <article key={p.tre} id={anker(p)}>
            <h3>{p.tre}</h3>
            <p>{medNavn(p) + utenNavn(p)} etterkommere som lever i dag</p>
            <Stamtre p={p} navn={`Slektstreet under ${p.tre}`} />
          </article>
        ))}
      </div>
      <div className="wrap"><p className="ingress">Mangler det noen, eller er noe feil? Si fra til Andreas.</p></div>
    </section>
  );
}
