import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { publishedPaths } from "../src/data/siteMetadata.js";

const directoryFlag = process.argv.indexOf("--dir");
if (directoryFlag !== -1) assert.ok(process.argv[directoryFlag + 1], "Provide a build directory after --dir.");
const directory = path.resolve(directoryFlag === -1 ? "dist" : process.argv[directoryFlag + 1]);
const read = (file) => readFile(path.join(directory, file), "utf8");
async function walk(folder) {
  const entries = await readdir(folder, { withFileTypes: true });
  return (await Promise.all(entries.map((entry) => entry.isDirectory()
    ? walk(path.join(folder, entry.name)) : path.join(folder, entry.name)))).flat();
}
const files = await walk(directory);
assert.ok(!files.some((file) => /(?:^|\/)(?:\.DS_Store|desktop\.ini|Thumbs\.db|vite\.svg|react\.svg)$/.test(file)), "Incidental files must not be deployed.");
assert.deepEqual(files.filter((file) => file.endsWith(".pdf")).map((file) => path.relative(directory, file)).sort(), ["cv.pdf"], "Only the approved academic CV may be deployed as a PDF.");
for (const pathname of publishedPaths) {
  const html = await read(pathname === "/" ? "index.html" : `${pathname.slice(1)}/index.html`);
  assert.ok(html.includes('property="og:title"'), `Missing share metadata: ${pathname}`);
  assert.ok(html.includes('name="twitter:card"'), `Missing social card: ${pathname}`);
  const scripts = [...html.matchAll(/(?:src|href)="(\/assets\/[^"?]+)"/g)].map((match) => match[1]);
  assert.ok(scripts.length > 0, `Missing entry assets: ${pathname}`);
  for (const script of scripts) await stat(path.join(directory, script.slice(1)));
}
assert.ok((await read("404.html")).includes("noindex,follow"), "Missing page must not be indexed.");
for (const filename of ["favicon.svg", "cv.pdf", "social-preview.jpg", "robots.txt"]) await stat(path.join(directory, filename));
const manifest = JSON.parse(await readFile(".cache/portfolio-media/manifest.json", "utf8"));
for (const image of Object.values(manifest)) {
  for (const variant of image.variants) await stat(path.join(directory, variant.src.slice(1)));
}
assert.ok(files.some((file) => /EventDetails-[\w-]+\.js$/.test(file)), "Event page must load separately.");
assert.ok(files.some((file) => /ProjectDetails-[\w-]+\.js$/.test(file)), "Project page must load separately.");

if (process.argv.includes("--release")) {
  const html = await read("index.html");
  assert.ok(/rel="canonical" href="https:\/\//.test(html), "Set VITE_SITE_URL to your final HTTPS origin before release.");
  const sitemap = await read("sitemap.xml");
  assert.equal((sitemap.match(/<loc>/g) || []).length, publishedPaths.length);
  assert.ok((await read("robots.txt")).includes("Sitemap: https://"));
}
console.log(`Build checks passed: ${publishedPaths.length} public routes, metadata, route bundles, media, and missing-page output.${process.argv.includes("--release") ? " Release origin and sitemap verified." : ""}`);
