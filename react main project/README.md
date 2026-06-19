# Amazon Clone — React + Vite

A 1:1 functional port of a vanilla HTML/CSS/JS Amazon clone into React. Same behavior, none of the original's global-variable and DOM-mutation habits.

## Running it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

Deployable as a static site (e.g. Render — see `render.yaml`).

---

## Project structure

```
src/
├── App.jsx                 — owns all app state, decides which view to render
├── index.css                — all styling (merged from style.css + product.css)
├── main.jsx                  — React entry point, mounts <App /> into the DOM
├── data/
│   └── products.js          — single source of truth for product data
└── components/
    ├── Header.jsx
    ├── CategoryNav.jsx
    ├── Slideshow.jsx
    ├── ProductCard.jsx
    ├── ProductGrid.jsx
    ├── ProductDetail.jsx
    ├── BackToTop.jsx
    └── Footer.jsx
```

---

## Block: `App.jsx` — the brain

This is where every piece of state lives. There's no Redux, no Context, no router — just `useState` hooks passed down as props, because the app is small enough that anything fancier would be over-engineering for its own sake.

State it tracks:

- `searchTerm` — current text in the search box
- `activeCategory` — which category filter is selected ("All" by default)
- `cartCount` — running total of items added to cart
- `darkMode` — boolean toggle
- `selectedId` — which product is currently open in detail view (`null` means "show the list view instead")
- `featuredSeed` — a counter that exists purely to force the featured-products shuffle to re-run when the logo is clicked

App.jsx also contains the view-switching logic: if `selectedId` is set, it renders `Header` + `ProductDetail` + `Footer`. Otherwise it renders the full storefront (`Header`, `CategoryNav`, `Slideshow`, featured section, full product grid, `BackToTop`, `Footer`). This replaces what used to be two separate HTML pages (`index.html` and `product.html`) — now it's one component tree that swaps what it shows.

---

## Block: `data/products.js` — the single source of truth

Just an exported array of 18 product objects (`id`, `name`, `price`, `image`, `category`, `description`) plus a `categories` array used to build the filter nav.

In the original vanilla version, this exact array was copy-pasted into two separate files (`script.js` and `product.js`) because the product detail page had no way to import data from the main page. Any edit to one risked drifting from the other. Now it's one file, imported wherever it's needed.

---

## Block: `Header.jsx`

Renders the logo, the search input, and the top nav (account links, cart counter, dark mode button).

Props in: `searchTerm`, `onSearchChange`, `cartCount`, `darkMode`, `onToggleDarkMode`, `onLogoClick`.

Functionality:
- Typing in the search box calls `onSearchChange`, which updates `App`'s `searchTerm` state and triggers filtering in real time (replaces the original's `input` event listener).
- Clicking the logo calls `onLogoClick`. In list view this re-shuffles the featured products; in detail view it navigates back to the list. The original used `location.reload()`, a full page refresh just to re-roll five featured cards — here it's a state update instead.
- The dark mode button swaps its own icon (🌙 / ☀️) based on the `darkMode` prop and calls `onToggleDarkMode` on click.

---

## Block: `CategoryNav.jsx`

Renders the row of category links (All, Laptops, Mobiles, etc.), pulled from the `categories` array in `data/products.js` rather than hardcoded in JSX.

Clicking a category calls `onSelectCategory`, which in `App.jsx` both sets the active category and clears the search box — matching the original's behavior where switching categories implicitly abandoned whatever you'd typed into search.

---

## Block: `Slideshow.jsx`

The five-image auto-playing carousel at the top of the storefront.

Functionality:
- Auto-advances every 5 seconds.
- Prev/next arrows and dot indicators let you jump to a specific slide manually.
- Manual navigation resets the auto-play timer, so it doesn't jump again immediately after you just clicked.

Under the hood this uses a `useEffect` that re-arms a `setTimeout` whenever the current slide index changes, and cleans up the previous timer automatically. The original implementation kept a recursive `setTimeout` in a bare module-level variable, manually calling `clearTimeout` from every click handler to avoid double-advancing — functionally similar, but relying on global mutable state instead of React's own lifecycle.

---

## Block: `ProductCard.jsx` + `ProductGrid.jsx`

`ProductCard` renders a single product tile: image, name, price, "Add to Cart" and "Buy Now" buttons. Clicking anywhere on the card (except the buttons) opens that product's detail view.

`ProductGrid` takes a list of products and renders a `ProductCard` for each one, or shows a "No results found" message if the list is empty (this replaces the original's manually toggled `#noResults` paragraph with `display: none/block`).

The "Add to Cart" and "Buy Now" buttons call `e.stopPropagation()` so clicking them doesn't also trigger the card's "open detail view" click — same reasoning as the original's `e.stopPropagation()`, just written the React way.

---

## Block: `ProductDetail.jsx`

Replaces what used to be an entirely separate page (`product.html` + `product.js`, which re-read the product array and used `URLSearchParams` to figure out which product to display from the URL's `?id=` query string).

Now it's just a component that receives the selected `product` object directly as a prop — no URL parsing, no re-fetching from a duplicated array, no risk of crashing on a malformed query string. If somehow no matching product is found, it shows a "Product not found" message with a link back, rather than the original's behavior of silently throwing when `product.name` was accessed on `undefined`.

---

## Block: `BackToTop.jsx`

Small floating button, hidden until the user scrolls down 400px, then appears and smooth-scrolls back to the top on click. Uses a `useEffect` with a scroll event listener that's properly cleaned up on unmount (the original attached this listener once globally and never removed it, which is fine for a single-page site but is exactly the kind of thing that leaks in a larger app).

---

## Block: `Footer.jsx`

Static three-column footer (company links, social links, help links) plus the copyright bar. No state, no interactivity — a direct JSX translation of the original markup.

---

## Block: `index.css`

All styling in one file, merged from the original's `style.css` (storefront) and `product.css` (detail page). Visual design was intentionally left unchanged — this was a functional port, not a redesign.

One notable change: dark mode no longer toggles a class on `document.body` via direct DOM manipulation. Instead, `App.jsx` wraps everything in a `<div className={darkMode ? "dark-mode" : ""}>`, so dark mode is driven entirely by React state rather than reaching outside the component tree to mutate the real DOM — the React-idiomatic way to do it.

---

## What's intentionally different from the original

- **No `localStorage` persistence for dark mode.** The original saved your preference and restored it on page load; this version resets to light mode on refresh. Easy to add back if wanted.
- **No React Router.** Switching between the product list and detail view is a single piece of state (`selectedId`) inside `App.jsx`, not actual URL-based routing. There's no shareable "product page" URL — refreshing the page always returns you to the storefront.
- **Stable `id` fields on products**, instead of relying on `products.indexOf(item)` to identify which product was clicked, which only worked by luck (two products with truly identical fields would have collided).
