import type { Gren, Slektning } from "@/lib/slekt";

const antall = (l: Slektning[]): number => l.reduce((n, p) => n + (p.navn && !p.d ? 1 : 0) + antall(p.barn ?? []), 0);

function Boks({ p }: { p: Slektning }) {
  if (!p.navn) return <span className="boks tom">{p.tom}</span>;
  return (
    <div className={`boks${p.d ? " borte" : ""}`}>
      {p.ansikt && <img className="ansikt" src={`/slekt/bilde/${p.ansikt}`} alt="" width={56} height={56} />}
      <div>
        {p.rel && <small>{p.rel}</small>}
        <b>{p.navn}</b>
        {p.med && <i>{p.d ? "Var gift" : "Gift"} med {p.med}</i>}
        {p.d && <i>Døde i {p.d}</i>}
        {p.usikker && <i>{p.usikker}</i>}
        {p.sist && <i><a href={p.sist.u} target="_blank" rel="noopener noreferrer">Nevnt i avisa {p.sist.t}</a></i>}
      </div>
    </div>
  );
}

function Liste({ personer }: { personer: Slektning[] }) {
  return (
    <ul>
      {personer.map((p) => (
        <li key={p.navn ?? p.tom}>
          <Boks p={p} />
          {p.barn && p.barn.length > 0 && <Liste personer={p.barn} />}
        </li>
      ))}
    </ul>
  );
}

export default function Levende({ grener }: { grener: Gren[] }) {
  const sum = grener.reduce((n, g) => n + antall(g.personer) + (g.selv ?? 0), 0);
  return (
    <section id="levende">
      <div className="wrap">
        <h2>Slekta som lever i dag</h2>
        <p className="ingress">
          {sum} etterkommere av Gunnar og Mette på Myraunet, så langt vi har funnet dem. Barna står under foreldrene. Årstallet viser når vi sist fant navnet i avisa. Vi har ikke funnet dødsfall på noen av dem, men dødslistene på nett stopper i 2017.
        </p>
        {grener.map((g) => (
          <div key={g.tittel} className="gren">
            <h3>{g.tittel}</h3>
            <p>{g.tekst}</p>
            <Liste personer={g.personer} />
          </div>
        ))}
        <p className="ingress">Mangler det noen, eller er noe feil? Si fra til Andreas.</p>
      </div>
    </section>
  );
}
