import type { ButtonHTMLAttributes } from "react";

export interface SelectProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  /** Current selected value. When empty, `placeholder` is shown instead. */
  value?: string;
  /** Text shown when no value is selected. Defaults to "Select…". */
  placeholder?: string;
  /** Click handler — open your `forge-sheet` menu here. */
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
}

/** Forge Glass Select trigger (closed state; menu composed separately). */
export declare function Select(props: SelectProps): JSX.Element;
export default Select;
