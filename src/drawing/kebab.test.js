/* The drawing: every combination draws, stands in order and fits its frame. */
import { breads, mains, sauces, sizes, vegetables } from "../data/ingredients.js";
import { menu } from "../data/menu.js";
import { dishSvg } from "./dishes.js";
import { FRAME, kebabSvg, layersOf, ORDER } from "./kebab.js";

const all = [...vegetables, ...mains, ...sauces].map((item) => item.id);

test("every ingredient of the builder has a place in the drawing", () => {
  expect([...ORDER].sort()).toEqual([...all].sort());
});

test("the same kebab is always drawn the same way", () => {
  expect(kebabSvg({ bread: "pita", parts: all })).toBe(kebabSvg({ bread: "pita", parts: all }));
});

test("nothing is drawn at a place that is not a number", () => {
  for (const bread of breads) {
    for (const parts of [["lamb"], ["falafel", "hummus"], all]) {
      expect(kebabSvg({ bread: bread.id, parts })).not.toMatch(/NaN|undefined|Infinity/);
    }
  }
  menu.filter((dish) => dish.drawing).forEach((dish) => expect(dishSvg(dish.drawing)).not.toMatch(/NaN|undefined/));
});

test("the kebab stays in its frame, whole and taken apart", () => {
  for (const bread of breads) {
    for (const size of sizes) {
      for (const parts of [["lamb"], all]) {
        const art = layersOf({ bread: bread.id, size: size.id, parts });
        const front = art.layers[art.layers.length - 1];
        for (const state of ["whole", "apart"]) {
          expect(art[state].y + art.shadow[state] * art[state].scale).toBeLessThanOrEqual(FRAME.height);
          expect(art[state].y - art.crown * art[state].scale).toBeGreaterThanOrEqual(0);
          expect(front[state]).toBeGreaterThanOrEqual(0);
        }
      }
    }
  }
});

test("taken apart, the layers stand from the back to the front", () => {
  const places = layersOf({ bread: "wrap", parts: all }).layers.map((layer) => layer.apart);
  expect([...places].sort((a, b) => a - b)).toEqual(places);
});
