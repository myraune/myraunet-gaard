import "server-only";
import { createDecipheriv, createHash, createHmac, timingSafeEqual } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { cookies } from "next/headers";

// Privat slektstre. Filene i privat/slekt er kryptert, for kodelageret er offentlig. Se scripts/slekt.mjs.

export type Person = {
  id: number;
  navn: string;
  /** Forfedre: 2 er Gustav, faren er 2n og moren 2n + 1. */
  nr?: number;
  /** Andre slektninger: nummeret på forfaren de hører til, og hva de er for den personen. */
  ved?: number;
  rolle?: string;
  f?: string;
  fs?: string;
  d?: string;
  ds?: string;
  dod?: boolean;
  merk?: string;
  /** Har sin egen historie lenger ned på siden. */
  fortelling?: boolean;
  /** Kirkebøker og folketellinger der opplysningene er funnet. */
  kilder?: { t: string; u: string }[];
  ansikt?: string;
  bilder?: string[];
};
export type Slektsbilde = { navn: string; b: number; h: number; tekst: string; album: number };
export type Hendelse = { ar: number; nr: number; tekst: string; u: string | null };
/** Livet til en slektning, år for år. En hendelse uten kilde er ikke bekreftet i arkivene. */
export type Fortelling = {
  id: number;
  tittel: string;
  ingress: string;
  hendelser: { ar: string; tekst: string; kilde: { t: string; u: string } | null }[];
  mangler: string;
  bilder: string[];
};
/** En som lever i dag, eller avdøde foreldre som binder dem sammen. Bare "tom" når vi mangler navnet. */
export type Lenke = { t: string; u: string };
/** Født mellom to datoer. De er like når vi vet dagen. */
export type Fodt = { fra: string; til: string; kilde?: Lenke; trolig?: boolean };
export type Slektning = {
  navn?: string;
  tom?: string;
  /** Hvor mange vi vet om uten navn. */
  antall?: number;
  /** Hva personen er for Andreas og Magnus. */
  rel?: string;
  partner?: { navn: string; d?: string; ansikt?: string; person?: number; sosialt?: Lenke[]; fodt?: Fodt; alder?: string };
  /** Id i "personer", når vi vet mer enn det som står på kortet. */
  person?: number;
  /** Toppen av en hovedgren, som kan lukkes samlet. */
  tre?: string;
  /** Leveår for dem som er døde. */
  d?: string;
  fodt?: Fodt;
  /** Regnes ut når siden åpnes, for eksempel "24 år" eller "31–32 år". */
  alder?: string;
  /** Året og avisa der navnet sist er funnet. */
  sist?: Lenke;
  /** Profiler på sosiale medier. */
  sosialt?: Lenke[];
  /** Hvorfor koblingen ikke er sikker. */
  usikker?: string;
  ansikt?: string;
  barn?: Slektning[];
};
/** Én ting i historiebanken: en kilde, et bilde eller noe familien har tatt vare på. */
export type Arkivsak = {
  id: string | number;
  type: "avis" | "bok" | "kirkebok" | "telling" | "bilde" | "ting" | "brev";
  /** 1933, 1933-12 eller 1933-12-22. Tom når vi ikke vet. */
  dato: string;
  /** Når tidspunktet bare er omtrentlig, som "omkring 1953". */
  nar?: string;
  tittel: string;
  tekst: string;
  kilde: string;
  u: string | null;
  /** Nummeret er forfaren personen vises sammen med i treet. */
  folk: { navn: string; nr?: number }[];
  /** Id i "bilder". */
  bilde?: string | null;
};
/** Etterkommerne etter ett par. Kartet viser én familie om gangen. */
export type Familie = {
  navn: string;
  /** Paret på toppen, i nummereringen av forfedrene. Faren til n er 2n, moren 2n + 1. */
  nr: [number, number];
  topp: Slektning;
};
export type Tre = { arkiv: Arkivsak[]; levende: Familie[]; fortellinger: Fortelling[]; historie: Hendelse[]; personer: Person[]; bilder: Record<string, Slektsbilde> };

export const KAKE = "slekt";
export const VARIGHET = 60 * 60 * 24 * 180;

/** Uten begge verdiene er siden stengt. */
function hemmelig() {
  const nokkel = Buffer.from(process.env.SLEKT_NOKKEL ?? "", "base64");
  const passord = process.env.SLEKT_PASSORD ?? "";
  return nokkel.length === 32 && passord.length >= 8 ? { nokkel, passord } : null;
}

const hash = (s: string) => createHash("sha256").update(s).digest();

export function riktigPassord(forsok: string) {
  const h = hemmelig();
  return h !== null && timingSafeEqual(hash(forsok.trim().toLowerCase()), hash(h.passord));
}

/** Passordet er med i signaturen, så et nytt passord logger ut alle. */
function signer(utloper: string) {
  const h = hemmelig();
  return h && createHmac("sha256", h.nokkel).update(`okt:${utloper}:${h.passord}`).digest("base64url");
}

export function nyOkt() {
  const utloper = String(Math.floor(Date.now() / 1000) + VARIGHET);
  const signatur = signer(utloper);
  return signatur && `${utloper}.${signatur}`;
}

export async function innlogget() {
  const [utloper = "", signatur = ""] = ((await cookies()).get(KAKE)?.value ?? "").split(".");
  const fasit = signer(utloper);
  return fasit !== null && Number(utloper) > Date.now() / 1000 && timingSafeEqual(hash(signatur), hash(fasit));
}

async function lesFil(navn: string) {
  const h = hemmelig();
  if (!h) throw new Error("SLEKT_NOKKEL mangler");
  const fil = await readFile(path.join(process.cwd(), "privat", "slekt", `${navn}.bin`));
  const d = createDecipheriv("aes-256-gcm", h.nokkel, fil.subarray(0, 12), { authTagLength: 16 });
  d.setAAD(Buffer.from(navn));
  d.setAuthTag(fil.subarray(12, 28));
  return Buffer.concat([d.update(fil.subarray(28)), d.final()]);
}

const helAr = (fodt: string, idag: string) => Number(idag.slice(0, 4)) - Number(fodt.slice(0, 4)) - (idag.slice(5) < fodt.slice(5) ? 1 : 0);

function alder({ fra, til, trolig }: Fodt, idag: string) {
  const [yngst, eldst] = [helAr(til, idag), helAr(fra, idag)];
  return `${trolig ? "trolig " : ""}${yngst === eldst ? eldst : `${yngst}–${eldst}`} år`;
}

function settAlder(p: Slektning, idag: string) {
  for (const x of [p, p.partner]) if (x?.fodt) x.alder = alder(x.fodt, idag);
  p.barn?.forEach((b) => settAlder(b, idag));
}

export async function lesTre(): Promise<Tre> {
  if (!(await innlogget())) throw new Error("Ikke innlogget");
  const tre: Tre = JSON.parse((await lesFil("tre")).toString("utf8"));
  const idag = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Oslo" });
  tre.levende.forEach((f) => settAlder(f.topp, idag));
  return tre;
}

export async function lesBilde(navn: string) {
  if (!(await innlogget()) || !/^b[0-9a-f]{20}$/.test(navn)) return null;
  return lesFil(navn).catch(() => null);
}
