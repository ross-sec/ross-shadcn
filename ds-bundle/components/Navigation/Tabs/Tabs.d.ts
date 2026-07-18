import type { FC } from "react";

/** A tab option: a bare string, or an object with distinct value/label. */
export type TabItem = string | { value: string; label: string };

export interface TabsProps {
  /** Tabs to render, left to right. */
  items: TabItem[];
  /** The currently selected tab's value; that tab gets aria-selected="true". */
  value?: string;
  /** Called with the clicked tab's value. */
  onValueChange?: (value: string) => void;
  /** Accessible label for the tablist. */
  "aria-label"?: string;
}

export declare const Tabs: FC<TabsProps>;
export default Tabs;
