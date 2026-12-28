// Krypterer slektstreet og familiebildene til privat/slekt. Kodelageret er offentlig, så ingenting legges der i klartekst.
// Kjør: node --env-file=.env.local scripts/slekt.mjs "<mappa med slektsside.json>"
import { createCipheriv, createHmac, randomBytes } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const kilde = process.argv[2];
const nokkel = Buffer.from(process.env.SLEKT_NOKKEL ?? "", "base64");
if (!kilde || nokkel.length !== 32) throw new Error("Mangler kildemappe eller gyldig SLEKT_NOKKEL");

const ut = path.join("privat", "slekt");
const krypter = async (navn, data) => {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", nokkel, iv);
  c.setAAD(Buffer.from(navn));
  const innhold = Buffer.concat([c.update(data), c.final()]);
  await writeFile(path.join(ut, `${navn}.bin`), Buffer.concat([iv, c.getAuthTag(), innhold]));
};

const { arkiv, levende, fortellinger, historie, personer, bilder, ansikter } = JSON.parse(await readFile(path.join(kilde, "slektsside.json"), "utf8"));
await rm(ut, { recursive: true, force: true });
await mkdir(ut, { recursive: true });

// Navnet følger innholdet, så en adresse aldri kan få et annet bilde. Nettlesere husker bildene.
// Nøkkelen er med, så filnavnene i kodelageret ikke røper hvilke bilder det er.
let nr = 0;
const lagre = async ({ fil, utsnitt }, bredde) => {
  nr++;
  let bilde = sharp(path.resolve(kilde, fil)).rotate();
  if (utsnitt) bilde = bilde.extract({ left: utsnitt[0], top: utsnitt[1], width: utsnitt[2], height: utsnitt[3] });
  const { data, info } = await bilde.resize(bredde, null, { withoutEnlargement: bredde > 300 }).webp({ quality: 80 }).toBuffer({ resolveWithObject: true });
  const navn = `b${createHmac("sha256", nokkel).update(data).digest("hex").slice(0, 20)}`;
  await krypter(navn, data);
  return { navn, b: info.width, h: info.height };
};

const bildeliste = {};
for (const b of bilder) bildeliste[b.id] = { ...(await lagre(b, 1400)), tekst: b.tekst, album: b.album };
const ansikt = {};
for (const a of ansikter) ansikt[a.id] = (await lagre(a, 200)).navn;

const medAnsikt = (l) => l.map((p) => ({ ...p, ansikt: ansikt[p.ansikt], partner: p.partner && { ...p.partner, ansikt: ansikt[p.partner.ansikt] }, barn: p.barn && medAnsikt(p.barn) }));

await krypter("tre", Buffer.from(JSON.stringify({
  arkiv,
  levende: levende.map((f) => ({ ...f, topp: medAnsikt([f.topp])[0] })),
  fortellinger,
  historie,
  personer: personer.map((p) => ({ ...p, ansikt: ansikt[p.ansikt] })),
  bilder: bildeliste,
})));
console.log(personer.length, "personer,", nr, "bilder kryptert");
