import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { portfolioBuild } from "./scripts/portfolio-build.mjs";
import { normalizeSiteUrl } from "./src/data/siteMetadata.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, __dirname, "");
  const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL || process.env.URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ""));
  return {
    publicDir: command === "build" ? false : "public",
    plugins: [react(), tailwindcss(), portfolioBuild(siteUrl)],
    define: { "import.meta.env.VITE_SITE_URL": JSON.stringify(siteUrl) },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
        "@media-manifest": path.resolve(__dirname, ".cache/portfolio-media/manifest.json"),
      },
    },
  };
});
