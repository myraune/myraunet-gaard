import Bilde, { forhold } from "./Bilde";
import Bildeviser from "./Bildeviser";

export type Item = { src: string; alt: string };

/** Rader der alle bilder er like høye og ingen er beskåret. Åpnes store i Bildeviser. */
export default function Gallery({ rader }: { rader: Item[][] }) {
  return (
    <Bildeviser>
      <div className="fotoalbum">
        {rader.map((rad) => {
          const sum = rad.reduce((s, b) => s + forhold(b.src), 0);
          return (
            <div className="foto-rad" key={rad[0].src}>
              {rad.map((b) => (
                <button key={b.src} type="button" className="foto" aria-label={`Vis stort: ${b.alt}`} style={{ flex: `${10 * forhold(b.src)} 1 0` }}>
                  <Bilde src={b.src} alt={b.alt} sizes={`(max-width:700px) 50vw, ${Math.ceil((100 * forhold(b.src)) / sum)}vw`} />
                </button>
              ))}
            </div>
          );
        })}
      </div>
    </Bildeviser>
  );
}
