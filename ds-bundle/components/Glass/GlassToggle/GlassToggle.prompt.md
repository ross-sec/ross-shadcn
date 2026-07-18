# GlassToggle

Group: **Glass** · Kind: **3d** (WebGL · React Three Fiber)

## What it is
A switch cast from the Forge Glass material. A translucent glass **track** with a
circular **thumb** that slides across and ignites: neutral obsidian pebble when
OFF, lit lava core with glow when ON. The shipped component is real WebGL
(`MeshTransmissionMaterial` refraction); the static preview card shows a
convincing CSS-glass stand-in because WebGL cannot run in the card.

## Variants / states
- **OFF** (`checked={false}`) — thumb parked left, neutral, cool refraction edge.
- **ON** (`checked={true}`) — thumb shifted right, lava-500 emissive core, lava glow.

## How to use it

### 3D (the real component) — props
Mount inside an R3F `<Canvas>`. Props: `checked?: boolean`, `onChange?: (next) => void`, `scale?: number`.

### 2D (representing it in flat UI) — EXACT classNames
When you need a flat/CSS stand-in (docs, spec sheets, non-WebGL surfaces), build it
from the contract only:
- Track: `forge-glass` (add `forge-glass--hot` for the ON track, `forge-glass--fringe` for chromatic edge).
- ON glow uses token `var(--glow-lava-strong)`; lit fill uses `var(--lava-500)`; OFF thumb uses `var(--bg-elevated)` + `var(--glass-edge)`.
- Label captions: `forge-eyebrow` / `forge-eyebrow--muted`. Provenance tag: `forge-badge forge-badge--muted`.
- Accent text: `text-lava`. Body/heads: `forge-body`, `forge-h3`, `forge-small`.
(Positioning/sizing is inline layout CSS; every *look* class above exists in the contract.)

## Where the truth lives
All tokens and `forge-*` classes are defined in **`../../../styles.css`**. Never
invent class names or use raw hex — pull from that file.

## Example
```jsx
import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import GlassToggle from "./GlassToggle";

function EmberFieldSetting() {
  const [on, setOn] = useState(true);
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <ambientLight intensity={0.4} />
      <GlassToggle checked={on} onChange={setOn} />
    </Canvas>
  );
}
```
