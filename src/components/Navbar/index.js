import React from "react";
import { Nav, NavGroup, NavIcon, Bars, NavLink } from "./Navbar";
import Cart from "../Cart";
import NavSupport from "../Support/NavSupport";

const Navbar = ({ toggle }) => {
  return (
    <header>
      <Nav aria-label="Primary">
        <NavLink href="#menu">Kebab</NavLink>
        <NavGroup>
          <Cart />
          <div className="nav-support">
            <NavSupport />
          </div>
          <NavIcon type="button" onClick={toggle}>
            <span>Menu</span>
            <Bars aria-hidden="true" />
          </NavIcon>
        </NavGroup>
      </Nav>
    </header>
  );
};

export default Navbar;
