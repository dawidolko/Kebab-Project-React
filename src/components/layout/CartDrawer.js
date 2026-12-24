/* The cart as a drawer over any page. */
import React from "react";
import { useCart } from "../../context/CartContext.js";
import { formatPrice } from "../../lib/money.js";
import CartLines from "../menu/CartLines.js";
import Button from "../ui/Button.js";
import Dialog from "../ui/Dialog.js";

export default function CartDrawer() {
  const cart = useCart();
  return (
    <Dialog
      open={cart.isOpen}
      onClose={cart.close}
      title="Your cart"
      side="right"
      footer={
        cart.count > 0 && (
          <>
            <p className="total">
              <span>Total</span>
              <b>{formatPrice(cart.total)}</b>
            </p>
            <Button to="/checkout/" size="l" className="fill" onClick={cart.close}>Look over the order</Button>
            <p className="small">A demonstration: nothing is sent and nothing is paid.</p>
          </>
        )
      }>
      {cart.count > 0 ? (
        <CartLines />
      ) : (
        <div className="empty">
          <img src="/drawings/bits/pita.svg" alt="" width="140" height="140" />
          <p>Nothing in the bread yet.</p>
          <Button to="/menu/" look="line" onClick={cart.close}>See the menu</Button>
        </div>
      )}
    </Dialog>
  );
}
