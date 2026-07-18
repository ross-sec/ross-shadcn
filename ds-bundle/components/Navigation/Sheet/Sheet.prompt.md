# Sheet — Forge Glass / Navigation

An edge-docked side drawer cast in glass, sliding over a dimmed obsidian
backdrop. Use for mobile nav, filters, settings panels, or any temporary
side surface.

## Variants
- **side**: `left` | `right` (default `right`) — which edge the panel docks to.

## Exact classNames (the truth lives in `../../../styles.css`)
The panel and its slots use ONLY these contract classes:

- `forge-sheet` — the glass panel surface (blur, refraction edge, elevation).
- `forge-eyebrow` / `forge-eyebrow--muted` — mono caption above the heading.
- `forge-h3` — the drawer heading.
- `forge-divider` — hairline separating heading from nav.
- `forge-nav__link` + `forge-nav__link--active` — the column of links.
- `forge-btn forge-btn--primary` — the footer action.
- Tokens for layout/backdrop: `--bg-deep`, `--radius-xl`, `--border`.

Backdrop dimming and edge docking are inline layout CSS (`position`, `inset`,
`width`) — never invent a class for them.

## Where the truth lives
All tokens and `forge-*` classes are defined in `../../../styles.css`. Do not
introduce class names or hex colors that are not in that file.

## Example
```jsx
<Sheet open={open} side="right" onClose={() => setOpen(false)}>
  <p className="forge-eyebrow">Menu</p>
  <h2 className="forge-h3" style={{ marginTop: "0.4rem" }}>Navigate</h2>
  <hr className="forge-divider" style={{ margin: "1rem 0 0" }} />
  <nav style={{ display: "flex", flexDirection: "column", gap: "0.15rem", marginTop: "1rem" }}>
    <a className="forge-nav__link forge-nav__link--active" href="#">Overview</a>
    <a className="forge-nav__link" href="#">Components</a>
    <a className="forge-nav__link" href="#">Tokens</a>
  </nav>
  <div style={{ marginTop: "auto", paddingTop: "1.25rem" }}>
    <button className="forge-btn forge-btn--primary" style={{ width: "100%" }}>
      Get started
    </button>
  </div>
</Sheet>
```
