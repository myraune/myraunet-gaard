"use client";

import { useActionState } from "react";
import { loggInn } from "./handlinger";

export default function Innlogging() {
  const [feil, send, venter] = useActionState(loggInn, "");
  return (
    <form action={send}>
      <label>
        Passord
        <input name="passord" type="password" autoComplete="current-password" autoCapitalize="none" required aria-invalid={feil !== ""} aria-describedby="feil" />
      </label>
      <p id="feil" role="alert">{feil}</p>
      <button className="btn" disabled={venter}>{venter ? "Sjekker …" : "Åpne slektstreet"}</button>
    </form>
  );
}
