import sharp from "sharp";
import { copyFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");
const input = join(publicDir, "logo-original.png");
const backup = join(publicDir, "logo-original.png");
const output = join(publicDir, "logo.png");

/** Near-white matte from source asset → transparent */
const WHITE_MIN = 235;

if (!existsSync(backup)) {
  copyFileSync(join(publicDir, "logo.png"), backup);
}

const source = existsSync(backup) ? backup : join(publicDir, "logo.png");

const { data, info } = await sharp(source)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  if (r >= WHITE_MIN && g >= WHITE_MIN && b >= WHITE_MIN) {
    data[i + 3] = 0;
  }
}

await sharp(data, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png()
  .toFile(output);

console.log(`Wrote transparent logo (${info.width}x${info.height})`);
