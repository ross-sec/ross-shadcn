# Ross CSS — shadcn Set · Forge Glass

A lava-on-obsidian design system where **the accent is a material, not just a color**. Flat 2D
components simulate cast volcanic glass (backdrop-blur, refraction edge, inner ember glow,
chromatic fringe); the `Glass/*` components render real refraction in React Three Fiber. One
material read across the whole set — the flat Badge is the same substance as the WebGL Glass Card.

## Setup
No provider, no build step. Import the stylesheet once and add `forge-root` to your root element:

```jsx
import "./styles.css";
<body className="forge-root"> … </body>
```

Tokens (`var(--…)`) are global after the import. Glass classes need a dark surface behind them —
always build on the obsidian ground.

## Styling idiom
Semantic component classes (`forge-*`) + `var(--*)` tokens. **Not Tailwind.** Do layout with your
own flex/grid + spacing tokens. Never invent class names; never use raw hex. Full family table and
token list: see the conventions section prepended above, or read `styles.css` directly.

## Components

**Foundations** — Colors · Typography · GlassMaterial · Elevation · Motion
**Glass (3D · R3F)** — HyperspeedHero · GlassCard · GlassBadge · GlassToggle · GlassPanel
**Actions** — Button
**Display** — Badge · Card · Separator
**Forms** — Input · Textarea · Label · Select
**Navigation** — Tabs · NavigationMenu · Sheet

Each lives at `components/<Group>/<Name>/` with a preview card (`.html`), copy-paste source
(`.jsx`), types (`.d.ts`), and a design-agent usage doc (`.prompt.md`).

## Sources of truth
- `styles.css` — every token and class.
- `tokens/tokens.json` — machine-readable tokens.
- `guidelines/forge-glass.html` — the design-language overview.

## Fonts
Archivo (display) · Inter (body) · JetBrains Mono (instrumentation), loaded via `@import` at the
top of `styles.css`. Self-host into `fonts/` if the renderer blocks remote font imports.
