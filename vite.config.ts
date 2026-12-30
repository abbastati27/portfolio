import { readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The only script on the finished pages: it decides whether the opening plays.
const opening = { name: "opening", transformIndexHtml: () => [{ tag: "script", children: readFileSync("src/opening.js", "utf8"), injectTo: "head" as const }] };

export default defineConfig(({ isSsrBuild }) => ({
  base: "/portfolio/",
  plugins: [react(), opening],
  build: isSsrBuild ? {} : { rollupOptions: { input: ["index.html", "ar/index.html"] } },
}));
