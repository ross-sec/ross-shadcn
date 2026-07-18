import type { HTMLAttributes } from "react";

export interface SeparatorProps extends HTMLAttributes<HTMLElement> {
  /** Visual weight. `divider` = quiet neutral rule, `vein` = glowing molten seam. */
  variant?: "divider" | "vein";
  /** Axis. Horizontal renders an <hr>; vertical renders a 1px-wide <span>. */
  orientation?: "horizontal" | "vertical";
}

export declare function Separator(props: SeparatorProps): JSX.Element;
export default Separator;
