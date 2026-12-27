"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as Peker } from "react";
import type { Hendelse, Person, Slektning, Slektsbilde } from "@/lib/slekt";
import { levetid, slektskap } from "./deler";
import Notat, { type Valgt } from "./Notat";

/** Gunnar og Mette i nummereringen av forfedrene. Faren til n er 2n, moren 2n + 1. */
const TOPP = [32, 33];

const sum = (p: Slektning, tell: (p: Slektning) => number): number => tell(p) + (p.barn ?? []).reduce((n, b) => n + sum(b, tell), 0);
const medNavn = (p: Slektning) => sum(p, (x) => (x.navn && !x.d ? 1 : 0));
const utenNavn = (p: Slektning) => sum(p, (x) => x.antall ?? 0);

/** "Barn ikke funnet" er en merknad under kortet, ikke et kort i raden. */
const kortUnder = (p: Slektning) => (p.barn ?? []).filter((b) => b.navn || b.antall);
/** Nederst i treet står ektefellen som tekst, så hele raden får plass. */
const visPar = (p: Slektning) => Boolean(p.partner && p.barn?.length);

/** Hver gren kjennes igjen på plassen i treet, for flere har samme navn. */
type Gren = { sti: string; p: Slektning };
const grener = (p: Slektning, sti = "0"): Gren[] =>
  kortUnder(p).length ? [{ sti, p }, ...kortUnder(p).flatMap((b, i) => grener(b, `${sti}-${i}`))] : [];
/** Andreas og Magnus er de eneste uten slektskap på kortet. */
const harMeg = (p: Slektning): boolean => (p.navn !== undefined && !p.rel) || (p.barn ?? []).some(harMeg);

const bredde = (p: Slektning, lukket: Set<string>, sti = "0"): number =>
  Math.max(visPar(p) ? 2 : 1, lukket.has(sti) ? 0 : kortUnder(p).reduce((n, b, i) => n + bredde(b, lukket, `${sti}-${i}`), 0));

/** Et notat må si noe mer enn navnet. */
const harInfo = ({ person: p, slektning: s }: Valgt) =>
  Boolean(s?.sist || s?.usikker || (p && (p.f || p.d || p.merk || p.kilder || p.bilder?.length || p.fortelling)));

/** Alt kortene trenger, samlet så det kan sendes nedover i treet. */
type Felles = {
  person: (id?: number) => Person | undefined;
  forfar: (nr: number) => Person | undefined;
  lukket: Set<string>;
  oppe: Set<number>;
  valgt?: string;
  bytt: (sti: string, knapp: HTMLElement) => void;
  byttOpp: (nr: number, knapp: HTMLElement) => void;
  velg: (v: Valgt) => void;
};

function Kort({ v, d, ansikt, klasse = "", ekstra, f }: { v: Valgt; d?: string; ansikt?: string; klasse?: string; ekstra?: string[]; f: Felles }) {
  const innhold = (
    <>
      {ansikt
        ? <img className="ansikt" src={`/slekt/bilde/${ansikt}`} alt="" width={48} height={48} draggable={false} />
        : <span className="ansikt" aria-hidden="true">{v.navn[0]}</span>}
      {v.rolle && <small>{v.rolle}</small>}
      <b>{v.navn}</b>
      {d && <i>{d}</i>}
      {ekstra?.map((t) => <i key={t}>{t}</i>)}
    </>
  );
  return harInfo(v)
    ? <button type="button" className={`navn ${klasse}`} data-kort={v.nokkel} aria-expanded={f.valgt === v.nokkel} aria-controls="notat" onClick={() => f.velg(v)}>{innhold}<span className="mer" aria-hidden="true">i</span></button>
    : <span className={`navn ${klasse}`}>{innhold}</span>;
}

const antallOver = (nr: number, f: Felles): number =>
  [2 * nr, 2 * nr + 1].reduce((n, x) => n + (f.forfar(x) ? 1 + antallOver(x, f) : 0), 0);

