/* The cart: adding, counting, reading a saved one, and the order as text. */
import { cleanBuild, defaultBuild } from "./build.js";
import { cartReducer, countOf, keyOf, lineOf, MOST_OF_ONE, orderText, parseCart, showLine, totalOf } from "./cart.js";

const own = cleanBuild({ bread: "pita", size: "large", parts: ["lamb", "tomato"] });
const add = (lines, line) => cartReducer(lines, { type: "add", line });

test("the same kebab is counted on one line", () => {
  const lines = add(add([], { build: own }), { build: own, qty: 2 });
  expect(lines).toHaveLength(1);
  expect(countOf(lines)).toBe(3);
  expect(totalOf(lines)).toBe(3 * 1949);
});

test("sizes of one dish are separate lines with their own price", () => {
  const lines = add(add([], { slug: "classic-lamb-kebab", size: "regular" }), { slug: "classic-lamb-kebab", size: "small" });
  expect(lines.map((line) => showLine(line).price)).toEqual([1299, 974]);
});

test("a built kebab that equals a dish becomes that dish", () => {
  expect(lineOf(defaultBuild)).toEqual({ slug: "classic-lamb-kebab", size: "regular" });
  expect(lineOf(own)).toEqual({ build: own });
});

test("quantity below one removes the line, and there is an upper end", () => {
  const lines = add([], { slug: "baklava" });
  expect(cartReducer(lines, { type: "set", key: keyOf(lines[0]), qty: 0 })).toEqual([]);
  expect(cartReducer(lines, { type: "set", key: keyOf(lines[0]), qty: 999 })[0].qty).toBe(MOST_OF_ONE);
});

test("a damaged saved cart leaves only what makes sense", () => {
  expect(parseCart(null)).toEqual([]);
  expect(parseCart("{oops")).toEqual([]);
  expect(parseCart('{"a":1}')).toEqual([]);
  const saved = [
    { slug: "baklava", qty: 2 },
    { slug: "pizza", qty: 1 },
    { slug: "baklava", qty: "many" },
    { slug: "rice-pudding", size: "large", qty: 1 },
    { build: { bread: "brick", parts: ["lamb"] }, qty: 1 },
    null,
  ];
  const lines = parseCart(JSON.stringify(saved));
  expect(lines.map(keyOf)).toEqual(["baklava/regular", "rice-pudding/regular", "bread=flatbread&size=regular&in=lamb"]);
  expect(countOf(lines)).toBe(4);
});

test("a saved cart reads back as it was", () => {
  const lines = add(add([], { build: own, qty: 2 }), { slug: "falafel-plate", size: "small" });
  expect(parseCart(JSON.stringify(lines))).toEqual(lines);
});

test("the order as text has every line and the total", () => {
  const text = orderText(add([], { build: own, qty: 2 }), { name: "Ada", place: "Take away", note: "" });
  expect(text).toBe(
    ["Kebab House, demonstration order", "Name: Ada", "Where: Take away", "", "2 x Lamb in a pita (large, tomato)  $38.98", "", "Total: $38.98"].join("\n"),
  );
});
