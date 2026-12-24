/* What the header, the phone menu and the footer link to. */
import { guides } from "../../content/guides.js";
import { desserts, kebabs } from "../../data/menu.js";
import { formatPrice } from "../../lib/money.js";

const dishItem = (dish) => ({
  to: `/menu/${dish.slug}/`,
  name: dish.name,
  line: formatPrice(dish.price),
  picture: `/drawings/${dish.slug}.svg`,
  tile: dish.tile,
});

export const menuGroups = [
  { title: "Kebabs", items: kebabs.map(dishItem) },
  { title: "Desserts", items: desserts.map(dishItem) },
];

export const partyItem = {
  to: "/party-calculator/",
  name: "Kebab for a party",
  line: "How many of each, and what it costs",
  picture: "/drawings/about.svg",
  tile: "green",
};

export const guideItems = guides.map((guide) => ({
  to: `/guides/${guide.slug}/`,
  name: guide.name,
  line: guide.short,
  picture: `/drawings/${guide.slug}.svg`,
  tile: guide.tile,
}));
