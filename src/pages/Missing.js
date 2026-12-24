/* Shown for an address that does not exist. */
import React from "react";
import Button from "../components/ui/Button.js";

export default function Missing() {
  return (
    <div className="wrap page missing">
      <img src="/drawings/bits/pita.svg" alt="" width="220" height="220" />
      <h1 tabIndex={-1}>This bread is empty</h1>
      <p className="lead">There is no page at this address. The menu and the builder are where they always were.</p>
      <div className="row">
        <Button to="/" size="l">Build a kebab</Button>
        <Button to="/menu/" size="l" look="line">See the menu</Button>
      </div>
    </div>
  );
}
