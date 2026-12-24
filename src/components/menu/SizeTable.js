/* What every filling costs in every size, worked out by the same rule as in the builder. */
import React from "react";
import { Link } from "react-router-dom";
import { mains, sizes } from "../../data/ingredients.js";
import { cleanBuild, priceOf, toQuery } from "../../lib/build.js";
import { formatPrice } from "../../lib/money.js";
import { Table } from "../ui/Page.js";

const fillings = [
  ...mains.map((item) => ({ name: item.name, parts: [item.id] })),
  { name: "Half lamb, half chicken", parts: ["lamb", "chicken"] },
  { name: "Half lamb, half falafel", parts: ["lamb", "falafel"] },
  { name: "Half chicken, half falafel", parts: ["chicken", "falafel"] },
];

export default function SizeTable() {
  return (
    <Table
      caption="Price of a kebab by filling and size"
      head={["Filling", ...sizes.map((size) => size.name)]}
      rows={fillings.map(({ name, parts }) => [
        name,
        ...sizes.map((size) => {
          const build = cleanBuild({ bread: "pita", size: size.id, parts: [...parts, "lettuce", "tomato", "garlic"] });
          return (
            <Link to={`/?${toQuery(build)}`} aria-label={`${name}, ${size.name}, ${formatPrice(priceOf(build))}, open in the builder`}>
              {formatPrice(priceOf(build))}
            </Link>
          );
        }),
      ])}
    />
  );
}
