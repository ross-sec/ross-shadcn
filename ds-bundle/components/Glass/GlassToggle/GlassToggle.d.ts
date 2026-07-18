import * as React from "react";

/** Props for the R3F GlassToggle switch. */
export interface GlassToggleProps {
  /** ON when true; thumb slides right and the lava core ignites. Default false. */
  checked?: boolean;
  /** Fired with the next checked value when the control is clicked. */
  onChange?: (next: boolean) => void;
  /** Uniform scale of the whole control in scene units. Default 1. */
  scale?: number;
}

/** A glass switch rendered with MeshTransmissionMaterial. Mount inside an R3F <Canvas>. */
declare const GlassToggle: React.FC<GlassToggleProps>;

export default GlassToggle;
