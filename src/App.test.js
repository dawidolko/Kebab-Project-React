/* The way of a visitor: build a kebab, put it in the cart, finish the order. */
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import App from "./App.js";
import Home from "./pages/Home.js";
import { findRoute, fullTitle, routes } from "./routes.js";

const start = () => render(<App first={Home} />);

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, "", "/");
});

test("changing the kebab changes its name and price", () => {
  start();
  const builder = screen.getByRole("region", { name: "Kebab builder" });
  expect(within(builder).getByRole("img", { name: /Regular kebab in flatbread/ })).toBeInTheDocument();
  fireEvent.click(within(builder).getByRole("button", { name: "Chicken" }));
  fireEvent.click(within(builder).getByRole("radio", { name: /Large/ }));
  expect(within(builder).getByRole("img", { name: /Large kebab in flatbread with .*lamb, chicken/ })).toBeInTheDocument();
  expect(within(builder).getByText("Lamb and chicken in flatbread")).toBeInTheDocument();
  expect(within(builder).getAllByText("$18.36").length).toBeGreaterThan(0);
});

test("an address opens its kebab", () => {
  window.history.replaceState(null, "", "/?bread=wrap&size=small&in=falafel,hummus");
  start();
  expect(screen.getByRole("img", { name: "Small kebab in a wrap with falafel, hummus" })).toBeInTheDocument();
});

test("from the builder to the receipt", async () => {
  start();
  fireEvent.click(screen.getByRole("button", { name: "Add to cart" }));
  expect(JSON.parse(window.localStorage.getItem("kebab-cart-v1"))).toEqual([{ slug: "classic-lamb-kebab", size: "regular", qty: 1 }]);

  fireEvent.click(screen.getByRole("link", { name: "Look over the order" }));
  await screen.findByRole("heading", { level: 1, name: "Your order" });
  fireEvent.click(screen.getByRole("button", { name: "Finish the order" }));
  expect(screen.getByRole("alert")).toHaveTextContent("Write a name");

  fireEvent.change(screen.getByLabelText("Name to call out"), { target: { value: "Ada" } });
  fireEvent.click(screen.getByRole("button", { name: "Finish the order" }));
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("That is your order, Ada");
  await waitFor(() => expect(window.localStorage.getItem("kebab-cart-v1")).toBe("[]"));
});

test("titles and descriptions fit a search result and are never the same", () => {
  const titles = routes.map(fullTitle);
  expect(new Set(titles).size).toBe(titles.length);
  expect(new Set(routes.map((route) => route.description)).size).toBe(routes.length);
  routes.forEach((route) => {
    expect(fullTitle(route).length).toBeLessThan(60);
    expect(route.description.length).toBeLessThan(155);
  });
});

test("an unknown address leads to the page that says so", () => {
  expect(findRoute("/pizza/").page).toBe("missing");
  expect(findRoute("/menu").path).toBe("/menu/");
});
