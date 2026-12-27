// Lager små WebP-utgaver av bildene i public/bilder og public/img, og en liste med mål.
// Kjør på nytt når det kommer nye bilder: node scripts/bilder.mjs
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const BREDDER = [640, 1280, 1800];
const maal = {};

for (const mappe of ["bilder", "img"]) {
  const filer = await readdir(path.join("public", mappe), { recursive: true });
  for (const fil of filer.filter((f) => f.endsWith(".jpg")).sort()) {
    const inn = path.join("public", mappe, fil);
    const { width, height } = await sharp(inn).metadata();
    const bredder = [...new Set(BREDDER.map((w) => Math.min(w, width)))];
    maal[`/${mappe}/${fil}`] = { b: width, h: height, w: bredder };
    for (const w of bredder) {
      const ut = path.join("public", "webp", mappe, fil.replace(/\.jpg$/, `-${w}.webp`));
      const [a, b] = await Promise.all([stat(inn), stat(ut).catch(() => null)]);
      if (b && b.mtimeMs > a.mtimeMs) continue;
      await mkdir(path.dirname(ut), { recursive: true });
      await sharp(inn).resize(w).webp({ quality: 78 }).toFile(ut);
    }
  }
}
await writeFile("src/lib/bilder.json", JSON.stringify(maal, null, 1) + "\n");
console.log(Object.keys(maal).length, "bilder");
