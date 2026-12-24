/* One file per page, so a guide never loads the builder. */
const files = {
  home: () => import('../pages/Home.js'),
  menu: () => import('../pages/Menu.js'),
  dish: () => import('../pages/Dish.js'),
  party: () => import('../pages/Party.js'),
  guides: () => import('../pages/Guides.js'),
  guide: () => import('../pages/Guide.js'),
  about: () => import('../pages/About.js'),
  checkout: () => import('../pages/Checkout.js'),
  missing: () => import('../pages/Missing.js'),
};

export const loadPage = (name) => files[name]().then((file) => file.default);
