<p align="center">
  <a href="https://kebab.dawidolko.pl/"><img src="docs/readme/banner.webp" alt="Kebab House: a chicken wrap and a lamb kebab in printed paper, drawn by the builder" width="100%"></a>
</p>

# Kebab House

> 🥙 **Build a kebab layer by layer and watch the price follow**

**Kebab House** is a demonstration restaurant website in React. Its first screen is a kebab the visitor puts together: choose the bread, one or two fillings, vegetables, sauces and the size, and every layer lands on the drawing while the price is worked out from the menu. The finished kebab goes to the cart, to a link or to a picture, and the order ends as a paper receipt on the screen.

There is no backend and no restaurant. The cart lives in `localStorage`, nothing is sent and nothing is paid, and the pages say so.

![React](https://img.shields.io/badge/React-17-61DAFB?logo=react&logoColor=black)
![React Router](https://img.shields.io/badge/React%20Router-5-CA4245?logo=reactrouter&logoColor=white)
![SVG](https://img.shields.io/badge/SVG-drawn%20in%20code-8C1D4F?logo=svg&logoColor=white)
![WCAG](https://img.shields.io/badge/WCAG%202.2-AA-16A34A?logo=accessibleicon&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-deployed-222222?logo=githubpages&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**[Live site](https://kebab.dawidolko.pl/)** · [Screenshots](#️-screenshots) · [Getting started](#-getting-started)

---

## 🎯 Key Features

- 🥙 **Kebab builder**: three breads, three fillings, six vegetables, three sauces and three sizes. Layers drop in, fly out and can be taken apart with a name beside each one
- 💵 **A price you can check**: a filling costs what its dish costs on the menu, two fillings cost the middle of both, and the sum is written out next to the total
- 🔗 **A kebab is an address**: the choices are in the query string, so a kebab can be sent to a friend, opened from a guide or saved as a picture
- 🛒 **Cart and receipt**: quantities, going back to change a kebab, an order summary, and a receipt to copy or print
- 🎉 **Party calculator**: guests and their tastes in, kebabs, cost and a shopping list for cooking at home out
- 📚 **Menu and guides**: a page for each of the six dishes and four guides about bread, sauces, meat and leftovers
- ✏️ **Drawn, not photographed**: every kebab and dish is SVG made by the code in `src/drawing`
- 🌗 **Light and dark**: both designed, with the system preference as the default
- ♿ **Accessibility**: checked with axe-core, works with a keyboard and with reduced motion, plus a panel for text size, contrast and font
- 📱 **Installable**: a PWA that opens offline after the first visit

The menu has no allergen data, so the site does not show any and says so.

---

## 🖼️ Screenshots

<p align="center">
  <img src="docs/readme/desktop.webp" alt="The builder on a desktop screen: a lamb kebab beside the lists of bread, filling, vegetables, sauces and sizes" width="74%">
  <img src="docs/readme/mobile.webp" alt="The builder on a phone" width="22%">
</p>

| Taken apart, dark theme | Cart |
| --- | --- |
| ![Layers of a wrap apart from each other, each with its name](docs/screenshots/builder-dark.webp) | ![The cart open over the builder with one wrap in it](docs/screenshots/cart.webp) |
| **Menu** | **Page of a dish** |
| ![Three kebabs with their prices](docs/screenshots/menu.webp) | ![Falafel plate with its ingredients and sizes](docs/screenshots/dish.webp) |
| **Party calculator** | **Guide** |
| ![Sliders for guests and tastes beside the list of kebabs](docs/screenshots/party.webp) | ![Table of sauces and a recipe](docs/screenshots/guide.webp) |

| Menu on a phone | Cart on a phone | Receipt, dark theme |
| --- | --- | --- |
| ![First dish of the menu](docs/screenshots/phone-menu.webp) | ![The cart fills the screen](docs/screenshots/phone-cart.webp) | ![Paper receipt of the finished order](docs/screenshots/phone-receipt.webp) |

---

## 🎬 Demo

<p align="center">
  <img src="docs/readme/demo.webp" alt="A kebab built from the bread to the cart" width="80%">
</p>

---

## 🧩 How It Works

| Part | What it does | Where |
| --- | --- | --- |
| **Menu and ingredients** | Dishes, prices, sizes and what can go in a kebab | `src/data` |
| **Rules** | Price, name and address of a kebab, cart, party maths. Plain functions with tests beside them | `src/lib` |
| **Drawing** | Breads, fillings and dishes as SVG strings. The same input always gives the same picture | `src/drawing` |
| **Builder** | The stage that moves the layers and the lists of choices | `src/components/builder` |
| **Routes** | One table of addresses, titles, descriptions and structured data | `src/routes.js` |
| **Prerender** | Writes every page as HTML after the build, with the sitemap and the share pictures | `scripts/prerender.mjs` |

React takes over the finished HTML in the browser. Each page has its own chunk of script and styles, so the builder is not downloaded by the guides.

---

## 🛠️ Technology Stack

| Technology | Version | Role |
| --- | --- | --- |
| **React** | 17 | Components, `useReducer` and context for the cart |
| **React Router** | 5 | Routing in the browser |
| **Create React App** | 5 | Development server, build and Jest |
| **CSS** | | Custom properties and plain style sheets in `src/styles` |
| **Playwright Core** | 1 | Prerendering and pictures, in development only |

---

## 🚀 Getting Started

You need Node.js 22.18 or newer. The build draws every page in a headless Chrome, which is found on its own or through `CHROME_PATH`.

```bash
git clone https://github.com/dawidolko/Kebab-Project-React.git
cd Kebab-Project-React
npm install
npm start
```

| Command | What it does |
| --- | --- |
| `npm start` | Development server at http://localhost:3000 |
| `npm run build` | Production build and prerendered pages in `build/` |
| `OG_IMAGES=1 npm run build` | The same, and draws the share pictures again |
| `npm run drawings` | Writes the SVG files of `public/drawings` |
| `npm run pictures` | Takes the pictures of this README from a served build |
| `npm run lint` and `npm test` | Linter and unit tests |
| `npm run check:build` | Titles, links, headings, structured data, sitemap and pictures of the built pages |
| `npm run verify` | All checks in one go |

A push to `main` runs the same checks and publishes to GitHub Pages only when they pass.

---

## ♿ Accessibility

The pages aim at WCAG 2.2 AA. The builder is made of ordinary radio buttons and toggle buttons, the drawing has a text description that follows the choices, and the price is announced when it changes. With reduced motion the layers appear without moving.

An accessibility panel in the header changes text size, contrast, font and motion, and remembers the choice on the device. It sits on top of the markup and does not replace accessible markup.

---

## 📁 Project Structure

```
Kebab-Project-React/
├── docs/                # search plan and pictures
├── public/              # drawings, share pictures, fonts, service worker
├── scripts/             # drawings, prerender, README pictures
├── src/
│   ├── components/      # ui, layout, builder, menu, Support
│   ├── content/         # texts of dishes and guides
│   ├── context/         # the cart
│   ├── data/            # menu and ingredients
│   ├── drawing/         # the SVG engine
│   ├── lib/             # price, cart, party and address rules
│   ├── pages/
│   ├── styles/
│   └── routes.js
└── tests/               # check of the built pages
```

---

## 📄 License

MIT © [Dawid Olko](https://dawidolko.pl) Fonts and other third-party material keep their own licences, listed in [CREDITS.md](CREDITS.md).

---

## 👨‍💻 Author

**Dawid Olko** · Fullstack / AI Developer

[Portfolio](https://olkodawid.dawidolko.pl) · [CV](https://cv.dawidolko.pl) · [LinkedIn](https://www.linkedin.com/in/dawidolko/) · [GitHub](https://github.com/dawidolko)
