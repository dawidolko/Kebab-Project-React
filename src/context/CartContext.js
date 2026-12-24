/*
 * The cart as the whole site sees it. The header counts it, the drawer and the order page
 * change it, and the builder and the menu add to it, so it lives above all of them.
 */
import React, { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { cartReducer, countOf, parseCart, totalOf } from "../lib/cart.js";
import { readStored, store } from "../lib/browser.js";

const CartContext = createContext(null);
const KEY = "kebab-cart-v1";

export function CartProvider({ children }) {
  const [lines, dispatch] = useReducer(cartReducer, []);
  const [isOpen, setOpen] = useState(false);
  const loaded = useRef(false);

  /* Read after the first render: the page arrives as HTML with an empty cart in it. */
  useEffect(() => {
    dispatch({ type: "load", lines: parseCart(readStored(KEY)) });
    /* Another tab may change the cart as well. */
    const changed = (event) => {
      if (event.key === KEY) dispatch({ type: "load", lines: parseCart(event.newValue) });
    };
    window.addEventListener("storage", changed);
    return () => window.removeEventListener("storage", changed);
  }, []);

  useEffect(() => {
    if (loaded.current) store(KEY, JSON.stringify(lines));
    loaded.current = true;
  }, [lines]);

  const value = useMemo(
    () => ({
      lines,
      count: countOf(lines),
      total: totalOf(lines),
      isOpen,
      add: (line) => dispatch({ type: "add", line }),
      setQty: (key, qty) => dispatch({ type: "set", key, qty }),
      load: (saved) => dispatch({ type: "load", lines: saved }),
      clear: () => dispatch({ type: "clear" }),
      open: () => setOpen(true),
      close: () => setOpen(false),
    }),
    [lines, isOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("useCart must be used inside <CartProvider>");
  return cart;
}
