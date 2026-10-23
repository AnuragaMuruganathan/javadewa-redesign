// Shrink public/images in place so the deploy stays small. next/image still serves AVIF/WebP on top.
// Usage: node scripts/optimize-images.mjs   (safe to re-run; a file is only replaced when it shrinks by 10%+)
// Originals are kept in the git-ignored .assets-raw/originals/ before anything is overwritten.
import { copyFile, mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const DIR = path.resolve("public/images");
const KEEP = path.resolve(".assets-raw/originals");
await mkdir(KEEP, { recursive: true });

// Longest edge in px, sized to the largest on-screen box at 2-4x density
const maxEdge = (name) => {
  if (name.startsWith("t-")) return 240; // 56px avatars
  if (["margo-tree", "leigh", "margo-2"].some((n) => name.startsWith(n))) return 480; // arch portraits
  if (name.startsWith("gallery-")) return 900;
  if (name === "logo.png") return 360;
  if (name === "logo-mark.png") return 240;
  if (name === "icon.png") return 512;
  return 1600;
};

let before = 0;
let after = 0;
for (const name of (await readdir(DIR)).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const file = path.join(DIR, name);
  const input = await readFile(file);
  const edge = maxEdge(name);
  const img = sharp(input).rotate().resize(edge, edge, { fit: "inside", withoutEnlargement: true });
  const output = name.endsWith(".png")
    ? await img.png({ palette: true, quality: 90, compressionLevel: 9, effort: 10 }).toBuffer()
    : await img.jpeg({ mozjpeg: true, quality: 74, progressive: true }).toBuffer();

  before += input.length;
  // Skip files already optimized: re-encoding them only adds generation loss
  if (output.length < input.length * 0.9) {
    if (!existsSync(path.join(KEEP, name))) await copyFile(file, path.join(KEEP, name));
    await writeFile(file, output);
    after += output.length;
    console.log(`${name.padEnd(20)} ${(input.length / 1024) | 0}KB -> ${(output.length / 1024) | 0}KB`);
  } else {
    after += (await stat(file)).size;
  }
}
console.log(`total ${(before / 1048576).toFixed(1)}MB -> ${(after / 1048576).toFixed(1)}MB`);
