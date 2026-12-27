"use client";

import { useState, useSyncExternalStore } from "react";
import type { Person, Slektsbilde } from "@/lib/slekt";

const LEDD = ["", "foreldre", "besteforeldre", "oldeforeldre", "tippoldeforeldre"];

const lytt = (f: () => void) => {
  window.addEventListener("hashchange", f);
  return () => window.removeEventListener("hashchange", f);
};

/** Hva forfaren er for Andreas og søsknene. */
function slektskap(nr: number) {
  if (nr === 1) return "";
  const kvinne = nr % 2 === 1;
  const ledd = Math.floor(Math.log2(nr));
  if (ledd === 1) return kvinne ? "Mor" : "Far";
  if (ledd === 2) return ["Farfar", "Farmor", "Morfar", "Mormor"][nr - 4];
  if (ledd === 3) return kvinne ? "Oldemor" : "Oldefar";
  if (ledd === 4) return kvinne ? "Tippoldemor" : "Tippoldefar";
  return `${ledd} ledd tilbake`;
}

function levetid(p: Person) {
  const ar = (s?: string) => s && `${/^(ca\.|etter)/.test(s) ? s.split(" ")[0] + " " : ""}${s.match(/\d{4}/)?.[0] ?? ""}`;
  const f = ar(p.f), d = ar(p.d);
  if (f && (d || p.dod)) return `${f}–${d ?? ""}`;
  return f ? `født ${f}` : d ? `død ${d}` : "";
}

const linje = (dato?: string, sted?: string) => [dato, sted].filter(Boolean).join(", ");

function Ansikt({ p }: { p: Person }) {
  return p.ansikt
    ? <img className="ansikt" src={`/slekt/bilde/${p.ansikt}`} alt="" width={56} height={56} />
    : <span className="ansikt" aria-hidden="true">{p.navn[0]}</span>;
}

export default function Slektstre({ personer, bilder }: { personer: Person[]; bilder: Record<string, Slektsbilde> }) {
  const [sok, setSok] = useState("");
  const hash = useSyncExternalStore(lytt, () => location.hash, () => "");

  const aner = new Map(personer.filter((p) => p.nr).map((p) => [p.nr!, p]));
  const onsket = Number(hash.slice(2));
  const valgt = aner.has(onsket) ? onsket : 1;
  const person = aner.get(valgt)!;

  const vei: Person[] = [];
  for (let n = valgt; n >= 1; n = Math.floor(n / 2)) vei.unshift(aner.get(n)!);

  const kolonner = [0, 1, 2, 3].map((k) => Array.from({ length: 2 ** k }, (_, i) => valgt * 2 ** k + i));
  const slektninger = personer.filter((p) => p.ved === valgt);
  const roller = [...new Set(slektninger.map((p) => p.rolle!))];

  const ord = sok.trim().toLowerCase();
  const treff = personer
    .filter((p) => [p.navn, p.f, p.fs, p.d, p.ds].some((v) => v?.toLowerCase().includes(ord)))
    .sort((a, b) => a.navn.localeCompare(b.navn, "nb"));

  return (
    <>
      <section className="tre" id="tre">
        <div className="wrap">
          <h1>Slektstreet vårt</h1>
          <p className="ingress">Trykk på en person for å følge den grenen bakover.</p>
          <nav className="vei" aria-label="Veien tilbake til Andreas">
            {vei.map((p) => p.nr === valgt
              ? <b key={p.id} aria-current="true">{p.navn}</b>
              : <a key={p.id} href={`#p${p.nr}`}>{p.navn}</a>)}
          </nav>
          <div className="kart">
            {kolonner.map((kol, k) => (
              <ol key={k} className={`k${k}`} aria-label={k === 0 ? "Valgt person" : `${LEDD[k]} til ${person.navn}`}>
                {kol.map((n) => {
                  const p = aner.get(n);
                  return (
                    <li key={n}>
                      {p ? (
                        <a href={`#p${n}`} className="boks" aria-current={n === valgt || undefined}>
                          <Ansikt p={p} />
                          <span>
                            <small>{slektskap(n)}</small>
                            <b>{p.navn}</b>
                            <i>{levetid(p)}</i>
                          </span>
                        </a>
                      ) : <span className="boks tom">Ikke registrert</span>}
                    </li>
                  );
                })}
              </ol>
            ))}
          </div>
        </div>
      </section>

      <section className="paper">
        <div className="wrap kort" key={valgt}>
          <div>
            <h2>{person.navn}</h2>
            <dl>
              {(person.f || person.fs) && <><dt>Født</dt><dd>{linje(person.f, person.fs)}</dd></>}
              {(person.d || person.ds) && <><dt>Død</dt><dd>{linje(person.d, person.ds)}</dd></>}
              {valgt > 1 && <><dt>Barn i treet</dt><dd><a href={`#p${Math.floor(valgt / 2)}`}>{aner.get(Math.floor(valgt / 2))!.navn}</a></dd></>}
            </dl>
            {person.merk && <p>{person.merk}</p>}
            {roller.map((r) => (
              <div key={r} className="gruppe">
                <h3>{r}</h3>
                <ul>
                  {slektninger.filter((p) => p.rolle === r).map((p) => (
                    <li key={p.id}><b>{p.navn}</b> <span>{levetid(p)}</span>{p.merk && <p>{p.merk}</p>}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {person.bilder && (
            <div className="slekt-album">
              {person.bilder.map((id) => {
                const b = bilder[id];
                return (
                  <figure key={id} style={{ flex: `${(10 * b.b) / b.h} 1 ${(240 * b.b) / b.h}px`, maxWidth: Math.min(b.b * 1.4, (560 * b.b) / b.h) }}>
                    <button type="button" className="foto" data-tekst={b.tekst}>
                      <img src={`/slekt/bilde/${b.navn}`} alt={b.tekst} width={b.b} height={b.h} />
                    </button>
                    <figcaption>{b.tekst}</figcaption>
                  </figure>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="alle-topp">
            <h2>Alle i treet</h2>
            <label>
              Søk etter navn, sted eller år
              <input type="search" value={sok} onChange={(e) => setSok(e.target.value)} />
            </label>
          </div>
          <p className="ingress" aria-live="polite">{ord ? `${treff.length} av ${personer.length} personer` : `${personer.length} personer`}</p>
          <ul className="alle" tabIndex={0} aria-label="Alle i treet">
            {treff.map((p) => (
              <li key={p.id}>
                <a href={`#p${p.nr ?? p.ved}`} onClick={() => document.getElementById("tre")?.scrollIntoView()}>
                  <b>{p.navn}</b>
                  <span>{[levetid(p), p.fs].filter(Boolean).join(", ")}</span>
                  <small>{p.nr ? slektskap(p.nr) : `${p.rolle}${p.rolle!.startsWith("Barn av") ? "" : ` til ${aner.get(p.ved!)!.navn}`}`}</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
