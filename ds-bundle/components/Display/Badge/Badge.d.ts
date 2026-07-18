import type { ReactNode, HTMLAttributes } from "react";

export type BadgeVariant = "default" | "solid" | "glass" | "muted";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Surface read. Defaults to "default" (lava outline). */
  variant?: BadgeVariant;
  /** Render a glowing status dot before the label. */
  dot?: boolean;
  children?: ReactNode;
}

export declare function Badge(props: BadgeProps): JSX.Element;
export default Badge;
