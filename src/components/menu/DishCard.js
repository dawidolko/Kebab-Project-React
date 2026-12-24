/* One dish: picture, name, price, a way into the cart and, for a kebab, into the builder. */
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.js";
import { toQuery } from "../../lib/build.js";
import { formatPrice } from "../../lib/money.js";
import Button from "../ui/Button.js";
import { useToast } from "../ui/Toast.js";

export default function DishCard({ dish, level: Heading = "h3", first = false }) {
  const cart = useCart();
  const toast = useToast();
  const add = () => {
    cart.add({ slug: dish.slug, size: "regular" });
    toast(`${dish.name} is in the cart`, { label: "Open", run: cart.open });
  };
  return (
    <article className="dish">
      <Link to={`/menu/${dish.slug}/`} className={`dish__picture tile-${dish.tile}`} tabIndex={-1} aria-hidden="true">
        <img src={`/drawings/${dish.slug}.svg`} alt="" width="360" height="360" loading={first ? undefined : "lazy"} />
      </Link>
      <div className="dish__top">
        <Heading><Link to={`/menu/${dish.slug}/`}>{dish.name}</Link></Heading>
        <p className="price">{formatPrice(dish.price)}</p>
      </div>
      <p className="dish__desc">{dish.desc}</p>
      <div className="dish__act">
        <Button onClick={add} aria-label={`Add ${dish.name} to the cart`}>Add</Button>
        {dish.build && <Button to={`/?${toQuery(dish.build)}`} look="line" aria-label={`Change it: ${dish.name}`}>Change it</Button>}
      </div>
    </article>
  );
}
