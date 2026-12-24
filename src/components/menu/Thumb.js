/* A small picture of a line in the cart: the drawn dish, or the very kebab that was built. */
import React, { useMemo } from "react";
import { kebabSvg } from "../../drawing/kebab.js";

export default function Thumb({ item }) {
  const source = useMemo(
    () =>
      item.dish
        ? `/drawings/${item.dish.slug}.svg`
        : `data:image/svg+xml;charset=utf-8,${encodeURIComponent(kebabSvg(item.build))}`,
    [item.dish, item.build],
  );
  return <img src={source} alt="" width="72" height="72" />;
}
