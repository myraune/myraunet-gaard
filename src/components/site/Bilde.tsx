import type { CSSProperties } from "react";
import maal from "@/lib/bilder.json";

type Maal = Record<string, { b: number; h: number; w: number[] }>;

export const forhold = (src: string) => {
  const m = (maal as Maal)[src];
  return m.b / m.h;
};

/** Bilde fra /bilder eller /img. Nettleseren henter den minste WebP-utgaven som holder (scripts/bilder.mjs lager dem). */
export default function Bilde({
  src,
  alt,
  sizes = "(max-width:900px) 100vw, 50vw",
  forst = false,
  style,
}: {
  src: string;
  alt: string;
  sizes?: string;
  /** Det første bildet på siden lastes med en gang. */
  forst?: boolean;
  style?: CSSProperties;
}) {
  const m = (maal as Maal)[src];
  const srcSet = m.w.map((w) => `/webp${src.replace(/\.jpg$/, `-${w}.webp`)} ${w}w`).join(", ");
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={m.b}
      height={m.h}
      alt={alt}
      loading={forst ? "eager" : "lazy"}
      fetchPriority={forst ? "high" : undefined}
      style={style}
    />
  );
}
