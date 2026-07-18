# HyperspeedHero

**Group:** Glass · **Kind:** 3d

Full-bleed hero section rendered over a WebGL light-tunnel. The `.jsx` is the
real component: forge-classed glass content mounted above a `background` slot
that in production holds the **ported Hyperspeed engine** (three.js +
postprocessing, as a React Three Fiber canvas) — lava rails converging to a
molten vanishing point, behind the content with `pointer-events: none` and a
`prefers-reduced-motion` static fallback.

WebGL can't run in the static preview card, so **HyperspeedHero.html** shows a
convincing **CSS-glass** representation of the same stage (radial ember glow +
perspective-converging lava lines). The `.jsx` is the component you ship.

## Variants / states

- **Default** — live tunnel behind content.
- **Static fallback** — reduced-motion / no-canvas: single ember-glow frame.

## Exact classes to use (from the contract)

Content is composed only from these:

- Type: `forge-eyebrow`, `forge-eyebrow--muted`, `forge-display`, `forge-body`, `text-lava`
- Badges: `forge-badge`, `forge-badge__dot`, `forge-badge--muted`, `forge-badge--glass`
- Buttons: `forge-btn`, `forge-btn--primary`, `forge-btn--glass`, `forge-btn--lg`
- Seams: `forge-vein`, `forge-divider`
- Tokens: `var(--bg-deep)`, `var(--border)`, `var(--radius-2xl)`, `var(--lava-400)`, `var(--lava-500)`

## Props (`.jsx` / `.d.ts`)

`eyebrow`, `title`, `titleAccent`, `subtitle`, `status`, `cornerLabel`,
`primaryCta` `{label, href}`, `secondaryCta` `{label, href}`, `background`
(the R3F canvas node — omit for the static glow fallback).

## Where the truth lives

All classes and tokens are defined in **`../../../styles.css`**. Do not invent
class names or use raw hex — style only with what that file exports.

## Example

```jsx
import HyperspeedHero from "./HyperspeedHero";
import HyperspeedBackground from "./HyperspeedBackground"; // your R3F canvas

<HyperspeedHero
  eyebrow="R&D Lab"
  title="Warp"
  titleAccent="forward"
  subtitle="A ported Hyperspeed tunnel rendered in real time."
  status="Engine online"
  cornerLabel="WebGL · R3F"
  primaryCta={{ label: "Launch demo", href: "/demo" }}
  secondaryCta={{ label: "View source", href: "/src" }}
  background={<HyperspeedBackground />}
/>
```
