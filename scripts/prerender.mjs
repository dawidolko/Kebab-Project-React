/*
 * Writes finished HTML for every address after the client build.
 *
 * The production bundle is opened in a headless Chrome, and what it renders is stored as
 * <path>/index.html with the head tags from src/routes.js. Search engines and visitors get
 * the whole page in the first response, and the application then takes over that markup.
 *
 * With OG_IMAGES=1 it also draws the share pictures from the pages into public/og.
 *
 * CHROME_PATH selects the browser. Without it the Chrome already installed on the machine
 * or the CI runner is used, so no browser download is needed.
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { fullTitle, notFound, origin, routes, siteName } from "../src/routes.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "build");
const shell = fs.readFileSync(path.join(out, "index.html"), "utf8");
const TYPES = {
  ".css": "text/css",
  ".html": "text/html",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
};

const escapeHtml = (text) =>
  String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function serve() {
  const server = http.createServer((request, response) => {
    const { pathname } = new URL(request.url, "http://localhost");
    const file = path.join(out, decodeURIComponent(pathname));
    if (file.startsWith(out) && path.extname(pathname) && fs.existsSync(file)) {
      response.writeHead(200, { "content-type": TYPES[path.extname(pathname)] || "application/octet-stream" });
      response.end(fs.readFileSync(file));
      return;
    }
    response.writeHead(200, { "content-type": "text/html" });
    response.end(shell);
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

function headTags(route, { scripts, styles }) {
  const url = origin + route.path;
  const image = `${origin}/og/${route.image}.jpg`;
  const title = escapeHtml(fullTitle(route));
  const description = escapeHtml(route.description);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}"/>`,
    route.noindex ? `<meta name="robots" content="noindex"/>` : `<link rel="canonical" href="${url}"/>`,
    `<meta property="og:type" content="${route.type ?? "website"}"/>`,
    `<meta property="og:site_name" content="${siteName}"/>`,
    `<meta property="og:locale" content="en_US"/>`,
    `<meta property="og:title" content="${escapeHtml(route.title)}"/>`,
    `<meta property="og:description" content="${description}"/>`,
    route.noindex ? "" : `<meta property="og:url" content="${url}"/>`,
    `<meta property="og:image" content="${image}"/>`,
    `<meta property="og:image:width" content="1200"/>`,
    `<meta property="og:image:height" content="630"/>`,
    `<meta property="og:image:alt" content="${escapeHtml(route.title)}, ${siteName}"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    /* Without this the page would wait for its script before it had its styles. */
    ...styles.map((href) => `<link rel="stylesheet" href="${href}"/>`),
    ...scripts.map((src) => `<link rel="preload" as="script" href="${src}"/>`),
    ...(route.jsonLd ?? []).map(
      (item) => `<script type="application/ld+json">${JSON.stringify(item).replace(/</g, "\\u003c")}</script>`,
    ),
  ].join("");
}

function page(route, { html, ...files }) {
  return shell
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta[^>]+name=["']description["'][^>]*>/, "")
    .replace("</head>", () => `${headTags(route, files)}</head>`)
    .replace(/(<div id="root">)\s*(<\/div>)/, (_, open, close) => open + html + close);
}

async function capture(browser, address, route) {
  const tab = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await tab.route("**/*", (request) =>
    request.request().url().startsWith(address) ? request.continue() : request.abort(),
  );
  await tab.goto(address + route.path, { waitUntil: "networkidle" });
  await tab.waitForSelector("#root h1", { timeout: 20000 });
  /* The builder marks itself as settled after its first show. The HTML must hold the start. */
  const result = await tab.evaluate(() => {
    const app = document.getElementById("root");
    app.querySelectorAll("[data-settled]").forEach((node) => node.removeAttribute("data-settled"));
    return {
      html: app.innerHTML,
      headings: app.querySelectorAll("h1").length,
      scripts: [...document.scripts].map((script) => new URL(script.src || document.baseURI).pathname),
      styles: [...document.querySelectorAll("link[rel=stylesheet]")].map((link) => new URL(link.href).pathname),
    };
  });
  await tab.close();
  /* The files of this page alone, so the browser asks for them together with the main ones. */
  const own = (files) => files.filter((src) => src.startsWith("/static/") && !shell.includes(src));
  return { ...result, scripts: own(result.scripts), styles: own(result.styles) };
}

async function sharePictures(browser, address) {
  const folder = path.join(root, "public", "og");
  fs.rmSync(folder, { recursive: true, force: true });
  fs.mkdirSync(folder, { recursive: true });
  const css = fs.readFileSync(path.join(root, "scripts", "share.css"), "utf8");
  for (const route of routes.filter((item) => !item.noindex)) {
    const tab = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce", colorScheme: "light" });
    await tab.goto(address + route.path, { waitUntil: "networkidle" });
    await tab.addStyleTag({ content: css });
    await tab.evaluate(async () => {
      document.querySelectorAll("img[loading=lazy]").forEach((image) => {
        image.loading = "eager";
      });
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
    });
    await tab.waitForTimeout(150);
    await tab.screenshot({ path: path.join(folder, `${route.image}.jpg`), type: "jpeg", quality: 84 });
    await tab.close();
  }
  fs.cpSync(folder, path.join(out, "og"), { recursive: true });
}

function sitemap() {
  const entries = routes
    .filter((route) => !route.noindex)
    .map((route) => `  <url><loc>${origin}${route.path}</loc><lastmod>${route.updated}</lastmod></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

const server = await serve();
const address = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({
  args: ["--no-sandbox"],
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" }),
});

let failed = false;
if (process.env.OG_IMAGES) await sharePictures(browser, address);
for (const route of routes) {
  const result = await capture(browser, address, route);
  if (result.headings !== 1) {
    console.error(`prerender: ${route.path} has ${result.headings} h1 elements.`);
    failed = true;
  }
  const folder = path.join(out, route.path);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, "index.html"), page(route, result));
}
const missing = await capture(browser, address, { path: "/no-such-page/" });
fs.writeFileSync(path.join(out, "404.html"), page(notFound, missing));
fs.writeFileSync(path.join(out, "sitemap.xml"), sitemap());

await browser.close();
server.close();
if (failed) process.exit(1);
console.log(`prerender: wrote ${routes.length + 1} pages.`);
