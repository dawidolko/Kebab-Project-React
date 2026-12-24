/* The mark of the house: a spit with three cuts, the same one that is printed on the paper. */
import React from "react";
import { Link } from "react-router-dom";

export function Mark({ size = 36 }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path className="mark__rod" d="M20 2v6M20 32v6" />
      <path className="mark__meat" d="M6 8.5h28a1.5 1.5 0 0 1 1.45 1.9l-5.3 20A3 3 0 0 1 27.3 32.5H12.7a3 3 0 0 1-2.9-2.1L4.5 10.4A1.5 1.5 0 0 1 6 8.5Z" />
      <path className="mark__cut" d="M5.5 15.5c5 3.5 10.5 2.8 15.5 1.2M34 17.5c-5 4.8-12.5 5.6-20 4.7M12 27.5c4 1.8 8.5 1.6 12.5.2" />
    </svg>
  );
}

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Kebab House, home page">
      <Mark />
      <span>Kebab House</span>
    </Link>
  );
}
