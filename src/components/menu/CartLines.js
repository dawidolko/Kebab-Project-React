/* The lines of the cart with their quantities. Used in the drawer and on the order page. */
import React from "react";
import { useCart } from "../../context/CartContext.js";
import { toQuery } from "../../lib/build.js";
import { MOST_OF_ONE, showLine } from "../../lib/cart.js";
import { formatPrice } from "../../lib/money.js";
import Button, { IconButton } from "../ui/Button.js";
import Quantity from "../ui/Quantity.js";
import { useToast } from "../ui/Toast.js";
import Thumb from "./Thumb.js";

export default function CartLines() {
  const cart = useCart();
  const toast = useToast();

  const remove = (item) => {
    const before = cart.lines;
    cart.setQty(item.key, 0);
    toast(`${item.name} removed`, { label: "Undo", run: () => cart.load(before) });
  };

  return (
    <ul className="lines">
      {cart.lines.map(showLine).map((item) => (
        <li key={item.key} className="line">
          <span className={`line__picture tile-${item.dish ? item.dish.tile : "green"}`}><Thumb item={item} /></span>
          <div className="line__text">
            <p className="line__name">{item.name}</p>
            {item.details && <p className="small">{item.details}</p>}
          </div>
          <p className="line__price">{formatPrice(item.total)}</p>
          <div className="line__act">
            <Quantity value={item.qty} name={item.name} most={MOST_OF_ONE} onChange={(qty) => cart.setQty(item.key, qty)} />
            {item.build && (
              <Button to={`/?${toQuery(item.build)}`} look="link" onClick={cart.close}>Change</Button>
            )}
            <IconButton icon="close" label={`Remove ${item.name}`} tip={false} onClick={() => remove(item)} />
          </div>
        </li>
      ))}
    </ul>
  );
}
