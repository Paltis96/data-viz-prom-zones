// Cuts the SDF icon sheet into solid silhouettes for the icon previews in the UI, which show it as
// a CSS mask: an SDF shown as a plain image has blurred edges. Run by build-icon-sprite.sh.
// Usage: node scripts/build-icon-preview.mjs <sdf.png> <out.png>
import { readFileSync, writeFileSync } from "node:fs";
import { PNG } from "pngjs";

const [src, out] = process.argv.slice(2);
if (!src || !out) throw new Error("Usage: build-icon-preview.mjs <sdf.png> <out.png>");

// MapLibre draws an SDF icon where its alpha passes (256 - 64) / 256 of full; a short ramp around
// that edge keeps the silhouette smooth when scaled.
const EDGE = 0.75 * 255;
const RAMP = 8;

const png = PNG.sync.read(readFileSync(src));
for (let i = 0; i < png.data.length; i += 4) {
  const alpha = (png.data[i + 3] - (EDGE - RAMP)) / (2 * RAMP);
  png.data[i] = png.data[i + 1] = png.data[i + 2] = 0;
  png.data[i + 3] = Math.round(Math.min(1, Math.max(0, alpha)) * 255);
}
writeFileSync(out, PNG.sync.write(png, { deflateLevel: 9 }));
