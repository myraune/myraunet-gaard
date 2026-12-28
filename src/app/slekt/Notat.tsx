import { useEffect, useRef } from "react";
import type { Fodt, Hendelse, Lenke, Person, Slektning, Slektsbilde } from "@/lib/slekt";
import { Album, Kilder, levetid, linje, slektskap } from "./deler";

/** Kortet det gjelder. Etterkommere har "slektning", forfedre har bare "person". */
export type Valgt = { nokkel: string; navn: string; rolle?: string; person?: Person; slektning?: Slektning; sosialt?: Lenke[]; fodt?: Fodt; alder?: string; ansikt?: string };

export default function Notat({ valgt, personer, historie, bilder, lukk }: { valgt: Valgt; personer: Person[]; historie: Hendelse[]; bilder: Record<string, Slektsbilde>; lukk: () => void }) {
  const boks = useRef<HTMLElement>(null);
  const { person: p, slektning: s } = valgt;
  useEffect(() => {
    boks.current?.focus({ preventScroll: true });
    boks.current?.scrollTo(0, 0);
  }, [valgt.nokkel]);

  const naere = p?.nr ? personer.filter((x) => x.ved === p.nr && x.rolle && !/^(Barn|Gift med)$/.test(x.rolle)) : [];
  const roller = [...new Set(naere.map((x) => x.rolle!))];
  const barn = (s?.barn ?? []).filter((b) => b.navn);
  const hendelser = p?.nr ? historie.filter((h) => h.nr === p.nr) : [];
  const harForfedre = p?.nr && personer.some((x) => x.nr === p.nr! * 2 || x.nr === p.nr! * 2 + 1);

  return (
    <aside ref={boks} className="notat" id="notat" role="dialog" aria-label={`Notat om ${valgt.navn}`} tabIndex={-1} onKeyDown={(e) => e.key === "Escape" && lukk()}>
      <button type="button" className="lukk" aria-label="Lukk notatet" onClick={lukk}>×</button>
      {valgt.ansikt && <img className="ansikt" src={`/slekt/bilde/${valgt.ansikt}`} alt="" width={88} height={88} />}
      {(valgt.rolle || p?.nr) && <p className="rolle">{valgt.rolle || slektskap(p!.nr!)}</p>}
      <h3>{p?.navn ?? valgt.navn}</h3>
      <dl>
        {p && (p.f || p.fs) && <><dt>Født</dt><dd>{linje(p.f, p.fs)}</dd></>}
        {p && (p.d || p.ds) && <><dt>Død</dt><dd>{linje(p.d, p.ds)}</dd></>}
        {valgt.alder && <><dt>Alder</dt><dd>{valgt.alder}{valgt.fodt?.kilde && <> <Kilder kilder={[valgt.fodt.kilde]} /></>}</dd></>}
        {!p && s?.d && <><dt>Levde</dt><dd>{s.d}</dd></>}
        {s?.partner && <><dt>Gift med</dt><dd>{s.partner.navn}{s.partner.sosialt && <> <Kilder kilder={s.partner.sosialt} /></>}</dd></>}
        {barn.length > 0 && <><dt>Barn i treet</dt><dd>{barn.map((b) => b.navn).join(", ")}</dd></>}
      </dl>
      {valgt.sosialt && <><h4>Sosiale medier</h4><Kilder kilder={valgt.sosialt} /></>}
      {p?.merk && <p>{p.merk}</p>}
      {s?.usikker && <p>{s.usikker}. Dette er ikke bekreftet.</p>}
      {hendelser.length > 0 && <><h4>År for år</h4><dl>{hendelser.map((h) => <div key={h.ar} style={{ display: "contents" }}><dt>{h.ar}</dt><dd>{h.tekst}</dd></div>)}</dl></>}
      {p?.bilder && p.bilder.length > 0 && <Album ids={p.bilder} bilder={bilder} />}
      {roller.map((r) => (
        <div key={r}>
          <h4>{r}</h4>
          <p style={{ marginTop: 0 }}>{naere.filter((x) => x.rolle === r).map((x) => x.navn + (levetid(x) ? ` (${levetid(x)})` : "")).join(", ")}</p>
        </div>
      ))}
      {p?.kilder && <><h4>Funnet i arkivene</h4><Kilder kilder={p.kilder} /></>}
      {s?.sist && <><h4>Sist funnet i avisa</h4><Kilder kilder={[s.sist]} /></>}
      {p?.dod && !p.kilder && <p className="svak">Opplysningene er fra MyHeritage og ikke sjekket mot kirkebøkene.</p>}
      {(p?.fortelling || harForfedre) && (
        <div className="lenker">
          {p?.fortelling && <a href={`#historie-${p.id}`}>Les historien</a>}
          {harForfedre && <a href={`#p${p!.nr}`}>Se alle forfedrene</a>}
        </div>
      )}
    </aside>
  );
}
