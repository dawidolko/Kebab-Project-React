/* The menu on a phone: the whole screen, large rows in groups. */
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { openAccessibility } from "../../lib/shared.js";
import { NavSupportMenu } from "../Support/NavSupport.js";
import Dialog from "../ui/Dialog.js";
import Icon from "../ui/Icon.js";
import { guideItems, menuGroups } from "./navigation.js";
import ThemeButton from "./ThemeButton.js";

const Row = ({ item }) => (
  <Link to={item.to} className="sheet-row">
    <span className={`panel-item__picture tile-${item.tile}`}>
      <img src={item.picture} alt="" width="52" height="52" loading="lazy" />
    </span>
    <span>{item.name}</span>
    <Icon name="right" />
  </Link>
);

export default function MobileMenu({ open, onClose }) {
  /* A link to the page already shown changes no address, so any link closes the menu. */
  const closeOnLink = (event) => {
    if (event.target.closest("a")) onClose();
  };
  return (
    <Dialog open={open} onClose={onClose} title="Menu" side="full">
      {open && (
        <div onClick={closeOnLink}>
          <nav aria-label="Main, phone">
            <NavLink exact to="/" className="sheet-row sheet-row--big">Build a kebab</NavLink>
            <NavLink exact to="/menu/" className="sheet-row sheet-row--big">Menu with prices</NavLink>
            <NavLink to="/party-calculator/" className="sheet-row sheet-row--big">Party calculator</NavLink>
            <NavLink to="/about/" className="sheet-row sheet-row--big">About</NavLink>
            {menuGroups.map((group) => (
              <div key={group.title} className="sheet-group">
                <p className="panel__title">{group.title}</p>
                {group.items.map((item) => <Row key={item.to} item={item} />)}
              </div>
            ))}
            <div className="sheet-group">
              <p className="panel__title">Guides</p>
              {guideItems.map((item) => <Row key={item.to} item={item} />)}
            </div>
          </nav>
          <div className="sheet-group">
            <p className="panel__title">Look and reading</p>
            <ThemeButton wide />
            <button type="button" className="row-btn" onClick={() => { onClose(); openAccessibility(); }}>
              <Icon name="person" />
              <span>Accessibility</span>
            </button>
          </div>
          <div className="sheet-group"><NavSupportMenu /></div>
        </div>
      )}
    </Dialog>
  );
}
