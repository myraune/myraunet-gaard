"use client";

import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent as Tast, type PointerEvent as Peker } from "react";
import type { Familie, Hendelse, Person, Slektning, Slektsbilde } from "@/lib/slekt";
import { levetid, slektskap } from "./deler";
import Notat, { type Valgt } from "./Notat";

const MINST = 0.1, STORST = 2, STEG = 1.25, GAP = 6;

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
const harInfo = ({ person: p, slektning: s, sosialt, fodt }: Valgt) =>
  Boolean(sosialt || fodt || s?.sist || s?.usikker || (p && (p.f || p.d || p.merk || p.kilder || p.bilder?.length || p.fortelling)));

/** Alt kortene trenger, samlet så det kan sendes nedover i treet. */
type Felles = {
  /** Numrene til paret på toppen. */
  topp: [number, number];
  /** Familien som henger på kortet til forfaren med dette nummeret. */
  gren: (nr?: number) => Familie | undefined;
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
    ? <button type="button" className={`navn ${klasse}`} data-kort={v.nokkel} aria-expanded={f.valgt === v.nokkel} aria-controls="notat" onClick={() => f.velg({ ...v, ansikt })}>{innhold}<span className="mer" aria-hidden="true">i</span></button>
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

/** Familien til en av foreldrene, foldet ut over kortet til barnet deres. */
function Sidegren({ nr, person, f }: { nr: number; person: number; f: Felles }) {
  const familie = f.gren(nr)!;
  return (
    <div className="sidegren">
      <ul className="topp-ul"><Ledd p={familie.topp} sti={`g${nr}`} f={{ ...f, topp: familie.nr }} rot bro={person} /></ul>
    </div>
  );
}

/** Knappen som folder familien til foreldrene ut og inn. */
function KnappGren({ nr, f }: { nr: number; f: Felles }) {
  const familie = f.gren(nr)!;
  const apen = f.oppe.has(nr);
  const antall = medNavn(familie.topp) + utenNavn(familie.topp);
  return (
    <button type="button" className="bryter opp" data-opp={nr} aria-expanded={apen} aria-label={`${apen ? "Lukk" : "Åpne"} ${familie.navn}-familien, ${antall} personer`} onClick={(e) => f.byttOpp(nr, e.currentTarget)}>
      {apen ? "−" : `+ ${familie.navn}`}
    </button>
  );
}

function Ledd({ p, sti, f, rot = sti === "0", bro }: { p: Slektning; sti: string; f: Felles; rot?: boolean; bro?: number }) {
  const barn = kortUnder(p);
  const apen = barn.length > 0 && !f.lukket.has(sti);
  const antall = barn.reduce((n, b) => n + medNavn(b) + utenNavn(b), 0);
  const merknad = (p.barn ?? []).find((b) => !b.navn && !b.antall);
  const kort = p.navn
    ? <Kort f={f} v={{ nokkel: sti, navn: p.navn, rolle: p.rel, person: f.person(p.person), slektning: p, sosialt: p.sosialt, fodt: p.fodt, alder: p.alder }} d={p.d ?? p.alder} ansikt={p.ansikt} klasse={`${p.d ? "borte" : ""}${p.rel ? "" : " meg"}`}
        ekstra={[p.partner && !visPar(p) ? `Gift med ${p.partner.navn}` : "", p.usikker ?? ""].filter(Boolean)} />
    : <span className="navn ukjent">{p.tom}</span>;
  const make = visPar(p) && p.partner && (
    <Kort f={f} v={{ nokkel: `${sti}m`, navn: p.partner.navn, person: f.person(p.partner.person), sosialt: p.partner.sosialt, fodt: p.partner.fodt, alder: p.partner.alder }} d={p.partner.d ?? p.partner.alder} ansikt={p.partner.ansikt} klasse={p.partner.d ? "borte" : ""} />
  );
  // Er ektefellen barn i en annen familie, bærer kortet den familien over seg.
  const makeNr = f.person(p.partner?.person)?.nr;
  const harGren = !rot && Boolean(make && f.gren(makeNr));
  const utfoldet = harGren && f.oppe.has(makeNr!);
  const par = (
    <div className="par">
      {rot ? <><div className="kortboks"><KnappOpp nr={f.topp[0]} f={f} />{kort}</div><div className="kortboks"><KnappOpp nr={f.topp[1]} f={f} />{make}</div></> : <>
        {kort}
        {harGren ? (
          <div className="medgren">
            <div className="kortboks"><KnappGren nr={makeNr!} f={f} />{make}</div>
          </div>
        ) : make}
      </>}
      {barn.length > 0 && (
        <button type="button" className="bryter" data-sti={sti} aria-expanded={apen} aria-label={`${apen ? "Lukk" : "Åpne"} grenen under ${p.navn}, ${antall} etterkommere`} onClick={(e) => f.bytt(sti, e.currentTarget)}>
          {apen ? "−" : `+ ${antall}`}
        </button>
      )}
    </div>
  );
  return (
    <li className={[rot && "rotledd", visPar(p) && "gift", barn.length && "gren", apen && "harbarn", utfoldet && "utfoldet"].filter(Boolean).join(" ") || undefined}>
      {rot
        ? <div className="rot"><div className="opphav">{f.topp.map((n) => <div key={n}><Foreldre nr={n} f={f} /></div>)}</div>{par}</div>
        : par}
      {utfoldet && <Sidegren nr={makeNr!} person={p.partner!.person!} f={f} />}
      {merknad && <p className="merknad">{merknad.tom}</p>}
      {apen && (
        <ul>
          {bro !== undefined && <li className="bro" aria-hidden="true"><span /></li>}
          {barn.map((b, i) => (bro === undefined || b.person !== bro) && <Ledd key={b.navn ?? b.tom} p={b} sti={`${sti}-${i}`} f={f} />)}
        </ul>
      )}
    </li>
  );
}

type Oppslag = { personer: Person[]; historie: Hendelse[]; bilder: Record<string, Slektsbilde> };

export default function Levende({ familier, ...oppslag }: { familier: Familie[] } & Oppslag) {
  return (
    <section className="levende">
      <div className="wrap">
        <h2>Slekta fra 1700-tallet til i dag</h2>
      </div>
      <Kart familie={familier[0]} grener={familier.slice(1)} {...oppslag} />
      <div className="wrap"><p className="ingress">Mangler det noen, eller er noe feil? Si fra til Andreas.</p></div>
    </section>
  );
}

function Kart({ familie: { topp, nr }, grener: sidegrener, personer, historie, bilder }: { familie: Familie; grener: Familie[] } & Oppslag) {
  // En familie henger på kortet til barnet sitt: er paret på toppen nr 18 og 19, er barnet nr 9.
  const vedKort = new Map(sidegrener.map((g) => [Math.floor(g.nr[0] / 2), g]));
  const alle = grener(topp);
  const familier = [topp, ...sidegrener.map((g) => g.topp)];
  const antallAlle = familier.reduce((n, t) => n + medNavn(t) + utenNavn(t), 0);
  const navnAlle = familier.reduce((n, t) => n + medNavn(t), 0);
  const aner = new Map(personer.filter((p) => p.nr).map((p) => [p.nr!, p]));
  const medForeldre = [...aner.keys()].filter((n) => {
    if (!aner.has(2 * n) && !aner.has(2 * n + 1)) return false;
    if (vedKort.has(n)) return true;
    const topper = [nr, ...sidegrener.map((g) => g.nr)].flat();
    for (let x = n; x > 0; x = Math.floor(x / 2)) if (topper.includes(x)) return true;
    return false;
  });
  // Starter med grenen til Andreas og Magnus og ett ledd opp. Resten åpnes ledd for ledd.
  const grenStier = [...vedKort].flatMap(([barn, g]) => grener(g.topp, `g${barn}`).map(({ sti }) => sti));
  const [lukket, setLukket] = useState(() => new Set([
    ...alle.filter(({ sti, p }) => !harMeg(p) && (p.tre || sti.split("-").length === 2)).map(({ sti }) => sti),
    // Sidegrenene viser bare paret og barna deres til å begynne med.
    ...grenStier.filter((sti) => sti.includes("-")),
  ]));
  const [oppe, setOppe] = useState(() => new Set(nr));
  const [valgt, setValgt] = useState<Valgt | null>(null);

  const [zoom, setZoom] = useState(1);

  const rulle = useRef<HTMLDivElement>(null);
  /** Siste ønskede zoom. Klyp kommer raskere enn treet tegnes. */
  const naZoom = useRef(1);
  const anker = useRef<{ x: number; y: number; fx: number; fy: number } | null>(null);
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
    // Er det for langt mellom de to, viser vi den første av dem i stedet for tomrommet.
    const forste = rot.querySelector(".navn")?.getBoundingClientRect();
    const m = forste && 2 * (b.left + b.width / 2 - forste.left) > a.width ? forste : b;
    r.scrollLeft += m.left + m.width / 2 - (a.left + a.width / 2);
    r.scrollTop += b.top - a.top - Math.min(44 + b.top - tre.getBoundingClientRect().top, a.height * 0.45);
  }

  useLayoutEffect(() => rulle.current?.focus({ preventScroll: true }), []);

  /** Hvert ledd er én rad: alle kortene i samme generasjon får høyden til det høyeste. */
  useLayoutEffect(() => {
    const r = rulle.current;
    if (!r) return;
    const rader = new Map<number, HTMLElement[]>();
    const sett = (ledd: number, ul: HTMLElement) => rader.set(ledd, [...(rader.get(ledd) ?? []), ul]);
    /** Går gjennom treet og gir hver rad nummeret til leddet sitt. */
    const gaa = (ul: HTMLElement, ledd: number) => {
      sett(ledd, ul);
      for (const li of ul.children) {
        if (!(li instanceof HTMLElement) || li.classList.contains("bro")) continue;
        // forfedrene står over, ett ledd for hver liste
        for (const opp of li.querySelectorAll<HTMLElement>(":scope > .opphav > div > ul.opp, :scope > ul.opp")) gaa(opp, ledd - 1);
        // en utfoldet familie starter ett ledd over kortet den henger på
        for (const side of li.querySelectorAll<HTMLElement>(":scope > .par > .medgren > .sidegren > ul")) gaa(side, ledd - 1);
        for (const ned of li.querySelectorAll<HTMLElement>(":scope > ul:not(.opp)")) gaa(ned, ledd + 1);
      }
    };
    const topp = r.querySelector<HTMLElement>(".stamtre > ul");
    if (!topp) return;
    for (const u of r.querySelectorAll<HTMLElement>("ul")) u.style.removeProperty("--kh");
    gaa(topp, 0);
    for (const [, lister] of rader) {
      let h = 0;
      for (const ul of lister) for (const k of ul.querySelectorAll<HTMLElement>(":scope > li > .par .navn, :scope > li > .kortboks > .navn")) h = Math.max(h, k.offsetHeight);
      if (h) for (const ul of lister) ul.style.setProperty("--kh", `${h}px`);
    }
  });

  /** En utfoldet familie skal stå i takt med resten: søskenraden på samme rad som ektefellen,
      og raden over får luft nok til at familien får plass. */
  useLayoutEffect(() => {
    const r = rulle.current;
    if (!r) return;
    const z = naZoom.current || 1;
    const topp = (el: Element) => el.getBoundingClientRect().top / z;
    const grener = [...r.querySelectorAll<HTMLElement>(".sidegren")];
    // Nullstiller alt først, ellers måles det på et oppsett denne koden selv har endret.
    for (const u of r.querySelectorAll<HTMLElement>("ul")) u.style.removeProperty("--luft");
    for (const s of grener) (s.firstElementChild as HTMLElement).style.transform = "none";
    const flytt = grener.map((s) => {
      const kort = s.closest("li")?.querySelector(":scope > .par .medgren > .kortboks > .navn");
      const sosken = s.querySelector("li.bro")?.parentElement?.querySelector(":scope > li:not(.bro) .navn");
      return kort && sosken ? Math.round(topp(kort) - topp(sosken)) : 0;
    });
    grener.forEach((s, i) => { if (flytt[i]) (s.firstElementChild as HTMLElement).style.transform = `translateY(${flytt[i]}px)`; });

    // Familien tar plass til høyre. Forfedrene over må flytte like mye til venstre for å stå over sine egne barn.
    for (const li of r.querySelectorAll<HTMLElement>("li")) li.style.removeProperty("--skjev");
    const skjev = new Map<HTMLElement, number>();
    for (const li of r.querySelectorAll<HTMLElement>("li")) { li.style.removeProperty("--gren"); li.style.removeProperty("--bro"); }
    /** Gir hver familie plassen sin, og skyver forfedrene over like mye til venstre. */
    const settBredder = (ekstra: Map<Element, number>) => {
      skjev.clear();
      for (const s of grener) {
        const vert = s.closest("li");
        const tre = s.firstElementChild as HTMLElement;
        const bredde = tre.getBoundingClientRect().width / z + GAP + (ekstra.get(s) ?? 0);
        vert?.style.setProperty("--gren", `${Math.round(bredde)}px`);
        for (let li: HTMLElement | null | undefined = vert; li; li = li.parentElement?.closest("li")) {
          if (li !== vert && li.closest(".sidegren")) break;
          skjev.set(li, (skjev.get(li) ?? 0) + bredde / 2);
        }
      }
      for (const li of r.querySelectorAll<HTMLElement>("li")) li.style.removeProperty("--skjev");
      for (const [li, v] of skjev) li.style.setProperty("--skjev", `${Math.round(v)}px`);
    };
    const ekstra = new Map<Element, number>();
    settBredder(ekstra);
    // Forfedrene over kan likevel rekke inn i kolonnen. Da måles overlappet og plassen utvides,
    // og siden det flytter treet igjen gjentas det til ingen kort ligger oppå hverandre.
    for (let runde = 0; runde < 5; runde++) {
      let endret = false;
      for (const s of grener) {
        // selve treet, ikke den null høye boksen rundt
        const b = (s.firstElementChild as HTMLElement).getBoundingClientRect();
        let inn = 0;
        for (const k of r.querySelectorAll<HTMLElement>(".navn")) {
          if (s.contains(k)) continue;
          const a = k.getBoundingClientRect();
          if (a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom) inn = Math.max(inn, a.right - b.left);
        }
        if (inn > 0) { ekstra.set(s, (ekstra.get(s) ?? 0) + Math.ceil(inn / z) + GAP); endret = true; }
      }
      if (!endret) break;
      settBredder(ekstra);
    }
    // streken fra ektefellen bort til familien sin
    for (const s of grener) {
      const vert = s.closest("li");
      const kort = vert?.querySelector(":scope > .par .medgren > .kortboks > .navn");
      const bro = s.querySelector("li.bro");
      if (!kort || !bro || !vert) continue;
      const a = kort.getBoundingClientRect(), b = bro.getBoundingClientRect();
      vert.style.setProperty("--bro", `${Math.max(0, Math.round((b.left - a.right) / z))}px`);
    }
  });

  /** Punktet i treet (fx, fy) skal ligge på (x, y) på skjermen etter zoomingen. */
  function fest() {
    const a = anker.current, r = rulle.current, tre = r?.querySelector(".topp-ul")?.getBoundingClientRect();
    anker.current = null;
    if (!a || !r || !tre) return;
    r.scrollLeft += tre.left + a.fx * tre.width - a.x;
    r.scrollTop += tre.top + a.fy * tre.height - a.y;
  }
  /** Zoomer rundt et punkt på skjermen, ellers rundt midten av kartet. */
  function zoomTil(ny: number, punkt?: { x: number; y: number }) {
    const r = rulle.current, tre = r?.querySelector(".topp-ul")?.getBoundingClientRect();
    if (!r || !tre) return;
    const ramme = r.getBoundingClientRect();
    const { x, y } = punkt ?? { x: ramme.left + ramme.width / 2, y: ramme.top + ramme.height / 2 };
    anker.current = { x, y, fx: (x - tre.left) / tre.width, fy: (y - tre.top) / tre.height };
    naZoom.current = Math.min(STORST, Math.max(MINST, ny));
    setZoom(naZoom.current);
  }
  function visHele() {
    const r = rulle.current, tre = r?.querySelector(".topp-ul")?.getBoundingClientRect();
    if (!r || !tre) return;
    const a = r.getBoundingClientRect();
    const hoyde = a.height - 64; // resten er til knappene nederst
    naZoom.current = Math.min(1, Math.max(MINST, zoom * Math.min((a.width - 32) / tre.width, (hoyde - 64) / tre.height)));
    anker.current = { x: a.left + a.width / 2, y: a.top + hoyde / 2 + 12, fx: 0.5, fy: 0.5 };
    if (naZoom.current === zoom) fest();
    else setZoom(naZoom.current);
  }
  useLayoutEffect(fest, [zoom]);

  // Klyp på styreflate kommer som hjulet med ctrl. Lytterne må kunne stoppe nettleserens egen zoom, og det kan ikke React sine.
  const zoomer = useEffectEvent(zoomTil);
  useEffect(() => {
    const r = rulle.current;
    if (!r) return;
    let klyp: { avstand: number; zoom: number } | null = null;
    const mal = ([a, b]: TouchList | Touch[]) => ({ avstand: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 });
    const hjul = (e: WheelEvent) => {
      // Hjulet zoomer, slik det gjør i andre slektskart. Sideveis rulling får flytte treet.
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      // Et hakk på musehjulet er rundt 100, klyp gir små tall. Hjulet skal gå roligere enn klypen.
      const fart = e.ctrlKey || e.metaKey ? 100 : 320;
      zoomer(naZoom.current * Math.exp(-Math.max(-25, Math.min(25, e.deltaY)) / fart), { x: e.clientX, y: e.clientY });
    };
    const start = (e: TouchEvent) => { klyp = e.touches.length === 2 ? { avstand: mal(e.touches).avstand, zoom: naZoom.current } : null; };
    const flytt = (e: TouchEvent) => {
      if (!klyp || e.touches.length !== 2) return;
      e.preventDefault();
      const m = mal(e.touches);
      zoomer((klyp.zoom * m.avstand) / klyp.avstand, m);
    };
    r.addEventListener("wheel", hjul, { passive: false });
    r.addEventListener("touchstart", start, { passive: true });
    r.addEventListener("touchend", start, { passive: true });
    r.addEventListener("touchmove", flytt, { passive: false });
    return () => {
      r.removeEventListener("wheel", hjul);
      r.removeEventListener("touchstart", start);
      r.removeEventListener("touchend", start);
      r.removeEventListener("touchmove", flytt);
    };
  }, []);

  function taster(e: Tast) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "+") zoomTil(zoom * STEG);
    else if (e.key === "-") zoomTil(zoom / STEG);
    else if (e.key === "0") zoomTil(1);
  }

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
    if (!a || a === document.body || a.closest(".notat, .kartknapper")) rulle.current?.focus({ preventScroll: true });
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
    topp: nr, lukket, oppe, valgt: valgt?.nokkel, bytt, byttOpp,
    gren: (n) => (n === undefined ? undefined : vedKort.get(n)),
    velg: (v) => setValgt(valgt?.nokkel === v.nokkel ? null : v),
  };

  return (
    <>
      <div className="wrap">
        <p className="ingress">
          Dra treet dit du vil, eller bruk piltastene. Zoom med hjulet, med + og −, eller klyp med to fingre. Trykk på et kort med «i» for å lese notatet, og på «+ {sidegrener.map((g) => g.navn).join("» eller «+ ")}» for å folde ut den familien over kortet den hører til. Grå kort er de som er døde. Vi vet om minst {antallAlle} etterkommere som trolig lever i dag, og har navnet på {navnAlle}. Dødslistene på nett stopper i 2017.
        </p>
        <div className="styring">
          <button type="button" className="btn ghost" disabled={lukket.size === 0 && medForeldre.every((n) => oppe.has(n))} onClick={() => { setLukket(new Set()); setOppe(new Set(medForeldre)); }}>Åpne alle grener</button>
          <button type="button" className="btn ghost" onClick={() => { setLukket(new Set([...alle.filter(({ p }) => p.tre).map(({ sti }) => sti), ...grenStier.filter((sti) => sti.includes("-"))])); setOppe(new Set()); }}>Lukk grenene</button>
        </div>
      </div>
      <div className="wrap vid">
        <div className="kartflate" onKeyDown={taster}>
          <div className="rulle" ref={rulle} tabIndex={0} role="region" aria-label="Slektstre. Bruk piltastene for å flytte deg, og pluss og minus for å zoome. Musehjulet zoomer." onPointerEnter={(e) => e.pointerType === "mouse" && taPiltastene()} onPointerDown={ned} onPointerMove={flytt} onPointerUp={slipp} onPointerCancel={slipp}>
            <div className="stamtre" style={{ "--n": bredde(topp, lukket), "--z": zoom } as CSSProperties}>
              <ul className="topp-ul"><Ledd p={topp} sti="0" f={f} /></ul>
            </div>
          </div>
          <div className="kartknapper">
            <button type="button" aria-label="Zoom ut" disabled={zoom <= MINST} onClick={() => zoomTil(zoom / STEG)}>−</button>
            <button type="button" aria-label={`Zoom er ${Math.round(zoom * 100)} prosent. Gå til 100 prosent`} onClick={() => zoomTil(1)}>{Math.round(zoom * 100)} %</button>
            <button type="button" aria-label="Zoom inn" disabled={zoom >= STORST} onClick={() => zoomTil(zoom * STEG)}>+</button>
            <button type="button" onClick={visHele}>Hele treet</button>
            <button type="button" onClick={midtstill}>Til midten</button>
          </div>
          {valgt && <Notat valgt={valgt} personer={personer} historie={historie} bilder={bilder} lukk={lukkNotat} />}
        </div>
      </div>
    </>
  );
}
