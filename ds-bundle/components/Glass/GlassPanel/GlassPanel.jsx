import React from "react";

/**
 * GlassPanel — a cast-glass container surface from the Forge Glass system.
 *
 * The panel is a `forge-sheet` (or `forge-glass forge-panel`) surface you lay
 * UI over. Obsidian ground and ember glow read through the translucency.
 *
 * All styling comes from the contract at ../../../styles.css — this component
 * only wires class names, it does not define any look of its own.
 *
 * ── 3D note ───────────────────────────────────────────────────────────────
 * A 3D variant can back this surface with an R3F <MeshTransmissionMaterial>
 * plane for real refraction (see the `webgl` prop stub below). That path pulls
 * in @react-three/fiber + drei and only runs in a WebGL context, so the DEFAULT
 * export stays pure CSS glass — copy-paste it anywhere, no dependencies.
 */

const SURFACES = {
  sheet: "forge-sheet",                         // strong translucent panel
  glass: "forge-glass forge-panel",             // base glass container
  hot: "forge-glass forge-glass--hot forge-panel",
  frost: "forge-glass forge-glass--frost forge-panel",
};

export function GlassPanel({
  surface = "sheet",
  fringe = false,
  className = "",
  children,
  // ponytail: `webgl` is a documented hook, not built — CSS glass covers 99%
  // of uses. Wire an R3F transmission plane here only when a real 3D scene
  // needs true refraction; default stays dependency-free.
  webgl = false,
  ...rest
}) {
  const classes = [
    SURFACES[surface] ?? SURFACES.sheet,
    fringe ? "forge-glass--fringe" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}

export default GlassPanel;
