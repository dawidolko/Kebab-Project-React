# Search plan

One page answers one intent. The title and description of every page live in `src/routes.js`, and `tests/build-check.mjs` fails the build when a title reaches 60 characters, a description passes 155, or a page misses its single `h1`, canonical address or share picture.

The phrases come from reading how people word these questions, not from a paid keyword tool, so they carry no volumes. Search Console should decide the next changes.

## Rules

- The phrase comes first in the title and in the `h1`. The restaurant name is added at the end.
- The restaurant does not exist. There is no `Restaurant`, `LocalBusiness`, `Product`, `Offer`, rating or address data, and the pages say that nothing is cooked, sent or paid.
- Structured data repeats only what a visitor can read: `WebSite` and `WebApplication` on the home page, `WebApplication` on the calculator, `Article` on guides, `FAQPage` where questions are shown, `BreadcrumbList` below the home page.
- Allergens are not listed, because the menu data has none and guessing them would be dangerous.
- Every indexed page is written as HTML at build time with its own 1200 x 630 picture made from its drawings (`OG_IMAGES=1 npm run build`).
- The sitemap, the prerendered pages and the pictures come from `src/routes.js`. Change `updated` when the content changes.
- The order page and the 404 page are `noindex` and stay out of the sitemap.
- A dish links to the guide about its bread or sauce and to the builder with the dish already made, a guide to the builder with its example, the calculator to the menu.
- `robots.txt` lets everyone in and `llms.txt` describes the site in plain text.

## Pages

| Address | Intent | Phrases | Title | Description |
| --- | --- | --- | --- | --- |
| `/` | Make something, order | build your own kebab, kebab builder, custom kebab, what goes in a kebab | Build Your Own Kebab, Layer by Layer | Choose the bread, the filling, vegetables and sauces, watch every layer land and see the price change. A demonstration restaurant, nothing is ordered. |
| `/menu/` | See dishes and prices | kebab menu, kebab prices, kebab sizes | Kebab Menu with Prices for Every Size | Three kebabs and three desserts with prices for every size: lamb, chicken and falafel, baklava, rice pudding and date cake. Compare them in one table. |
| `/menu/classic-lamb-kebab/` | Know a dish | lamb kebab, lamb kebab in flatbread, what is in a lamb kebab | Classic Lamb Kebab with Garlic Sauce | Lamb in soft flatbread with lettuce, tomato, onion and garlic sauce for $12.99. See every layer, change it in the builder and pick a size. |
| `/menu/chicken-kebab-wrap/` | Know a dish | chicken kebab wrap, chicken kebab with yogurt sauce | Chicken Kebab Wrap with Spicy Yogurt | Grilled chicken, crisp vegetables and spicy yogurt sauce in a warm wrap for $11.49. Look inside, change the filling and add it to the cart. |
| `/menu/falafel-plate/` | Know a dish | falafel plate, falafel with hummus, is falafel vegetarian | Falafel Plate with Hummus and Warm Pita | Crispy falafel with hummus, salad, pickles and warm pita for $10.99. What falafel is made of, how to eat the plate and how to have it in bread. |
| `/menu/baklava/` | Know a dish | baklava, what is baklava made of, how to serve baklava | Baklava Delight with Nuts and Honey Syrup | Thin sheets of phyllo, chopped nuts and honey syrup for $5.99. How baklava gets its layers, how to serve it and what to drink with it. |
| `/menu/rice-pudding/` | Know a dish | turkish rice pudding, sutlac, rice pudding with cinnamon | Creamy Turkish Rice Pudding with Cinnamon | Turkish-style rice pudding with cinnamon and vanilla for $4.99. What sütlaç is, why it is stirred for so long and how to eat it. |
| `/menu/sticky-date-cake/` | Know a dish | sticky date cake, date cake with caramel sauce | Sticky Date Cake with Caramel and Walnuts | Moist date cake with caramel sauce and crushed walnuts for $6.49. Why dates keep a cake soft, and how it differs from sticky toffee pudding. |
| `/party-calculator/` | Work out a quantity | how much kebab per person, kebab for a party, how much meat for 20 people | How Much Kebab per Person? Party Calculator | Set the number of guests and what they eat. The calculator splits lamb, chicken and falafel, counts the cost and lists the raw meat for cooking at home. |
| `/guides/` | Find a guide | kebab guide, types of kebab bread and sauce | Kebab Guides: Bread, Sauces, Meat, Leftovers | Four short guides about kebab: döner, shawarma and gyros compared, sauces and what they suit, pita or wrap, and reheating without soggy bread. |
| `/guides/doner-shawarma-gyros/` | Compare | doner vs shawarma, shawarma vs gyros, difference between doner and gyros | Döner, Shawarma and Gyros: the Difference | All three are meat from a turning upright spit. Compare the meat, the seasoning, the bread and the sauce of döner, shawarma and gyros in one table. |
| `/guides/kebab-sauces/` | Learn, cook | kebab sauce, garlic sauce for kebab, spicy yogurt sauce | Kebab Sauces: Garlic, Spicy Yogurt, Hummus | What each kebab sauce is made of, which filling it suits and how to make garlic yogurt sauce at home, with a table of pairings. |
| `/guides/pita-flatbread-or-wrap/` | Compare | pita vs wrap, kebab bread, flatbread for kebab | Pita, Flatbread or Wrap: Bread for a Kebab | Pita, flatbread and wrap compared for kebab: how much they hold, how they are folded, what leaks and which one to choose for eating on the go. |
| `/guides/reheat-a-kebab/` | Solve a problem | how to reheat a kebab, reheat doner meat, leftover kebab | How to Reheat a Kebab Without Soggy Bread | Reheat leftover kebab in a pan, an oven or a microwave: times, temperatures, how long it keeps in the fridge and why the salad comes out first. |
| `/about/` | Check who is behind it | kebab house demo, react restaurant website example | About This Demonstration Restaurant | What on this site is invented and what is real, how the kebab is drawn in code, where your data stays and who made it. |
