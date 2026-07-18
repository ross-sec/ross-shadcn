/**
 * Label — Forge Glass / Forms
 *
 * The caption that names a form field. Renders `forge-label` and, when
 * `required`, appends a lava-gradient asterisk (`text-lava`). Bind it to its
 * control with `htmlFor` so the whole label is a click target for the input.
 *
 * Look comes entirely from the styling contract (../../../styles.css):
 *   .forge-label  — the label typography/color
 *   .text-lava    — the required asterisk accent
 */
export function Label({ htmlFor, required = false, children, ...props }) {
  return (
    <label className="forge-label" htmlFor={htmlFor} {...props}>
      {children}
      {required && (
        // aria-hidden: requiredness is carried by the input's `required` attr,
        // the asterisk is a visual affordance only.
        <span className="text-lava" aria-hidden="true">
          {" "}*
        </span>
      )}
    </label>
  );
}

export default Label;
