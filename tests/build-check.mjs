/*
 * Reads every finished page in build/ and checks what search engines, link previews and
 * screen readers rely on. Run after `npm run build`.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { allDrawings, folder } from "../scripts/drawings.mjs";
import { origin, routes } from "../src/routes.js";

const out = fileURLToPath(new URL("../build/", import.meta.url));
const faults = [];
const fault = (page, text) => faults.push(`${page}: ${text}`);
const all = (html, pattern) => [...html.matchAll(pattern)].map((match) => match[1]);
const meta = (html, name) => html.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`))?.[1];

function exists(href) {
  const file = path.join(out, decodeURIComponent(href.split(/[?#]/)[0]));
  return fs.existsSync(file) && (fs.statSync(file).isFile() || fs.existsSync(path.join(file, "index.html")));
}

/** Width and height of a JPEG, from its frame header. */
function jpegSize(file) {
  const data = fs.readFileSync(file);
  for (let at = 2; at < data.length; ) {
    const marker = data[at + 1];
    if (marker >= 0xc0 && marker <= 0xc3) return [data.readUInt16BE(at + 7), data.readUInt16BE(at + 5)];
    at += 2 + data.readUInt16BE(at + 2);
  }
  return [0, 0];
}

const linked = new Set();
const titles = new Map();
const pages = [...routes, { path: "/404.html", noindex: true }];
for (const route of pages) {
  const file = route.path.endsWith("/") ? path.join(out, route.path, "index.html") : path.join(out, route.path);
  const html = fs.readFileSync(file, "utf8");
  const page = route.path;

  const title = all(html, /<title>([^<]*)<\/title>/g);
  if (title.length !== 1) fault(page, `${title.length} titles`);
  if (titles.has(title[0])) fault(page, `same title as ${titles.get(title[0])}`);
  titles.set(title[0], page);
  if (all(html, /<h1[\s>]([^]*?)<\/h1>/g).length !== 1) fault(page, "does not have exactly one h1");
  if (!/<html lang="en"/.test(html)) fault(page, "no language");
  if (title[0].length >= 60) fault(page, `title has ${title[0].length} characters`);
  const description = meta(html, "description") ?? "";
  if (!description || description.length > 155) fault(page, `description has ${description.length} characters`);

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (route.noindex ? canonical : canonical !== origin + page) fault(page, `canonical is ${canonical}`);
  if (Boolean(route.noindex) !== /name="robots" content="noindex"/.test(html)) fault(page, "wrong robots tag");

  const picture = meta(html, "og:image")?.replace(origin, "");
  if (!picture || !exists(picture)) fault(page, `no share picture ${picture}`);
  else if (jpegSize(path.join(out, picture)).join("x") !== "1200x630") fault(page, `share picture is not 1200x630`);

  for (const block of all(html, /<script type="application\/ld\+json">([^]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(block);
      /* A question in the data must be on the page as well. */
      for (const question of data.mainEntity?.length ? data.mainEntity : []) {
        if (!html.includes(question.name.replace(/&/g, "&amp;"))) fault(page, `question not shown: ${question.name}`);
      }
    } catch {
      fault(page, "structured data is not valid JSON");
    }
  }

  let level = 0;
  for (const heading of all(html.replace(/<dialog[^]*?<\/dialog>/g, ""), /<h([1-6])[\s>]/g).map(Number)) {
    if (level && heading > level + 1) fault(page, `heading jumps from h${level} to h${heading}`);
    level = heading;
  }
  for (const tag of html.match(/<img [^>]*>/g) ?? []) {
    if (!/ alt="/.test(tag)) fault(page, `picture without alt: ${tag.slice(0, 80)}`);
    if (!/ width="/.test(tag) || !/ height="/.test(tag)) fault(page, `picture without size: ${tag.slice(0, 80)}`);
  }
  for (const address of all(html, /(?:href|src)="(\/[^"]*)"/g)) {
    if (!exists(address)) fault(page, `broken link ${address}`);
    if (address.startsWith("/")) linked.add(address.split(/[?#]/)[0]);
  }
  if (/\u2014/.test(html.replace(/<script[^]*?<\/script>/g, ""))) fault(page, "long dash in the text");
  /* Pages without the builder must not carry its code. */
  if (page !== "/" && page !== "/404.html" && /class="stage"/.test(html)) fault(page, "contains the builder");
}

const listed = all(fs.readFileSync(path.join(out, "sitemap.xml"), "utf8"), /<loc>([^<]+)<\/loc>/g).map((url) => url.replace(origin, ""));
for (const route of routes) {
  if (Boolean(route.noindex) === listed.includes(route.path)) fault(route.path, "wrong place in the sitemap");
  if (!route.noindex && !linked.has(route.path)) fault(route.path, "nothing links here");
}

/* The files of drawings must match the code that draws them. */
for (const [name, art] of Object.entries(allDrawings())) {
  const file = path.join(folder, `${name}.svg`);
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== `${art}\n`) fault(`drawings/${name}.svg`, "is out of date, run npm run drawings");
}

console.log(`${pages.length} pages, ${listed.length} in the sitemap, ${faults.length} faults`);
faults.forEach((text) => console.log(text));
if (faults.length) process.exit(1);
