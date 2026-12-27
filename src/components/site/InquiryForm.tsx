"use client";

import { useState } from "react";
import { site } from "@/lib/content";

type Kind = "selskap" | "foto";
type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const TYPES: Record<Kind, string[]> = {
  selskap: ["Bryllup", "Konfirmasjon eller selskap", "Julebord", "Kurs eller konferanse", "Foto eller film", "Annet"],
  foto: ["Reklamefilm", "Produktbilder", "Photoshoot", "Musikkvideo", "Annet"],
};

const DONE: Record<Kind, string> = {
  selskap: "Takk. Vi tar kontakt så snart vi har sjekket kalenderen.",
  foto: "Takk. Vi svarer med pris og ledige dager.",
};

// Gjør skjemafeltene om til det /api/foresporsel forventer.
function payload(kind: Kind, f: FormData) {
  const v = (k: string) => String(f.get(k) ?? "").trim();
  if (kind === "foto") {
    const lines = [`Varighet: ${v("varighet")}`];
    if (v("crew")) lines.push(`Antall i crew: ${v("crew")}`);
    if (v("om")) lines.push("", v("om"));
    const melding = lines.join("\n");
    return { anledning: `Foto og film: ${v("type")}`, dato: v("dato"), navn: v("navn"), epost: v("epost"), melding, nettside: v("nettside") };
  }
  return {
    anledning: v("type"),
    dato: v("dato"),
    gjester: v("gjester"),
    navn: v("navn"),
    epost: v("epost"),
    melding: f.get("visning") ? "Vi vil gjerne komme og se gården." : "",
    nettside: v("nettside"),
  };
}

function mailto(data: ReturnType<typeof payload>) {
  const subject = `Forespørsel: ${data.anledning}${data.dato ? ` ${data.dato}` : ""}`;
  const body = Object.entries(data)
    .filter(([k, val]) => val && k !== "nettside")
    .map(([k, val]) => `${k}: ${val}`)
    .join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function InquiryForm({
  kind,
  initialType,
  initialDato,
}: {
  kind: Kind;
  initialType?: string;
  initialDato?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const types = TYPES[kind];
  const type = initialType && types.includes(initialType) ? initialType : types[0];

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = payload(kind, new FormData(event.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch("/api/foresporsel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; fallback?: string };
      if (json.ok) return setStatus("sent");
      if (json.fallback === "mailto") {
        // Ingen e-posttjeneste satt opp ennå: åpne e-postklienten med alt ferdig utfylt.
        window.location.href = mailto(data);
        return setStatus("mailto");
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={submit}>
      <label>
        {kind === "foto" ? "Type produksjon" : "Anledning"}
        <select name="type" defaultValue={type}>
          {types.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label>{kind === "foto" ? "Ønsket dato" : "Dato"}<input type="date" name="dato" defaultValue={initialDato} required /></label>
      {kind === "foto" ? (
        <>
          <label>
            Varighet
            <select name="varighet"><option>Halv dag</option><option>Hel dag</option><option>Flere dager</option></select>
          </label>
          <label>Navn og firma<input type="text" name="navn" autoComplete="organization" required /></label>
          <label>E-post<input type="email" name="epost" autoComplete="email" required /></label>
          <label>Antall i crew<input type="number" name="crew" min="1" inputMode="numeric" /></label>
          <label>Om produksjonen<textarea name="om" placeholder="Antall i crew, hvilke rom, ute eller inne" /></label>
        </>
      ) : (
        <>
          <label>Antall gjester<input type="number" name="gjester" min="1" inputMode="numeric" /></label>
          <label>Navn<input type="text" name="navn" autoComplete="name" required /></label>
          <label>E-post<input type="email" name="epost" autoComplete="email" required /></label>
          <label>
            <span>
              <input type="checkbox" name="visning" style={{ height: "auto", width: "auto", marginRight: "8px" }} />
              Vi vil gjerne komme og se gården
            </span>
          </label>
        </>
      )}
      {/* Honningkrukke for boter, skjult for folk. */}
      <input type="text" name="nettside" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sender..." : kind === "foto" ? "Send forespørsel" : "Sjekk om datoen er ledig"}
      </button>
      <p className="ok" role="status" style={{ display: status !== "idle" && status !== "sending" ? "block" : undefined }}>
        {status === "error"
          ? `Noe gikk galt. Ring ${site.phone} eller send e-post til ${site.email}.`
          : status === "mailto"
            ? `Forespørselen ligger klar i e-postprogrammet ditt. Trykk send der. Åpnet det seg ikke? Ring ${site.phone} eller skriv til ${site.email}.`
            : status === "sent" && DONE[kind]}
      </p>
    </form>
  );
}
