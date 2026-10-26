"use client";

import { useRef, useState } from "react";

type Item = { w: string; src: string; alt: string };

export default function Gallery({ items }: { items: Item[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Item | null>(null);

  const show = (item: Item) => {
    setOpen(item);
    dialog.current?.showModal();
  };

  return (
    <>
      <div className="gal">
        {items.map((item) => (
          <button key={item.src} className={item.w} type="button" onClick={() => show(item)}>
            <img src={item.src} alt={item.alt} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} onClick={() => dialog.current?.close()} onClose={() => setOpen(null)}>
        {open && <img src={open.src} alt={open.alt} />}
      </dialog>
    </>
  );
}
