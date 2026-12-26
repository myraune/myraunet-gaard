"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent, ReactNode } from "react";

type Valgt = { nr: number; src: string; alt: string; tekst: string };

/** Lar alle <Foto> inni åpnes store, med piler mellom dem. */
export default function Bildeviser({ children }: { children: ReactNode }) {
  const rot = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [valgt, setValgt] = useState<Valgt | null>(null);

  const fotos = () => Array.from(rot.current?.querySelectorAll<HTMLButtonElement>("button.foto") ?? []);

  function vis(nr: number) {
    const alle = fotos();
    const i = (nr + alle.length) % alle.length;
    const img = alle[i].querySelector("img");
    if (!img) return;
    setValgt({ nr: i, src: img.getAttribute("src") ?? "", alt: img.alt, tekst: alle[i].dataset.tekst ?? "" });
  }

  function klikk(e: MouseEvent) {
    const knapp = (e.target as Element).closest<HTMLButtonElement>("button.foto");
    if (knapp) vis(fotos().indexOf(knapp));
  }

  const apen = valgt !== null;
  useEffect(() => {
    if (apen) dialog.current?.showModal();
  }, [apen]);

  return (
    <>
      <div ref={rot} onClick={klikk}>{children}</div>
      <dialog
        ref={dialog}
        className="viser"
        aria-label="Bilde i stor størrelse"
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onClose={() => setValgt(null)}
        onKeyDown={(e) => {
          if (!valgt) return;
          if (e.key === "ArrowRight") vis(valgt.nr + 1);
          if (e.key === "ArrowLeft") vis(valgt.nr - 1);
        }}
      >
        {valgt && (
          <>
            <img src={valgt.src} alt={valgt.alt} />
            <div className="linje">
              <button type="button" onClick={() => vis(valgt.nr - 1)}>Forrige</button>
              <p>{valgt.tekst}</p>
              <button type="button" onClick={() => vis(valgt.nr + 1)}>Neste</button>
              <button type="button" onClick={() => dialog.current?.close()}>Lukk</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
