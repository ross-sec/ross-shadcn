import type { ReactNode } from "react";

export interface SheetProps {
  /** When false, nothing renders. */
  open: boolean;
  /** Which edge the drawer docks to. Defaults to "right". */
  side?: "left" | "right";
  /** Panel contents — heading, nav links, footer action, etc. */
  children?: ReactNode;
  /** Called when the backdrop is clicked. */
  onClose?: () => void;
}

export declare function Sheet(props: SheetProps): JSX.Element | null;
export default Sheet;
