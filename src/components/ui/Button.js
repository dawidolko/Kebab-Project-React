/* The one button of the site. With `to` it is a link that looks the same. */
import React from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon.js";

export default function Button({ to, look = "main", size = "m", icon, className = "", children, ...rest }) {
  const classes = `btn btn--${look} btn--${size} ${className}`.trim();
  const inside = (
    <>
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </>
  );
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {inside}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...rest}>
      {inside}
    </button>
  );
}

/** A round button that shows only an icon. The label is read out and shown as a tooltip. */
export function IconButton({ icon, label, className = "", tip = true, ...rest }) {
  return (
    <button type="button" className={`icon-btn ${className}`.trim()} aria-label={label} data-tip={tip ? label : undefined} {...rest}>
      <Icon name={icon} />
    </button>
  );
}
