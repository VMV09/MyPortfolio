import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { publishedPaths } from "../src/data/siteMetadata.js";
import { renderPageHtml, renderSitemap } from "./site-html.mjs";

export function portfolioBuild(origin) {
  const cache = path.resolve(".cache/portfolio-media");
  return {
    name: "portfolio-build",
    enforce: "post",
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        const pathname = new URL(request.url, "http://localhost").pathname;
        const filename = pathname.startsWith("/media/") ? pathname.slice(7) :
          pathname === "/social-preview.jpg" ? "social-preview.jpg" : null;
        if (!filename || filename.includes("/") || !readdirSync(cache).includes(filename)) return next();
        response.setHeader("Content-Type", filename.endsWith(".webp") ? "image/webp" : "image/jpeg");
        response.end(readFileSync(path.join(cache, filename)));
      });
    },
    transformIndexHtml(html) {
      return renderPageHtml(html, "/", origin);
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const manifest = JSON.parse(readFileSync(path.join(cache, "manifest.json"), "utf8"));
        const images = new Set(Object.values(manifest).flatMap((image) => image.variants.map((variant) => path.basename(variant.src))));
        for (const filename of images) {
          this.emitFile({ type: "asset", fileName: `media/${filename}`, source: readFileSync(path.join(cache, filename)) });
        }
        for (const filename of ["favicon.svg", "cv.pdf"]) {
          this.emitFile({ type: "asset", fileName: filename, source: readFileSync(path.resolve("public", filename)) });
        }
        this.emitFile({ type: "asset", fileName: "social-preview.jpg", source: readFileSync(path.join(cache, "social-preview.jpg")) });
        const index = bundle["index.html"];
        for (const pathname of publishedPaths.filter((item) => item !== "/")) {
          this.emitFile({ type: "asset", fileName: `${pathname.slice(1)}/index.html`, source: renderPageHtml(String(index.source), pathname, origin) });
        }
        this.emitFile({ type: "asset", fileName: "404.html", source: renderPageHtml(String(index.source), "/404", origin) });
        this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ""}` });
        if (origin) this.emitFile({ type: "asset", fileName: "sitemap.xml", source: renderSitemap(origin) });
        else this.warn("No production origin configured. Set VITE_SITE_URL before release to generate canonical URLs and sitemap.xml.");
      },
    },
  };
}
