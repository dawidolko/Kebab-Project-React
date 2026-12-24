# AGENTS.md

Guide for agents working on the Kebab House site. Add a section per area as conventions
emerge — do not pad sections with content that is not established yet.

## What this project is

A demonstration restaurant website built with React 17 and plain CSS: a kebab
builder on a drawn kebab, a menu, a cart that ends in a receipt, guides and a party
calculator. There is no backend and no real restaurant.

Read [README.md](README.md) first — it documents the architecture and the
commands used day to day.

## Language

**UI copy and code comments are English.** Labels, buttons, validation messages,
page titles, empty states and error text are all English. User-supplied data is
rendered exactly as entered and never normalised.

## Comments

Comments explain **why**, not what. The code already says what it does.

- Use multi-line block comments for anything that needs explaining; avoid
  trailing one-line comments tacked onto the end of a statement.
- A comment that restates the code is deleted rather than reworded.
- Document the constraint, the trade-off or the failure mode that made the code
  look the way it does — that is the part a reader cannot recover from the code.

## Accessibility

Non-negotiable, and cheap if you keep to the existing components:

- Never remove the global `:focus-visible` outline.
- Decorative icons are `aria-hidden="true"`; a meaningful icon gets a
  visually-hidden text equivalent.
- One `<h1>` per page and no skipped heading levels.
- Every page has `<header>`, `<nav>`, `<main id="main-content">` and `<footer>`,
  with a skip link as the first focusable element.
- Every form control has an associated label; errors use `role="alert"`.
- Honour `prefers-reduced-motion`.

## Content

- The restaurant is invented and the pages say so. Never add reviews, addresses,
  phone numbers or `Restaurant` structured data.
- Prices come only from `src/data/menu.js`. A filling costs what its dish costs.
- The menu has no allergen data. Do not guess any.

## Code that runs in two places

`src/data`, `src/lib`, `src/content`, `src/drawing` and `src/routes.js` are imported by
the application and by Node scripts, so their imports carry the `.js` extension and
nothing in them touches `window` while loading.

## Drawings

- Kebabs and dishes are SVG made in `src/drawing`. No photographs.
- Randomness comes from a seeded generator, so the same kebab always looks the same.
- After a change run `npm run drawings` and commit `public/drawings`, and
  `OG_IMAGES=1 npm run build` when the share pictures change. The build check fails
  when the files are out of date.

## Search

`docs/seo.md` holds the plan. A new page is one entry in `src/routes.js` and needs a
share picture in `public/og`.

## Quality gates

`npm run verify` runs lint, unit tests, build and the check of the built pages, the
same gates the workflow enforces.

## Before finishing

- [ ] `npm run verify` passes.
- [ ] The axe-core audit reports no new violations.
- [ ] Keyboard focus is visible on every interactive element.
- [ ] No secrets committed.
- [ ] Copy is English.
