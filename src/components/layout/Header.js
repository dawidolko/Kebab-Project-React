/*
 * The header: one row on every width. Menu and Guides open wide panels with pictures, the
 * rest are plain links, and the cart is the one strong button.
 */
import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext.js";
import { formatPrice } from "../../lib/money.js";
import { openAccessibility } from "../../lib/shared.js";
import NavSupport from "../Support/NavSupport.js";
import { IconButton } from "../ui/Button.js";
import Icon from "../ui/Icon.js";
import Logo from "./Logo.js";
import MobileMenu from "./MobileMenu.js";
import { guideItems, menuGroups } from "./navigation.js";
import ThemeButton from "./ThemeButton.js";

export function PanelItem({ item }) {
  return (
    <Link to={item.to} className="panel-item">
      <span className={`panel-item__picture tile-${item.tile}`}>
        <img src={item.picture} alt="" width="64" height="64" loading="lazy" />
      </span>
      <span>
        <b>{item.name}</b>
        <small>{item.line}</small>
      </span>
    </Link>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const { count, total, open } = useCart();
  const [panel, setPanel] = useState(null);
  const [phone, setPhone] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef(null);
  const buttons = useRef({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setPanel(null);
    setPhone(false);
  }, [pathname]);

  useEffect(() => {
    if (!panel) return undefined;
    const outside = (event) => {
      if (!bar.current.contains(event.target)) setPanel(null);
    };
    const escape = (event) => {
      if (event.key !== "Escape") return;
      setPanel(null);
      buttons.current[panel].focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [panel]);

  const opener = (id, name, path) => (
    <button type="button" className="nav__link" ref={(node) => { buttons.current[id] = node; }} aria-expanded={panel === id}
      aria-controls={`panel-${id}`} data-here={pathname.startsWith(path) || undefined} onClick={() => setPanel(panel === id ? null : id)}>
      {name}
      <Icon name="down" size={18} />
    </button>
  );

  return (
    <header className="bar" data-scrolled={scrolled || panel ? true : undefined} ref={bar}>
      <div className="wrap bar__row">
        <Logo />
        <nav className="nav" aria-label="Main">
          <NavLink exact to="/" className="nav__link">Build a kebab</NavLink>
          {opener("menu", "Menu", "/menu/")}
          <NavLink to="/party-calculator/" className="nav__link">Party calculator</NavLink>
          {opener("guides", "Guides", "/guides/")}
          <NavLink to="/about/" className="nav__link">About</NavLink>
        </nav>
        <div className="bar__tools">
          <div className="bar__wide">
            <NavSupport />
            <IconButton icon="person" label="Accessibility" data-open-accessibility="" onClick={openAccessibility} />
            <ThemeButton />
          </div>
          <button type="button" className="btn btn--main btn--m cart-btn" data-full={count > 0 || undefined} onClick={open} aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}, ${formatPrice(total)}`}>
            <Icon name="cart" />
            <span className="cart-btn__sum">{count ? formatPrice(total) : "Cart"}</span>
            {count > 0 && <span className="cart-btn__count">{count}</span>}
          </button>
          <IconButton icon="menu" label="Open the menu" tip={false} className="bar__phone" onClick={() => setPhone(true)} />
        </div>
      </div>

      <div className="panel" id="panel-menu" hidden={panel !== "menu"}>
        <div className="wrap panel__grid panel__grid--menu">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <p className="panel__title">{group.title}</p>
              {group.items.map((item) => <PanelItem key={item.to} item={item} />)}
            </div>
          ))}
          <div className="panel__aside">
            <p>Prices for every size stand side by side on the menu page.</p>
            <Link to="/menu/" className="btn btn--line btn--m"><span>Whole menu</span></Link>
          </div>
        </div>
      </div>
      <div className="panel" id="panel-guides" hidden={panel !== "guides"}>
        <div className="wrap panel__grid panel__grid--guides">
          <div className="panel__pair">
            {guideItems.map((item) => <PanelItem key={item.to} item={item} />)}
          </div>
          <div className="panel__aside">
            <p>Short reads, each with a table and a kebab to open in the builder.</p>
            <Link to="/guides/" className="btn btn--line btn--m"><span>All guides</span></Link>
          </div>
        </div>
      </div>
      <MobileMenu open={phone} onClose={() => setPhone(false)} />
    </header>
  );
}