function KnappOpp({ nr, f }: { nr: number; f: Felles }) {
  const antall = antallOver(nr, f);
  if (!antall) return null;
  const apen = f.oppe.has(nr);
  return (
    <button type="button" className="bryter opp" data-opp={nr} aria-expanded={apen} aria-label={`${apen ? "Lukk" : "Åpne"} forfedrene til ${f.forfar(nr)!.navn}, ${antall} personer`} onClick={(e) => f.byttOpp(nr, e.currentTarget)}>
      {apen ? "−" : `+ ${antall}`}
    </button>
  );
}

/** Foreldrene til nr, med sine foreldre over seg igjen. */
function Foreldre({ nr, f }: { nr: number; f: Felles }) {
  const par = [2 * nr, 2 * nr + 1].filter((n) => f.forfar(n));
  if (!f.oppe.has(nr) || !par.length) return null;
  return (
    <ul className="opp">
      {par.map((n) => {
        const p = f.forfar(n)!;
        return (
          <li key={n}>
            <Foreldre nr={n} f={f} />
            <div className="kortboks">
              <KnappOpp nr={n} f={f} />
              <Kort v={{ nokkel: `p${n}`, navn: p.navn, rolle: slektskap(n), person: p }} d={levetid(p)} ansikt={p.ansikt} klasse="borte" f={f} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Ledd({ p, sti, f }: { p: Slektning; sti: string; f: Felles }) {
  const barn = kortUnder(p);
  const apen = barn.length > 0 && !f.lukket.has(sti);
  const antall = barn.reduce((n, b) => n + medNavn(b) + utenNavn(b), 0);
  const merknad = (p.barn ?? []).find((b) => !b.navn && !b.antall);
  const rot = sti === "0";
  const kort = p.navn
    ? <Kort f={f} v={{ nokkel: sti, navn: p.navn, rolle: p.rel, person: f.person(p.person), slektning: p }} d={p.d} ansikt={p.ansikt} klasse={`${p.d ? "borte" : ""}${p.rel ? "" : " meg"}`}
        ekstra={[p.partner && !visPar(p) ? `Gift med ${p.partner.navn}` : "", p.usikker ?? ""].filter(Boolean)} />
    : <span className="navn ukjent">{p.tom}</span>;
  const make = visPar(p) && p.partner && (
    <Kort f={f} v={{ nokkel: `${sti}m`, navn: p.partner.navn, person: f.person(p.partner.person) }} d={p.partner.d} ansikt={p.partner.ansikt} klasse={p.partner.d ? "borte" : ""} />
  );
  const par = (
    <div className="par">
      {rot ? <><div className="kortboks"><KnappOpp nr={TOPP[0]} f={f} />{kort}</div><div className="kortboks"><KnappOpp nr={TOPP[1]} f={f} />{make}</div></> : <>{kort}{make}</>}
      {barn.length > 0 && (
        <button type="button" className="bryter" data-sti={sti} aria-expanded={apen} aria-label={`${apen ? "Lukk" : "Åpne"} grenen under ${p.navn}, ${antall} etterkommere`} onClick={(e) => f.bytt(sti, e.currentTarget)}>
          {apen ? "−" : `+ ${antall}`}
        </button>
      )}
    </div>
  );
  return (
    <li className={[rot && "rotledd", visPar(p) && "gift", barn.length && "gren", apen && "harbarn"].filter(Boolean).join(" ") || undefined}>
      {rot
        ? <div className="rot"><div className="opphav">{TOPP.map((n) => <div key={n}><Foreldre nr={n} f={f} /></div>)}</div>{par}</div>
        : par}
      {merknad && <p className="merknad">{merknad.tom}</p>}
      {apen && <ul>{barn.map((b, i) => <Ledd key={b.navn ?? b.tom} p={b} sti={`${sti}-${i}`} f={f} />)}</ul>}
    </li>
  );
}

export default function Levende({ topp, personer, historie, bilder }: { topp: Slektning; personer: Person[]; historie: Hendelse[]; bilder: Record<string, Slektsbilde> }) {
  const alle = grener(topp);
  const aner = new Map(personer.filter((p) => p.nr).map((p) => [p.nr!, p]));
  const medForeldre = [...aner.keys()].filter((n) => {
    if (!aner.has(2 * n) && !aner.has(2 * n + 1)) return false;
    let x = n;
    while (x > TOPP[1]) x = Math.floor(x / 2);
    return TOPP.includes(x);
  });
  // Starter med grenen til Andreas og Magnus og ett ledd opp. Resten åpnes ledd for ledd.
  const [lukket, setLukket] = useState(() => new Set(alle.filter(({ sti, p }) => !harMeg(p) && (p.tre || sti.split("-").length === 2)).map(({ sti }) => sti)));
  const [oppe, setOppe] = useState(() => new Set(TOPP));
  const [valgt, setValgt] = useState<Valgt | null>(null);

  const rulle = useRef<HTMLDivElement>(null);
  const trykket = useRef<{ hvem: string; x: number; y: number } | null>(null);
  const drag = useRef<{ x: number; y: number; venstre: number; topp: number; flyttet: boolean } | null>(null);

  const husk = (hvem: string, knapp: HTMLElement) => {
    const r = knapp.getBoundingClientRect();
    trykket.current = { hvem, x: r.left + r.width / 2, y: r.top };
  };
  function bytt(sti: string, knapp: HTMLElement) {
    husk(`[data-sti="${sti}"]`, knapp);
    const ny = new Set(lukket);
    if (!ny.delete(sti)) ny.add(sti);
    setLukket(ny);
  }
  function byttOpp(nr: number, knapp: HTMLElement) {
    husk(`[data-opp="${nr}"]`, knapp);
    const ny = new Set(oppe);
    if (!ny.delete(nr)) ny.add(nr);
    setOppe(ny);
  }

  /** Viser paret på toppen midt i kartet, med så mange forfedre over seg som det er plass til. */
  function midtstill() {
    const r = rulle.current;
    const rot = r?.querySelector(".rot > .par"), tre = r?.querySelector(".topp-ul");
    if (!r || !rot || !tre) return;
    const a = r.getBoundingClientRect(), b = rot.getBoundingClientRect();
    r.scrollLeft += b.left + b.width / 2 - (a.left + a.width / 2);
    r.scrollTop += b.top - a.top - Math.min(44 + b.top - tre.getBoundingClientRect().top, a.height * 0.45);
  }

  useLayoutEffect(() => rulle.current?.focus({ preventScroll: true }), []);

  // Treet endrer størrelse når en gren åpnes. Vi flytter kartet etter, så knappen blir liggende under pekeren.
  // Åpnes forfedre, får knappen likevel synke så mye at de nye kortene synes.
  // Uten en knapp i treet er siden nettopp åpnet, eller hele treet er åpnet eller lukket. Da begynner vi på midten.
  useLayoutEffect(() => {
    const t = trykket.current, r = rulle.current;
    const knapp = t && r?.querySelector(t.hvem);
    trykket.current = null;
    if (!t || !knapp || !r) return midtstill();
    const k = knapp.getBoundingClientRect(), ramme = r.getBoundingClientRect();
    r.scrollLeft += k.left + k.width / 2 - t.x;
    const plass = knapp.matches('.opp[aria-expanded="true"]') ? Math.max(t.y, Math.min(ramme.top + 230, ramme.bottom - 60)) : t.y;
    r.scrollTop += k.top - plass;
  }, [lukket, oppe]);

  // Musa over kartet gir det piltastene, men aldri mens noen skriver eller leser et stort bilde.
  function taPiltastene() {
    const a = document.activeElement;
    if (!a || a === document.body || a.closest(".notat")) rulle.current?.focus({ preventScroll: true });
  }

  function ned(e: Peker<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || e.button !== 0 || !rulle.current) return;
    drag.current = { x: e.clientX, y: e.clientY, venstre: rulle.current.scrollLeft, topp: rulle.current.scrollTop, flyttet: false };
  }
  function flytt(e: Peker<HTMLDivElement>) {
    const d = drag.current, r = rulle.current;
    if (!d || !r) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.flyttet) {
      if (Math.hypot(dx, dy) < 5) return;
      d.flyttet = true;
      r.setPointerCapture(e.pointerId);
      r.classList.add("drar");
    }
    r.scrollLeft = d.venstre - dx;
    r.scrollTop = d.topp - dy;
  }
  function slipp() {
    rulle.current?.classList.remove("drar");
    if (drag.current?.flyttet) {
      // Klikket som følger etter et drag skal ikke åpne et kort.
      const stopp = (e: MouseEvent) => e.stopPropagation();
      window.addEventListener("click", stopp, { capture: true, once: true });
      setTimeout(() => window.removeEventListener("click", stopp, true));
      rulle.current?.focus({ preventScroll: true });
    }
    drag.current = null;
  }

  function lukkNotat() {
    const kort = valgt && rulle.current?.querySelector<HTMLElement>(`[data-kort="${valgt.nokkel}"]`);
    setValgt(null);
    (kort ?? rulle.current)?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (!valgt) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) setValgt(null);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [valgt]);

  const f: Felles = {
    person: (id) => (id === undefined ? undefined : personer.find((p) => p.id === id)),
    forfar: (nr) => aner.get(nr),
    lukket, oppe, valgt: valgt?.nokkel, bytt, byttOpp,
    velg: (v) => setValgt(valgt?.nokkel === v.nokkel ? null : v),
  };

  return (
    <section className="levende">
      <div className="wrap">
        <h2>Slekta fra 1700-tallet til i dag</h2>
        <p className="ingress">
          Dra treet dit du vil, eller bruk piltastene. Trykk på et kort med «i» for å lese notatet. Grå kort er de som er døde. Vi vet om minst {medNavn(topp) + utenNavn(topp)} etterkommere av Gunnar og Mette som lever i dag, og har navnet på {medNavn(topp)}. Dødslistene på nett stopper i 2017.
        </p>
        <div className="styring">
          <button type="button" className="btn ghost" disabled={lukket.size === 0 && medForeldre.every((n) => oppe.has(n))} onClick={() => { setLukket(new Set()); setOppe(new Set(medForeldre)); }}>Åpne alle grener</button>
          <button type="button" className="btn ghost" onClick={() => { setLukket(new Set(alle.filter(({ p }) => p.tre).map(({ sti }) => sti))); setOppe(new Set()); }}>Lukk grenene</button>
        </div>
      </div>
      <div className="wrap vid">
        <div className="kartflate">
          <div className="rulle" ref={rulle} tabIndex={0} role="region" aria-label="Slektstre. Bruk piltastene for å flytte deg." onPointerEnter={(e) => e.pointerType === "mouse" && taPiltastene()} onPointerDown={ned} onPointerMove={flytt} onPointerUp={slipp} onPointerCancel={slipp}>
            <div className="stamtre" style={{ "--n": bredde(topp, lukket) } as CSSProperties}>
              <ul className="topp-ul"><Ledd p={topp} sti="0" f={f} /></ul>
            </div>
          </div>
          <button type="button" className="midten" onClick={midtstill}>Til midten</button>
          {valgt && <Notat valgt={valgt} personer={personer} historie={historie} bilder={bilder} lukk={lukkNotat} />}
        </div>
      </div>
      <div className="wrap"><p className="ingress">Mangler det noen, eller er noe feil? Si fra til Andreas.</p></div>
    </section>
  );
}
