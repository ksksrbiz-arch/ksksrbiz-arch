# Studio Supply — frontend work sample

A small **independent AI-assisted 1Commerce demo** prepared as a technical discussion sample, not a real client site, not a Shopify/Liquid implementation, and not evidence of a production payment integration. Fictional products and prices; no network requests, collection of personal information, payments or backend.

## Run

Serve this directory with `python3 -m http.server 8000`, then open http://localhost:8000 (ES modules require HTTP). Run the pure domain unit tests with `node --test cart.test.mjs` (Node.js 18+). No dependency installation required.

## Architecture / review pointers

- `styles.css`: BEM-style block/element/modifier names, responsive product grid, tokens, focus-visible and reduced-motion behavior.
- `cart.mjs`: modular ECMAScript domain functions. Validates stored cart data, uses integer cents, keeps state changes immutable and separates cart logic from DOM.
- `index.html`: native reusable HTML templates for product cards and order lines, semantic labels, and live status.
- `app.mjs`: DOM binding and event delegation, rendering from state, local persistence, keyboard-focus restoration after cart changes, and textContent rather than injecting HTML.
- `cart.test.mjs`: Node's built-in test runner covers normalization, quantity bounds, arithmetic, invalid data, removal and persistence failure.

## Scope / tradeoffs

This is a frontend implementation exercise. Prices and availability are fictional. In a real storefront, authoritative prices, inventory and checkout validation must run server-side, and accessibility/browser testing and the agency's code standards should be reviewed. The sample was produced with AI assistance; Keith should review and be able to explain the implementation during any technical evaluation.
