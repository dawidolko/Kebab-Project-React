/*
 * The shell around every page. Pages are separate files, loaded when they are needed, and
 * the old page stays on the screen until the next one is ready.
 */
import React, { useEffect, useRef, useState } from "react";
import { BrowserRouter, useHistory, useLocation } from "react-router-dom";
import CartDrawer from "./components/layout/CartDrawer.js";
import Footer from "./components/layout/Footer.js";
import Header from "./components/layout/Header.js";
import { ToastProvider } from "./components/ui/Toast.js";
import { CartProvider } from "./context/CartContext.js";
import { loadPage } from "./lib/pages.js";
import { returnFocusFromPanel } from "./lib/shared.js";
import { findRoute, fullTitle } from "./routes.js";
import "./styles/base.css";
import "./styles/controls.css";
import "./styles/layout.css";
import "./styles/pages.css";

function Shown({ first }) {
  const { pathname, key } = useLocation();
  const history = useHistory();
  const [shown, setShown] = useState({ route: findRoute(pathname), Page: first });
  const main = useRef(null);
  const arrived = useRef(false);

  useEffect(() => {
    const route = findRoute(pathname);
    if (route === shown.route) return undefined;
    let current = true;
    loadPage(route.page)
      .then((Page) => current && setShown({ route, Page }))
      /* A new version may have replaced the file. Loading the address again gets it. */
      .catch(() => window.location.assign(pathname));
    return () => {
      current = false;
    };
  }, [pathname, shown.route]);

  useEffect(() => {
    document.title = fullTitle(shown.route);
    if (!arrived.current) {
      arrived.current = true;
      return;
    }
    /* Going back keeps the place on the page that the browser remembers. */
    if (history.action !== "POP") window.scrollTo(0, 0);
    main.current.querySelector("h1")?.focus({ preventScroll: true });
  }, [shown.route, key, history]);

  const { Page, route } = shown;
  return (
    <main id="main" ref={main} tabIndex={-1} data-page={route.page}>
      <Page slug={route.slug} />
    </main>
  );
}

export default function App({ first }) {
  useEffect(returnFocusFromPanel, []);
  const skip = (event) => {
    event.preventDefault();
    const main = document.getElementById("main");
    main.focus();
    main.scrollIntoView();
  };
  return (
    <BrowserRouter>
      <CartProvider>
        <ToastProvider>
          <a className="skip" href="#main" onClick={skip}>Skip to the content</a>
          <Header />
          <Shown first={first} />
          <Footer />
          <CartDrawer />
        </ToastProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
