import type { LabelHTMLAttributes, ReactNode } from "react";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  /** id of the control this label names (renders as the `for` attribute). */
  htmlFor?: string;
  /** Append a lava-gradient required asterisk. Default: false. */
  required?: boolean;
  /** Label text / content. */
  children?: ReactNode;
}

export declare function Label(props: LabelProps): JSX.Element;
export default Label;
