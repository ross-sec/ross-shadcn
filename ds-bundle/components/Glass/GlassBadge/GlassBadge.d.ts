import type { FC } from "react";

/**
 * Props for the WebGL <GlassBadge> pill.
 */
export interface GlassBadgeProps {
  /** Text shown on the pill. Default "Glass". */
  label?: string;
  /** Lava tint refracted through the glass, as a CSS hex. Default --lava-500. */
  tint?: string;
  /** Rendered height in px; width scales 3:1. Default 44. */
  height?: number;
  /** Optional class on the wrapping <div>. */
  className?: string;
}

/** A cast-glass badge rendered with react-three-fiber + drei transmission. */
declare const GlassBadge: FC<GlassBadgeProps>;

export default GlassBadge;
