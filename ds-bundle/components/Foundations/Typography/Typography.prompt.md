# Typography — Forge Glass Foundation

Type foundation for the Forge Glass system. Not a component — a set of utility
classes you apply directly to text elements. Three families: **Archivo** (display/
headings), **Inter** (body/UI), **JetBrains Mono** (instrumentation: specs, versions,
metrics).

## Classes (apply directly to the element)

| Class | Use | Family |
|-------|-----|--------|
| `forge-display` | Hero / page title | Archivo 900 |
| `forge-h1` | Top heading | Archivo 800 |
| `forge-h2` | Section heading | Archivo 700 |
| `forge-h3` | Sub-heading / card title | Archivo 600 |
| `forge-body` | Paragraph / UI copy | Inter 400 |
| `forge-small` | Caption / secondary meta | Inter |
| `forge-eyebrow` | Uppercase mono label | JetBrains Mono |
| `forge-eyebrow--muted` | Quieter eyebrow (compose with `forge-eyebrow`) | — |
| `forge-mono` | Inline data / readouts | JetBrains Mono |

### Color helpers (compose onto any text)
`text-lava` (accent gradient clip) · `text-fg` · `text-fg-body` · `text-fg-muted`

### Scale tokens
`--text-display` `--text-h1` `--text-h2` `--text-h3` `--text-body` `--text-sm`
`--text-xs` `--text-label`. Family tokens: `--font-display` `--font-body` `--font-mono`.

## Rules
- Mono (`forge-eyebrow`, `forge-mono`) is instrumentation — use only where data or
  order is real (specs, versions, metrics), not decoration.
- `text-lava` clips a gradient into text; put it on a heading with a solid fallback color.
- Page/preview root needs `class="forge-root"` for the obsidian ground.

## Where the truth lives
`../../../styles.css` — the only source. Every class/token above is defined there.
Never invent names or use raw hex; if it's not in that file, it doesn't exist.

## Example
```html
<body class="forge-root">
  <p class="forge-eyebrow">Foundations · Type</p>
  <h1 class="forge-display">Forge <span class="text-lava">Glass</span></h1>
  <p class="forge-body">Lava-on-obsidian, where the accent is a material.</p>
  <p class="forge-mono text-fg-muted">v2.4.0 · 16px blur</p>
</body>
```
