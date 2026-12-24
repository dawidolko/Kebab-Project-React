/*
 * Writes the drawings that pages show as files: the dishes, the guides and the single
 * ingredients. Only the builder draws live, every other page loads a picture.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { guides } from "../src/content/guides.js";
import { dishOfTheDay, findDish, menu } from "../src/data/menu.js";
import { breads, commonDefs } from "../src/drawing/breads.js";
import { dishSvg } from "../src/drawing/dishes.js";
import * as fillings from "../src/drawing/fillings.js";
import { kebabSvg } from "../src/drawing/kebab.js";

/* Room to either side and the part of the drawing that fills the round picture of a button. */
const bits = {
  lettuce: [60, "-150 -190 300 300"],
  cabbage: [70, "-150 -190 300 300"],
  cucumber: [60, "-115 -155 230 230"],
  tomato: [62, "-138 -178 268 268"],
  pickles: [56, "-100 -128 200 200"],
  onion: [60, "-105 -145 215 215"],
  falafel: [84, "-130 -185 260 260"],
  chicken: [96, "-128 -190 250 250"],
  lamb: [110, "-150 -170 300 300"],
  hummus: [100, "-120 -130 240 240"],
  garlic: [96, "-112 -145 224 224"],
  spicy: [100, "-112 -145 224 224"],
};

const svg = (box, defs, art) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}"><defs>${defs}</defs>${art}</svg>`;

/** Cuts the empty sides off a kebab that is taken apart. */
const tall = (art) => art.replace('viewBox="0 0 800 800"', 'viewBox="200 0 400 800"');

export function allDrawings() {
  const files = {};
  for (const dish of menu) files[dish.slug] = dish.drawing ? dishSvg(dish.drawing) : kebabSvg(dish.build);
  for (const guide of guides) files[guide.slug] = dishSvg(guide.drawing);
  files["kebab-of-the-day"] = tall(kebabSvg(dishOfTheDay.build, { apart: 1 }));
  files.about = kebabSvg(findDish("falafel-plate").build, { apart: 1 });
  for (const [name, [reach, box]] of Object.entries(bits)) files[`bits/${name}`] = svg(box, commonDefs("k"), fillings[name](reach, "k"));
  for (const [name, bread] of Object.entries(breads)) {
    files[`bits/${name}`] = svg(
      name === "wrap" ? "-330 -165 660 660" : "-340 -290 680 680",
      commonDefs("k") + bread.defs("k"),
      bread.back("k") + bread.front("k"),
    );
  }
  return files;
}

export const folder = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "drawings");

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = allDrawings();
  fs.rmSync(folder, { recursive: true, force: true });
  fs.mkdirSync(path.join(folder, "bits"), { recursive: true });
  for (const [name, art] of Object.entries(files)) fs.writeFileSync(path.join(folder, `${name}.svg`), `${art}\n`);
  console.log(`drawings: wrote ${Object.keys(files).length} files.`);
}
