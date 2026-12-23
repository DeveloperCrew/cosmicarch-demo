// Run from your project root (the folder containing package.json):
//   npm i -D sharp
//   node fix-images.mjs
// Converts fake ".jpg" PNGs into real, resized JPEGs (same file names, so no code changes).
// Originals are backed up to public/images-backup/.

import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(process.cwd(), "public", "images");
const BACKUP = path.join(process.cwd(), "public", "images-backup");
const MAX_WIDTH = 2000;
const QUALITY = 80;
const SKIP_UNDER_KB = 400; // leave small, already-real JPEGs alone

if (!fs.existsSync(DIR)) {
  console.error("Cannot find public/images. Run this from the project root.");
  process.exit(1);
}
fs.mkdirSync(BACKUP, { recursive: true });

const kb = (n) => (n / 1024).toFixed(0) + " KB";

for (const name of fs.readdirSync(DIR)) {
  if (!/\.(jpe?g|png)$/i.test(name)) continue;
  const file = path.join(DIR, name);
  const size = fs.statSync(file).size;
  const meta = await sharp(file).metadata();
  const fake = meta.format !== "jpeg";

  if (!fake && size < SKIP_UNDER_KB * 1024) {
    console.log(`skip   ${name} (${kb(size)})`);
    continue;
  }

  fs.copyFileSync(file, path.join(BACKUP, name));
  const buf = await sharp(file)
    .rotate()
    .flatten({ background: "#ffffff" }) // PNG transparency -> white
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .jpeg({ quality: QUALITY, mozjpeg: true })
    .toBuffer();
  fs.writeFileSync(file, buf);
  console.log(`fixed  ${name}: ${meta.format} ${kb(size)} -> jpeg ${kb(buf.length)}`);
}

console.log("\nDone. Now delete the .next folder and restart: npm run dev");
