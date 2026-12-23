import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const logoPath = path.join(root, "Hargeisa HR Solution Logo.png");
const ceoPath = path.join(root, "CEO - Salma Mohamed Aidid2.png");

await mkdir(path.join(root, "public/brand"), { recursive: true });
await mkdir(path.join(root, "public/icons"), { recursive: true });
await mkdir(path.join(root, "public/images"), { recursive: true });

// ---------- 1. Brand logo ----------
// Original 2172x724 transparent PNG -> width 1200, keep PNG + alpha.
const logoOut = path.join(root, "public/brand/logo.png");
await sharp(logoPath)
  .resize({ width: 1200, withoutEnlargement: true })
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(logoOut);
console.log("logo.png:", (await sharp(logoOut).metadata()).width, "x", (await sharp(logoOut).metadata()).height);

// ---------- 2. CEO portrait ----------
const ceoMeta = await sharp(ceoPath).metadata();
console.log("ceo source:", ceoMeta.width, "x", ceoMeta.height, ceoMeta.format);
const ceoOut = path.join(root, "public/brand/ceo.png");
// Try high-quality PNG first; if too big, retry palette PNG.
async function writeCeo(pngOpts, label) {
  await sharp(ceoPath)
    .resize({ width: 1000, withoutEnlargement: true })
    .png(pngOpts)
    .toFile(ceoOut);
  const s = (await import("node:fs/promises")).stat;
  const { size } = await s(ceoOut);
  console.log(`ceo.png (${label}):`, size, "bytes");
  return size;
}
let ceoSize = await writeCeo({ compressionLevel: 9 }, "truecolor");
if (ceoSize > 400 * 1024) {
  ceoSize = await writeCeo({ compressionLevel: 9, palette: true, colors: 256, dither: 1 }, "palette256");
}
if (ceoSize > 400 * 1024) {
  await sharp(ceoPath)
    .resize({ width: 800, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(ceoOut);
  const { size } = await (await import("node:fs/promises")).stat(ceoOut);
  console.log("ceo.png (800w truecolor):", size, "bytes");
}

// ---------- 3. Emblem crop (person+gear mark) ----------
// Analysis showed the logo = navy emblem (x63-983, y69-631) + wordmark text (x795+, y263-449)
// + tagline (y480-571). Emblem bbox with ~3% padding:
const EMBLEM = { left: 35, top: 50, width: 986, height: 600 }; // x35-1021, y50-650
const emblemBuf = await sharp(logoPath)
  .extract(EMBLEM)
  .png()
  .toBuffer();
const emblemMeta = await sharp(emblemBuf).metadata();
console.log("emblem crop:", emblemMeta.width, "x", emblemMeta.height);

// Helper: build a square icon. opts: size, tileColor|null (null = transparent),
// emblemScale (fraction of canvas width the emblem occupies), radius.
async function makeIcon({ size, tile, emblemFrac, out, radius = 0.22 }) {
  const canvas = sharp({
    create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  });
  const layers = [];
  if (tile) {
    const t = Math.round(size * 0.88);
    const r = Math.round(t * radius);
    const tileSvg = Buffer.from(
      `<svg width="${t}" height="${t}" xmlns="http://www.w3.org/2000/svg"><rect width="${t}" height="${t}" rx="${r}" fill="${tile}"/></svg>`
    );
    layers.push({ input: tileSvg, left: Math.round((size - t) / 2), top: Math.round((size - t) / 2) });
  }
  const eW = Math.round(size * emblemFrac);
  const eH = Math.round(eW * (emblemMeta.height / emblemMeta.width));
  const emblem = await sharp(emblemBuf).resize(eW, eH, { fit: "fill" }).png().toBuffer();
  layers.push({
    input: emblem,
    left: Math.round((size - eW) / 2),
    top: Math.round((size - eH) / 2),
  });
  await canvas.composite(layers).png({ compressionLevel: 9 }).toFile(out);
  const st = await (await import("node:fs/promises")).stat(out);
  console.log(out.replace(root + "\\", "").replace(root + "/", ""), st.size, "bytes");
}

const WHITE = "#FFFFFF";
const BRAND_BLUE = "#005BD8";

// Regular icons: white rounded tile, emblem at ~78% of tile width.
// tile = 88% canvas -> emblem width = 0.78*0.88*S ≈ 0.69*S
await makeIcon({ size: 64, tile: WHITE, emblemFrac: 0.62, out: path.join(root, "app/icon.png") });
await makeIcon({ size: 180, tile: WHITE, emblemFrac: 0.62, out: path.join(root, "app/apple-icon.png") });
await makeIcon({ size: 192, tile: WHITE, emblemFrac: 0.62, out: path.join(root, "public/icons/icon-192.png") });
await makeIcon({ size: 512, tile: WHITE, emblemFrac: 0.62, out: path.join(root, "public/icons/icon-512.png") });

// Maskable: #005BD8 rounded-square tile at 80% (safe zone), emblem fitted inside ~72% of tile.
await makeIcon({ size: 512, tile: BRAND_BLUE, emblemFrac: 0.55, out: path.join(root, "public/icons/icon-maskable-512.png"), radius: 0.18 });

console.log("done");
