import type { Metadata } from "next";
import { site } from "./content";

/** Tittel, beskrivelse og delingsbilde for én side. Bildet er det folk ser når de deler lenken. */
export function meta({
  tittel,
  beskrivelse,
  sti,
  bilde,
  alt,
}: {
  tittel: string;
  beskrivelse: string;
  sti: string;
  bilde: string;
  alt: string;
}): Metadata {
  const images = [{ url: bilde, alt }];
  return {
    title: sti === "/" ? { absolute: tittel } : tittel,
    description: beskrivelse,
    alternates: { canonical: sti },
    openGraph: { type: "website", locale: "nb_NO", siteName: site.name, url: sti, title: tittel, description: beskrivelse, images },
    twitter: { card: "summary_large_image", title: tittel, description: beskrivelse, images },
  };
}
