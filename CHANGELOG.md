# Changelog

## 2.0.0 - 2026-12-24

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
