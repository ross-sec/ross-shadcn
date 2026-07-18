# Colors — Forge Glass Foundation

The palette of the Forge Glass system, exposed as CSS custom properties. Obsidian
surfaces are the ground, the lava ramp is the accent/heat, foreground is the ink,
borders are edges. **Style with the `var(--token)` — never a raw hex.**

## Token groups

- **Obsidian surfaces:** `--bg-deep`, `--bg-surface`, `--bg-card`, `--bg-elevated`
- **Lava ramp (hot → warm):** `--lava-600`, `--lava-500`, `--lava-400`, `--lava-300`, `--lava-200`, `--lava-100`
- **Foreground / ink:** `--fg-primary`, `--fg-body`, `--fg-muted`, `--fg-dim`, `--fg-on-lava`
- **Borders:** `--border`, `--border-light`, `--border-active` (aliases `--lava-500`)

## How to use

Reference tokens directly in `style`/CSS. For text color, prefer the ready-made
helper classes from the contract instead of inline styles:

- `text-fg` → `--fg-primary` (headlines)
- `text-fg-body` → `--fg-body` (paragraphs)
- `text-fg-muted` → `--fg-muted` (captions, meta)
- `text-lava` → lava gradient clip (hero words only)

Page background: put `forge-root` on `<body>` — it already paints `--bg-deep`
plus the ember radial and sets the body font/ink.

## Where the truth lives

All values are defined once in `../../../styles.css` (`:root`). That file is the
single source of truth; if a token is not there, it does not exist.

## Example

```html
<body class="forge-root">
  <section style="background:var(--bg-card); border:1px solid var(--border); padding:1.5rem; border-radius:var(--radius-lg)">
    <p class="forge-eyebrow">Heat index</p>
    <h2 class="forge-h2 text-fg">Molten <span class="text-lava">core</span></h2>
    <p class="forge-body text-fg-body">Temperature holding at nominal.</p>
    <button class="forge-btn forge-btn--primary" style="margin-top:1rem">Ignite</button>
  </section>
</body>
```
