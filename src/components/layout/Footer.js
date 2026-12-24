/* The footer: every page of the site, the support links and the install button. */
import React from "react";
import { Link } from "react-router-dom";
import SupportLinks from "../Support/SupportLinks.js";
import Logo from "./Logo.js";
import { guideItems, menuGroups } from "./navigation.js";

const project = [
  { to: "/", name: "Build a kebab" },
  { to: "/menu/", name: "Menu with prices" },
  { to: "/party-calculator/", name: "Party calculator" },
  { to: "/guides/", name: "All guides" },
  { to: "/about/", name: "About" },
];

const List = ({ title, items }) => (
  <div>
    <h2>{title}</h2>
    <ul>
      {items.map((item) => (
        <li key={item.to}><Link to={item.to}>{item.name}</Link></li>
      ))}
    </ul>
  </div>
);

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__grid">
        <div className="foot__first">
          <Logo />
          <p>A demonstration restaurant. Nothing is cooked, sent or paid.</p>
        </div>
        <List title="Site" items={project} />
        <List title="Menu" items={menuGroups.flatMap((group) => group.items)} />
        <List title="Guides" items={guideItems} />
      </div>
      <div className="wrap foot__end">
        <SupportLinks />
        <p>
          Made by <a href="https://dawidolko.pl">Dawid Olko</a>.{" "}
          <a href="https://github.com/dawidolko/Kebab-Project-React">Source code on GitHub</a>, MIT licence.
        </p>
      </div>
    </footer>
  );
}
