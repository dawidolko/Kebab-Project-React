# Changelog

What changed for the people who use the project. Versions follow [SemVer](https://semver.org).

## 2.0.3 (2026-12-26)

New pictures for shared links.

- Shared links have a new picture: the page itself above a band with the logo, the name and the address.

## 2.0.2 (2026-12-25)

The old look, polished.

- The navigation stands in one group.
- Dishes are named after what their photographs show.
- A test of the cart.

## 2.0.1 (2026-12-24)

This release describes Kebab as it is published now.

Version 2.0.0 tried a new design. The application has gone back to the look and the features it had before, and those are the ones the README and the wiki describe. The code of 2.0.0 stays available under its tag.

### What is in it

- Kebab and dessert menus built from one data file
- A cart panel with quantities and live totals, kept in a React context
- React 17 and styled-components 5, published as static files

### Links

- Live site: https://kebab.dawidolko.pl
- Documentation: https://github.com/dawidolko/Kebab-Project-React/wiki

## 2.0.0 (2026-12-24)

### Added

- Kebab builder on the home page: bread, one or two fillings, vegetables, sauces and size on a drawing that builds itself layer by layer, with the price worked out from the menu.
- A kebab can be taken apart with a name at every layer, sent as a link, saved as a picture or made at random.
- An order summary that ends in a receipt to copy or print. Nothing is sent and the page says so.
- Pages for the menu and its six dishes, four guides, a party calculator and a page about the demonstration.
- Light and dark theme.
- Drawings of every dish, made by the code of the repository.
- A share picture, a description and structured data for every page, and the search plan in `docs/seo.md`.
- Unit tests and a check of the built pages. The workflow runs them, and a failed check stops the deployment.

### Changed

- New look: beetroot and pistachio, Kanit in three weights, one header of one height, menus with pictures and a full-height menu on a phone.
- The cart opens over any page, remembers its content and takes a kebab back to the builder.
- Every page has its own chunk of script and styles.
- Plain style sheets instead of styled-components, own icons instead of react-icons.
- Node.js 22.18 or newer is needed.

### Fixed

- The uneven header and the text over a busy photograph.
- Photographs that did not show the dish they stood for, one of them with the watermark of a picture bank.

### Removed

- Stock photographs.
- `npm run publish`. The workflow publishes the site.

## 5.1 (2026-12-07)

The kebab site gets a working cart, prerendering, an installable app with support links and an accessibility panel.

### Highlights
- Working cart with item count and preview panel.
- Page prerendered; meets the shared quality standard.
- Installable PWA with support links and a navbar support menu.
- Accessibility panel, skip link, landmarks and structured data.

### Added
- Cart with item count and preview panel.
- Web app manifest, service worker, install button, support links and a navbar support menu.
- Accessibility panel; canonical URL, Open Graph tags, structured data and a sitemap.
- Font licence text and CREDITS.md.

### Changed
- The page is prerendered.
- GitHub Pages actions updated and Node bumped to 22.
- README rewritten in the shared format, with a demo.

### Fixed
- Navigation links work; skip link, landmarks and heading order added.
- react-scripts upgraded to 5.0.1 and gh-pages to 6.3 to clear critical advisories.

**Live demo:** https://kebab.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/Kebab-Project-React/compare/ver5.0...ver5.1

## 5.0 (2026-02-15)

Deployment release: a GitHub Actions deploy workflow and WebP images.

### Highlights
- GitHub Actions workflow publishes the site.
- Images converted to WebP.
- README improvements.

### Added
- GitHub Actions deploy workflow.

### Changed
- Images converted to WebP.
- README improved and its header formatting fixed.

**Live demo:** https://kebab.dawidolko.pl

**Full changelog:** https://github.com/dawidolko/Kebab-Project-React/compare/v4.0...ver5.0

## 4.0 (2025-05-28)

version 4.0

## 1.0 (2025-04-04)

version 1.0
