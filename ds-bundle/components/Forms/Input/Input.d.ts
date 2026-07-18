import type { InputHTMLAttributes, ReactNode } from "react";

export interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  /** Optional label. When set, renders a bound forge-label above the field. */
  label?: ReactNode;
  /** Native id. Auto-generated to bind the label when omitted. */
  id?: string;
}

export declare function Input(props: InputProps): JSX.Element;
export default Input;
