# NavigationMenu

Glass pill navigation bar for the Forge Glass system. A cast-glass container holding
horizontal link items, one marked as the active route.

## Where the truth lives
All styling is defined in `../../../styles.css`. Use ONLY the classes below — do not
invent class names or hardcode hex colors.

## Classnames (2d)
- `forge-nav` — the pill container (glass fill, blur, refraction edge, full radius). Put it on a `<nav>`.
- `forge-nav__link` — each item. Put it on `<a>`. Has hover state built in.
- `forge-nav__link--active` — add to the current item. Pair with `aria-current="page"`.

Common companions (also in the contract): `forge-btn forge-btn--primary` for the CTA,
`forge-display` / `forge-h3` for a wordmark, `text-lava` for accent text, token `var(--lava-500)`
for a logo dot.

## Example
```jsx
<nav className="forge-nav" aria-label="Primary">
  <a className="forge-nav__link forge-nav__link--active" href="/" aria-current="page">Home</a>
  <a className="forge-nav__link" href="/product">Product</a>
  <a className="forge-nav__link" href="/pricing">Pricing</a>
</nav>
```

For a full top bar, flank the pill with a brand mark (a `var(--lava-500)` dot + `forge-h3`
wordmark) on the left and a `forge-btn forge-btn--primary` on the right.
