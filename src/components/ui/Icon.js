/* Line icons of the site, one weight on a 24 px grid. Always decorative: the text is beside them. */
import React from "react";

const paths = {
  cart: "M3 4h2.2l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h7.9a1.6 1.6 0 0 0 1.6-1.2L20.5 8H6M9.5 20.2h.01M17 20.2h.01",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  check: "M5 12.5l4.5 4.5L19 7.5",
  down: "M7 10l5 5 5-5",
  right: "M10 7l5 5-5 5",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 3v1.5M12 19.5V21M4.5 12H3M21 12h-1.5M6.7 6.7L5.6 5.6M18.4 18.4l-1.1-1.1M17.3 6.7l1.1-1.1M5.6 18.4l1.1-1.1",
  moon: "M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7Z",
  person: "M12 5.2h.01M5 9c4.6 1.3 9.4 1.3 14 0M12 10v4.5M12 14.5L9 20M12 14.5L15 20",
  layers: "M12 4l8 4-8 4-8-4 8-4ZM4 12.5l8 4 8-4M4 16.8l8 4 8-4",
  shuffle: "M4 7h3.5c5.5 0 5.5 10 11 10H20M4 17h3.5c2 0 3.2-1.3 4.2-3M14.2 9c.9-1.2 2.2-2 4.3-2H20M17.5 4.5L20 7l-2.5 2.5M17.5 14.5L20 17l-2.5 2.5",
  link: "M10 14a4 4 0 0 0 6 .4l2.6-2.6a4 4 0 0 0-5.6-5.6L11.8 7.4M14 10a4 4 0 0 0-6-.4l-2.6 2.6a4 4 0 0 0 5.6 5.6l1.2-1.2",
  picture: "M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14",
  undo: "M8.5 5L4.5 9l4 4M4.5 9H14a5 5 0 0 1 0 10H9",
  copy: "M9.5 9h8A1.5 1.5 0 0 1 19 10.5v8a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 8 18.5v-8A1.5 1.5 0 0 1 9.5 9ZM5 15V5.5A1.5 1.5 0 0 1 6.5 4H15",
  print: "M7.5 9V4h9v5M7.5 17H5V9.5h14V17h-2.5M7.5 14h9v6h-9z",
  pencil: "M5 19l1-4L16 5l3 3L9 18l-4 1ZM14 7l3 3",
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={paths[name]} />
    </svg>
  );
}
