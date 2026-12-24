/* The order on a strip of paper, on the screen and in print. */
import React from "react";
import { showLine, totalOf } from "../../lib/cart.js";
import { formatPrice } from "../../lib/money.js";
import { Mark } from "../layout/Logo.js";

export default function Receipt({ lines, details }) {
  return (
    <div className="paper">
      <div className="receipt">
      <div className="receipt__head">
        <Mark size={44} />
        <p>Kebab House</p>
        <span>Demonstration order, not sent and not paid</span>
      </div>
      {details && (
        <dl className="receipt__who">
          <div><dt>Name</dt><dd>{details.name}</dd></div>
          <div><dt>Where</dt><dd>{details.place}</dd></div>
          {details.note && <div><dt>Note</dt><dd>{details.note}</dd></div>}
        </dl>
      )}
      <ul>
        {lines.map(showLine).map((item) => (
          <li key={item.key}>
            <span>{item.qty} ×</span>
            <span>{item.name}{item.details && <small>{item.details}</small>}</span>
            <span>{formatPrice(item.total)}</span>
          </li>
        ))}
      </ul>
      <p className="total"><span>Total</span><b>{formatPrice(totalOf(lines))}</b></p>
      </div>
    </div>
  );
}
