/*
 * Start of the application. Every address already arrives as finished HTML, so the code of
 * that page is loaded first and React then takes over the markup instead of replacing it.
 */
import React from "react";
import ReactDOM from "react-dom";
import App from "./App.js";
import { loadPage } from "./lib/pages.js";
import { findRoute } from "./routes.js";

const root = document.getElementById("root");

loadPage(findRoute(window.location.pathname).page).then((first) => {
  const app = (
    <React.StrictMode>
      <App first={first} />
    </React.StrictMode>
  );
  if (root.hasChildNodes()) ReactDOM.hydrate(app, root);
  else ReactDOM.render(app, root);
});
