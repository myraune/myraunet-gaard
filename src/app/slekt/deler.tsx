import type { Person, Slektsbilde } from "@/lib/slekt";

/** Hva forfaren er for Andreas og søsknene. */
export function slektskap(nr: number) {
  const kvinne = nr % 2 === 1;
  const ledd = Math.floor(Math.log2(nr));
  if (ledd === 1) return kvinne ? "Mor" : "Far";
  if (ledd === 2) return ["Farfar", "Farmor", "Morfar", "Mormor"][nr - 4];
  if (ledd === 3) return kvinne ? "Oldemor" : "Oldefar";
  if (ledd === 4) return kvinne ? "Tippoldemor" : "Tippoldefar";
  return `${ledd} ledd tilbake`;
}

export function levetid(p: Person) {
  const ar = (s?: string) => s && `${/^(ca\.|etter)/.test(s) ? s.split(" ")[0] + " " : ""}${s.match(/\d{4}/)?.[0] ?? ""}`;
  const f = ar(p.f), d = ar(p.d);
  if (f && (d || p.dod)) return `${f}–${d ?? ""}`;
  return f ? `født ${f}` : d ? `død ${d}` : "";
}

export const linje = (dato?: string, sted?: string) => [dato, sted].filter(Boolean).join(", ");

export function Kilder({ kilder }: { kilder: Person["kilder"] }) {
  return kilder && (
    <span className="kilder">
      {kilder.map((k) => <a key={k.u} href={k.u} target="_blank" rel="noopener noreferrer">{k.t}</a>)}
    </span>
  );
}

export function Album({ ids, bilder }: { ids: string[]; bilder: Record<string, Slektsbilde> }) {
  return (
    <div className="slekt-album">
      {ids.map((id) => {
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
  );
}
