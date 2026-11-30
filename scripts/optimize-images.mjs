import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const output = path.join(root, ".cache/portfolio-media");
await mkdir(output, { recursive: true });

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => entry.isDirectory()
    ? walk(path.join(directory, entry.name))
    : path.join(directory, entry.name)))).flat();
}

const files = (await walk(path.join(root, "src"))).filter((file) => /\.[jt]sx?$/.test(file));
const references = new Set();
for (const file of files) {
  const source = await readFile(file, "utf8");
  for (const match of source.matchAll(/["'](\/?[\w./-]+\.(?:png|jpe?g|webp))["']/gi)) {
    references.add(`/${match[1].replace(/^\//, "")}`);
  }
}

const manifest = {};
let originalBytes = 0;
let optimizedBytes = 0;
for (const source of [...references].sort()) {
  const input = path.join(root, "public", source.slice(1));
  let bytes;
  try { bytes = await readFile(input); }
  catch (error) {
    if (error.code !== "ENOENT") throw error;
    console.warn(`Image source missing (content review pending): ${source}`);
    continue;
  }
  const metadata = await sharp(bytes).metadata();
  const inputWidth = metadata.autoOrient?.width || metadata.width;
  const digest = createHash("sha256").update(bytes).update("webp-v1-q85-h1600").digest("hex").slice(0, 12);
  const basename = path.basename(source, path.extname(source)).toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const variants = [];
  for (const width of [...new Set([480, 960, 1600].map((size) => Math.min(size, inputWidth)))]) {
    const filename = `${basename}-${digest}-${width}.webp`;
    const destination = path.join(output, filename);
    try { await stat(destination); }
    catch {
      await sharp(bytes).rotate().resize({ width, height: 1600, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 85, effort: 6 }).toFile(destination);
    }
    const info = await sharp(destination).metadata();
    variants.push({ src: `/media/${filename}`, width: info.width, height: info.height });
  }
  const uniqueVariants = variants.filter((variant, index) => variants.findIndex((item) => item.width === variant.width) === index);
  const largest = uniqueVariants.at(-1);
  manifest[source] = { ...largest, variants: uniqueVariants };
  originalBytes += bytes.length;
  optimizedBytes += (await stat(path.join(output, path.basename(largest.src)))).size;
}

await writeFile(path.join(output, "manifest.json"), JSON.stringify(manifest, null, 2));
await sharp(path.join(root, "public/Speaker.jpeg")).rotate()
  .resize(1200, 630, { fit: "cover", position: "attention" }).jpeg({ quality: 85 })
  .toFile(path.join(output, "social-preview.jpg"));
console.log(`Prepared ${Object.keys(manifest).length} responsive images: ${(originalBytes / 1024).toFixed(0)}KB → ${(optimizedBytes / 1024).toFixed(0)}KB for largest variants.`);
