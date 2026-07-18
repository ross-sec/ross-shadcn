import * as React from "react";

/** Surface recipe. Each maps to Forge Glass container classes in styles.css. */
export type GlassPanelSurface = "sheet" | "glass" | "hot" | "frost";

export interface GlassPanelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Glass surface variant. Default: "sheet". */
  surface?: GlassPanelSurface;
  /** Add chromatic refraction fringe (forge-glass--fringe) for strongest read. */
  fringe?: boolean;
  /** Documented hook for an R3F transmission-plane 3D backing. Default CSS glass. */
  webgl?: boolean;
  /** Extra class names appended after the surface classes. */
  className?: string;
  children?: React.ReactNode;
}

export declare function GlassPanel(
  props: GlassPanelProps
): React.JSX.Element;

export default GlassPanel;
