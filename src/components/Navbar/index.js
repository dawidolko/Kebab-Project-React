import React from "react";
import { Nav, NavIcon, Bars, NavLink } from "./Navbar";
import Cart from "../Cart";
import NavSupport from "../Support/NavSupport";

const Navbar = ({ toggle }) => {
  return (
    <header>
      <Nav aria-label="Primary">
        <NavLink href="#menu">Kebab</NavLink>
        <Cart />
        <div className="nav-support">
          <NavSupport />
        </div>
        <NavIcon onClick={toggle}>
          <p>Menu</p>
          <Bars />
        </NavIcon>
      </Nav>
    </header>
  );
};

export default Navbar;
