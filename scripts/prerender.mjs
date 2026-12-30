// Runs after the build: writes the finished English and Arabic pages into the HTML files.
import fs from "node:fs";
import { render } from "../.ssr/entry-server.js";

const site = "https://abbastati27.github.io/portfolio/";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// The headline font is fetched first, so the name never appears in a stand-in font.
const fonts = { en: "archivo-latin-standard", ar: "alexandria-arabic" };
const fontFile = (lang) => {
  const f = fs.readdirSync("dist/assets").find((x) => x.startsWith(fonts[lang]) && x.endsWith(".woff2"));
  if (!f) throw new Error("Font file not found for " + lang);
  return "/portfolio/assets/" + f;
};

for (const [lang, file, url] of [["en", "dist/index.html", site], ["ar", "dist/ar/index.html", site + "ar/"]]) {
  const page = render(lang);
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Abbas Tati",
    jobTitle: "AI Engineer",
    url: site,
    image: site + "abbas-tati.jpg",
    address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
    sameAs: ["https://www.linkedin.com/in/abbas-tati/", "https://github.com/abbastati27"],
  };
  const head = `<title>${esc(page.title)}</title>
    <meta name="description" content="${esc(page.description)}" />
    <link rel="preload" as="font" type="font/woff2" crossorigin href="${fontFile(lang)}" />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en" href="${site}" />
    <link rel="alternate" hreflang="ar" href="${site}ar/" />
    <meta property="og:type" content="profile" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${site}share.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(person).replace(/</g, "\\u003c")}</script>`;
  const before = fs.readFileSync(file, "utf8");
  let after = before.replace(/<title>.*?<\/title>/, () => head).replace('<div id="root"></div>', () => `<div id="root">${page.html}</div>`);
  // The page needs no script to work, so visitors don't download one. Only the few lines for the opening stay in the page.
  after = after.replace(/\s*<script type="module"[^>]*><\/script>/g, "").replace(/\s*<link rel="modulepreload"[^>]*>/g, "");
  if (!after.includes("canonical") || after.includes('<div id="root"></div>')) throw new Error("Could not fill in " + file);
  fs.writeFileSync(file, after);
  console.log(`${file}: ${page.html.length} characters of content`);
}
for (const f of fs.readdirSync("dist/assets")) if (f.endsWith(".js")) fs.rmSync("dist/assets/" + f);
fs.rmSync(".ssr", { recursive: true });
