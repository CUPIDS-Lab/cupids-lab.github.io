#!/usr/bin/env node
// Rasterize the brand SVGs in assets/brand/ (and assets/brand/folders/) to PNG
// previews via headless Chrome, so emoji render in full color (Noto Color
// Emoji on Linux/CI) and the wordmark uses our self-hosted fonts. PNGs travel
// where SVGs don't (social cards, slides, chat, READMEs). Open-licensed fonts
// only — we do not bundle proprietary emoji artwork.
//
// Usage:  node tools/rasterize.mjs        (needs `npm --prefix tools install` first)
import { readFileSync, writeFileSync, readdirSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import puppeteer from "puppeteer";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BRAND = join(ROOT, "assets", "brand");
const FONTS = join(ROOT, "assets", "fonts");

// Embed the self-hosted fonts as data URLs so the wordmark renders correctly.
const FACES = [
  ["IBM Plex Mono", 400, "ibm-plex-mono-400.woff2"],
  ["IBM Plex Mono", 500, "ibm-plex-mono-500.woff2"],
  ["IBM Plex Mono", 600, "ibm-plex-mono-600.woff2"],
  ["Public Sans", 600, "public-sans-600.woff2"],
  ["Public Sans", 800, "public-sans-800.woff2"],
];
const fontCss = FACES.map(([fam, wt, file]) => {
  const b64 = readFileSync(join(FONTS, file)).toString("base64");
  return `@font-face{font-family:'${fam}';font-weight:${wt};font-display:block;src:url(data:font/woff2;base64,${b64}) format('woff2')}`;
}).join("\n");

const dim = (svg, attr) => {
  const m = svg.match(new RegExp(`<svg[^>]*\\b${attr}="(\\d+)"`));
  return m ? +m[1] : 512;
};

const browser = await puppeteer.launch({ args: ["--no-sandbox", "--disable-setuid-sandbox"] });
const page = await browser.newPage();

async function render(dir, file) {
  const svg = readFileSync(join(dir, file), "utf8");
  const w = dim(svg, "width"), h = dim(svg, "height");
  const scale = Math.min(8, Math.max(1, Math.round(640 / Math.max(w, h))));
  await page.setViewport({ width: w, height: h, deviceScaleFactor: scale });
  await page.setContent(
    `<!doctype html><meta charset="utf-8"><style>${fontCss}\nhtml,body{margin:0;padding:0}</style>${svg}`,
    { waitUntil: "domcontentloaded" }
  );
  await page.evaluate(async () => { try { await document.fonts.ready; } catch (e) {} });
  const out = file.replace(/\.svg$/, ".png");
  const buf = await page.screenshot({ type: "png", omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
  writeFileSync(join(dir, out), buf);
  return { out: join(dir, out).replace(ROOT + "/", ""), w: w * scale, h: h * scale, kb: buf.length / 1024 };
}

// Top-level brand assets, then the folders/ collection.
const dirs = [BRAND, join(BRAND, "folders")].filter(existsSync);
let n = 0;
for (const dir of dirs) {
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".svg"))) {
    const r = await render(dir, file);
    console.log(`  ${r.out}  ${r.w}x${r.h}  ${r.kb.toFixed(1)} KB`);
    n++;
  }
}

await browser.close();
console.log(`Rasterized ${n} PNGs into assets/brand/.`);
