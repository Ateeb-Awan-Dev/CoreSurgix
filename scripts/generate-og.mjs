/**
 * Rasterizes public/og-image.svg → public/og-image.png (1200×630) for social previews.
 * Run: npm run generate:og  (requires devDependency `sharp`)
 */
import sharp from "sharp";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const svgPath = join(__dirname, "../public/og-image.svg");
const outPath = join(__dirname, "../public/og-image.png");

const svg = readFileSync(svgPath);

await sharp(svg, { density: 144 })
  .resize(1200, 630, { fit: "fill" })
  .png({ compressionLevel: 9 })
  .toFile(outPath);

console.log("OG image written:", outPath);
