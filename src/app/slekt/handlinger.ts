"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { KAKE, VARIGHET, nyOkt, riktigPassord } from "@/lib/slekt";

export async function loggInn(_: string, skjema: FormData) {
  const okt = riktigPassord(String(skjema.get("passord") ?? "")) && nyOkt();
  if (!okt) {
    // Gjør det tregt å prøve mange passord.
    await new Promise((r) => setTimeout(r, 1000));
    return "Passordet stemmer ikke. Prøv igjen.";
  }
  (await cookies()).set(KAKE, okt, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/slekt",
    maxAge: VARIGHET,
  });
  redirect("/slekt");
}

export async function loggUt() {
  (await cookies()).delete({ name: KAKE, path: "/slekt" });
  redirect("/slekt");
}
