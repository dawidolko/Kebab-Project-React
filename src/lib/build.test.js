/* The rules of the builder: what goes in, what it costs, how it travels in an address. */
import { menu } from "../data/menu.js";
import { cleanBuild, defaultBuild, fromQuery, nameBuild, priceOf, priceSteps, sentenceOf, surprise, togglePart, toQuery } from "./build.js";

const price = (slug) => menu.find((dish) => dish.slug === slug).price;
const build = (parts, more = {}) => cleanBuild({ bread: "pita", size: "regular", parts, ...more });

describe("price", () => {
  test("a filling costs what its dish costs on the menu", () => {
    expect(priceOf(build(["lamb"]))).toBe(price("classic-lamb-kebab"));
    expect(priceOf(build(["chicken"]))).toBe(price("chicken-kebab-wrap"));
    expect(priceOf(build(["falafel"]))).toBe(price("falafel-plate"));
  });

  test("two fillings cost the middle of both", () => {
    expect(priceOf(build(["lamb", "chicken"]))).toBe(1224);
  });

  test("bread, vegetables and sauces change nothing", () => {
    const plain = priceOf(build(["lamb"]));
    expect(priceOf(build(["lamb", "lettuce", "cabbage", "garlic", "spicy"], { bread: "wrap" }))).toBe(plain);
  });

  test("a size takes its share of the price", () => {
    expect(priceOf(build(["lamb"], { size: "small" }))).toBe(974);
    expect(priceOf(build(["lamb"], { size: "large" }))).toBe(1949);
  });

  test("the steps always add up to the price", () => {
    for (const parts of [["lamb"], ["chicken", "falafel"], ["lamb", "falafel"]]) {
      for (const size of ["small", "regular", "large"]) {
        const one = build(parts, { size });
        expect(priceSteps(one).reduce((sum, step) => sum + step.amount, 0)).toBe(priceOf(one));
      }
    }
  });
});

describe("rules", () => {
  test("the last filling cannot be taken out", () => {
    const one = build(["lamb", "lettuce"]);
    expect(togglePart(one, "lamb")).toBe(one);
  });

  test("a third filling takes the place of the first", () => {
    const three = togglePart(build(["lamb", "chicken"]), "falafel");
    expect(three.parts).toEqual(["chicken", "falafel"]);
  });

  test("anything broken becomes a kebab that exists", () => {
    expect(cleanBuild(null)).toEqual({ bread: "flatbread", size: "regular", parts: ["lamb"] });
    expect(cleanBuild({ bread: "bagel", size: "giant", parts: ["gold", "tomato", "tomato"] })).toEqual({
      bread: "flatbread",
      size: "regular",
      parts: ["tomato", "lamb"],
    });
  });

  test("a surprise is always a valid kebab", () => {
    for (let seed = 1; seed < 200; seed += 1) {
      let state = seed;
      const random = () => {
        state = (state * 16807) % 2147483647;
        return (state - 1) / 2147483646;
      };
      const one = surprise(random);
      expect(cleanBuild(one)).toEqual(one);
      expect(one.parts.length).toBeGreaterThan(2);
    }
  });
});

describe("address and names", () => {
  test("a kebab survives the way through an address", () => {
    const one = build(["lamb", "chicken", "onion", "hummus"], { size: "large", bread: "wrap" });
    expect(fromQuery(`?${toQuery(one)}`)).toEqual(one);
  });

  test("an address without a kebab gives none", () => {
    expect(fromQuery("")).toBeNull();
    expect(fromQuery("?utm=1")).toBeNull();
  });

  test("a kebab equal to a dish has its name", () => {
    expect(nameBuild(defaultBuild)).toBe("Classic Lamb Kebab");
    expect(nameBuild(build(["lamb", "chicken"]))).toBe("Lamb and chicken in a pita");
    expect(sentenceOf(build(["falafel", "hummus"]))).toBe("Regular kebab in a pita with falafel, hummus");
  });
});
