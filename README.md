# Myraunet Gård

Nettsted for Myraunet Gård på Frosta i Trøndelag: selskapslokaler, arrangement,
priser, gårdshistorie og familiebedriften bak RÅGO.

- Next.js 16 (App Router, Turbopack), React 19, TypeScript, ren CSS i `src/app/globals.css`
- Fonter: Newsreader + Instrument Sans. Logo og ikoner er SVG-symboler i `src/components/site/symbols.ts`
- Dev: `npm run dev -- --port 3024`
- Prod: myraunet.no (domenet serverer fortsatt den gamle PHP-siden, dette
  prosjektet er ikke satt på domenet ennå)

## Struktur

Designet er portet fra den statiske final-siden i `~/dev/myraunet-inspirasjon/final`.

| Rute | Innhold |
| --- | --- |
| `/` | Forside: fullskjermsbilde, hurtigskjema, anledninger, lokaler, booking, brukerrekka, galleri |
| `/lokaler` | Gildesalen, Grisehuset, Stabburet og tunet |
| `/bryllup`, `/selskap`, `/julebord`, `/bedrift` | Én side per anledning |
| `/foto-og-film` | Gården som location, eget skjema |
| `/priser` | Prisliste |
| `/historie` | Tidslinje og hele brukerrekka |
| `/familiebedriften` | Hanne og Gustav, RÅGO |
| `/galleri`, `/overnatting`, `/kontakt` | Galleri med lightbox, overnatting på Frosta, forespørsel |

Gamle adresser (`/arrangement/*`, `/lokaler/*`, `/for-gjester`) sendes videre i `next.config.ts`.

## Innhold

Kontaktinfo, menyer og lokalene ligger i `src/lib/content.ts`. Sideteksten
står i hver side under `src/app`. Skjemaene sender til `/api/foresporsel`.

Kilden til faktaopplysningene er den gamle myraunet.no (lokaler, priser per
20.04.2020, gårdshistorien og brukerrekka). Ikke legg til påstander som ikke
står der eller er bekreftet av Hanne og Gustav.

### Bilder

Bildene fra Lovable-porten var feilmerket. Fasiten er de navngitte filene på
gamle myraunet.no (`imgs/gildesalen.jpg`, `imgs/grisehuset.jpg`,
`imgs/stabbur.jpg`). Kort fortalt:

- Gildesalen: tømmersalen med mørke tømmervegger og runde stolper
- Grisehuset: salen med lys mur, én midtstolpe og filleryer på gulvet
- Stabburet: `stabbur.jpg`

## Forespørselsskjemaet

`/kontakt` poster til `/api/foresporsel`, som sender e-post via Resend når
`RESEND_API_KEY` er satt. Uten nøkkel svarer ruta 503 med `fallback: "mailto"`,
og skjemaet åpner besøkendes e-postklient med alt ferdig utfylt. Se
`.env.example`.

Skjemaet har en skjult honningkrukke (`nettside`). Poster med det feltet utfylt
får 200 uten at det sendes noe.

## Vercel

Push til `main` utløser en betalt cloud-build. Batch pushene, se `CLAUDE.md`.
