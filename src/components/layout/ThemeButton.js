/* Switches between the light and the dark look. public/theme.js applies the choice before the first paint. */
import React from "react";
import { store } from "../../lib/browser.js";
import Icon from "../ui/Icon.js";

export default function ThemeButton({ wide = false }) {
  const swap = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    store("kebab-theme", next);
    window.dispatchEvent(new Event("themechange"));
  };
  /* Both icons are in the page and the stylesheet shows one, so the HTML fits either look. */
  return (
    <button type="button" className={wide ? "row-btn" : "icon-btn"} data-tip={wide ? undefined : "Light or dark"} onClick={swap}
      aria-label={wide ? undefined : "Switch between light and dark"}>
      <span className="only-light"><Icon name="moon" /></span>
      <span className="only-dark"><Icon name="sun" /></span>
      {wide && <span>Light or dark</span>}
    </button>
  );
}
