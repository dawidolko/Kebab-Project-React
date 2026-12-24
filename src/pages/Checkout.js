/*
 * The order page. It asks only for what a counter would ask, shows the receipt and ends
 * there: nothing is sent anywhere.
 */
import React, { useEffect, useRef, useState } from "react";
import CartLines from "../components/menu/CartLines.js";
import Receipt from "../components/menu/Receipt.js";
import Button from "../components/ui/Button.js";
import { Choices, TextField } from "../components/ui/Fields.js";
import { PageHead } from "../components/ui/Page.js";
import { useToast } from "../components/ui/Toast.js";
import { useCart } from "../context/CartContext.js";
import { copyText } from "../lib/browser.js";
import { orderText } from "../lib/cart.js";

const places = [
  { id: "Eat here", name: "Eat here", note: "on a plate" },
  { id: "Take away", name: "Take away", note: "wrapped in paper" },
];

export default function Checkout() {
  const cart = useCart();
  const toast = useToast();
  const [form, setForm] = useState({ name: "", place: places[0].id, note: "" });
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);
  const title = useRef(null);

  useEffect(() => {
    if (!done) return;
    window.scrollTo(0, 0);
    title.current?.focus();
  }, [done]);

  const finish = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    if (!name) {
      setError("Write a name, so the receipt has one.");
      document.getElementById("order-name").focus();
      return;
    }
    setDone({ lines: cart.lines, details: { ...form, name, note: form.note.trim() } });
    cart.clear();
  };

  if (done) {
    return (
      <div className="wrap page finish">
        <h1 tabIndex={-1} ref={title}>That is your order, {done.details.name}</h1>
        <p className="lead">A real kitchen would start now. This one is a demonstration, so nothing was sent and nothing was paid.</p>
        <Receipt lines={done.lines} details={done.details} />
        <div className="row no-print">
          <Button icon="copy" onClick={async () => toast((await copyText(orderText(done.lines, done.details))) ? "Order copied as text" : "This browser does not allow copying")}>Copy as text</Button>
          <Button icon="print" look="line" onClick={() => window.print()}>Print</Button>
          <Button to="/" look="line">Build another</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap page">
      <PageHead steps={[{ name: "Your order" }]} title="Your order">
        Look it over and change what you like. This is a demonstration: finishing it sends nothing and costs nothing.
      </PageHead>
      {cart.count === 0 ? (
        <div className="empty">
          <img src="/drawings/bits/pita.svg" alt="" width="180" height="180" />
          <p>The cart is empty.</p>
          <div className="row">
            <Button to="/">Build a kebab</Button>
            <Button to="/menu/" look="line">See the menu</Button>
          </div>
        </div>
      ) : (
        <form className="order" onSubmit={finish} noValidate>
          <div className="order__main">
            <section aria-labelledby="order-lines">
              <h2 id="order-lines">In the cart</h2>
              <CartLines />
            </section>
            <section className="order__form" aria-labelledby="order-who">
              <h2 id="order-who">For whom</h2>
              <TextField id="order-name" label="Name to call out" autoComplete="given-name" value={form.name} error={error} hint="It stays on this page."
                onChange={(event) => { setForm({ ...form, name: event.target.value }); setError(""); }} />
              <Choices legend="Where will you eat it?" name="place" options={places} value={form.place} onChange={(place) => setForm({ ...form, place })} />
              <TextField id="order-note" label="Note for the kitchen, if any" multiline maxLength={200} value={form.note}
                onChange={(event) => setForm({ ...form, note: event.target.value })} />
            </section>
          </div>
          <div className="order__side">
            <Receipt lines={cart.lines} />
            <Button type="submit" size="l" className="fill">Finish the order</Button>
            <p className="small">Nothing is sent and nothing is paid.</p>
          </div>
        </form>
      )}
    </div>
  );
}
