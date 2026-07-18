import * as React from "react";

/**
 * GlassCard — real WebGL refractive glass card (React Three Fiber + drei).
 * Renders a rounded transmission-material slab with a lava emissive glow.
 */
export interface GlassCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Glass wall thickness (transmission depth). Default 0.6. */
  thickness?: number;
  /** Surface roughness — lower is clearer. Default 0.15. */
  roughness?: number;
  /** Index of refraction. Default 1.3. */
  ior?: number;
  /** Chromatic aberration strength (RGB edge fringe). Default 0.06. */
  chromaticAberration?: number;
  /** Transmission amount (1 = fully see-through glass). Default 1. */
  transmission?: number;
}

declare const GlassCard: React.FC<GlassCardProps>;
export default GlassCard;
