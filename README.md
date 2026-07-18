<img src="assets/readme-page.png" alt="Ross CSS — a lava-on-obsidian shadcn component registry" width="100%" />

<p align="center">
  <img src="https://img.shields.io/badge/registry-v0.1.0-FF4D00?style=flat-square&labelColor=0C0806" alt="registry v0.1.0" />
  <img src="https://img.shields.io/badge/components-59%20%2B%201%20hook-FF7A00?style=flat-square&labelColor=0C0806" alt="59 components + 1 hook" />
  <img src="https://img.shields.io/badge/Base%20UI-powered-7A685C?style=flat-square&labelColor=0C0806" alt="Base UI" />
  <img src="https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&labelColor=0C0806" alt="Tailwind v4" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-3FB950?style=flat-square&labelColor=0C0806" alt="Apache 2.0" /></a>
</p>

<div align="center">

**A lava-on-obsidian shadcn component registry where the accent is a _material_, not just a color.**

</div>

<br/>

## Install

Register the namespace in `components.json`:

```json
{
  "registries": {
    "@ross-sec": "https://raw.githubusercontent.com/ross-sec/ross-shadcn/main/public/r/{name}.json"
  }
}
```

Pull any component with the shadcn CLI — it lands in `components/ui/` and inherits the lava tokens:

```bash
npx shadcn@latest add @ross-sec/button
```

```bash
npx shadcn@latest add @ross-sec/card @ross-sec/dialog @ross-sec/sidebar
```

## The material

One recipe, composable modifiers. Drop `.forge-glass` on any block, then heat or cool it:

| Class | Reads as |
|---|---|
| `forge-glass` | Base cast glass — translucent obsidian, refraction edge, inner ember |
| `forge-glass--hot` | Molten edge, amplified ember |
| `forge-glass--frost` | Deeper blur, cooled edge |
| `forge-glass--fringe` | Full chromatic refraction — strongest glass read |
| `forge-glass--strong` | Denser fill for legible content on busy ground |

## Tokens

| Lava | | Obsidian & ink | | Type |
|---|---|---|---|---|
| `--lava-500` | `#FF4D00` | `--bg-deep` | `#050306` | Display — **Archivo** |
| `--lava-400` | `#FF7A00` | `--bg-surface` | `#0C0806` | Body — **Inter** |
| `--lava-300` | `#FFA040` | `--bg-card` | `#160E0A` | Mono — **JetBrains Mono** |
| `--lava-200` | `#FFC080` | `--fg-primary` | `#EDE4DE` | |
| `--lava-100` | `#FFDCC0` | `--fg-body` | `#B8A89E` | |

## Components

`@ross-sec/<name>` — **59 UI components + 1 hook**, all themed to the lava tokens.

<table>
<tr>
<td valign="top">

**Actions & inputs**
`button` · `button-group` · `toggle` · `toggle-group` · `input` · `input-group` · `input-otp` · `textarea` · `native-select` · `select` · `combobox` · `checkbox` · `radio-group` · `switch` · `slider` · `label` · `field` · `calendar`

**Navigation**
`navigation-menu` · `breadcrumb` · `menubar` · `pagination` · `tabs` · `sidebar`

**Overlays & menus**
`dialog` · `alert-dialog` · `sheet` · `drawer` · `popover` · `hover-card` · `tooltip` · `dropdown-menu` · `context-menu` · `command`

</td>
<td valign="top">

**Data display**
`card` · `table` · `avatar` · `badge` · `chart` · `accordion` · `collapsible` · `carousel` · `aspect-ratio` · `item` · `kbd` · `marker` · `separator` · `scroll-area` · `resizable`

**Feedback & status**
`alert` · `sonner` · `progress` · `spinner` · `skeleton` · `empty`

**Chat / AI surfaces**
`bubble` · `message` · `message-scroller` · `attachment`

**Utilities & hooks**
`direction` · `use-mobile`

</td>
</tr>
</table>

## Compose

```tsx
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Forge() {
  return (
    <Card className="forge-glass forge-glass--hot forge-glass--fringe p-6">
      <span className="forge-eyebrow">R&amp;D Lab</span>
      <h3 className="forge-h3">Cast the molten build</h3>
      <Button className="lava-btn">npx shadcn add</Button>
    </Card>
  )
}
```

## Development

```bash
pnpm dev              # dev server → http://localhost:3001
pnpm lint             # ESLint
pnpm build            # production build (TS check + compile)
pnpm registry:build   # build registry JSON into public/r/
```

Every change runs the full loop: **develop → lint → build → kill dev (3001) → Playwright**.

> Published set: `registry.json`, `registry/`, `public/r/`, `components.json`, config, this README, and `assets/`. The webapp — playground and demos — is private local tooling and is never version-controlled.

## License

[Apache License 2.0](LICENSE) — permissive, open source.

<div align="center">

[ross-sec/ross-shadcn](https://github.com/ross-sec/ross-shadcn)

</div>
