/* How many of one thing. Taking one away from one removes the line where that is allowed. */
import React from "react";
import Icon from "./Icon.js";

export default function Quantity({ value, onChange, name, least = 1, most = 50 }) {
  return (
    <div className="qty" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= least} aria-label={`One ${name} less`}>
        <Icon name="minus" size={18} />
      </button>
      <output>{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= most} aria-label={`One ${name} more`}>
        <Icon name="plus" size={18} />
      </button>
    </div>
  );
}
