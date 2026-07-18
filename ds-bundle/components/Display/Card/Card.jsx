/**
 * Card — Forge Glass (Display)
 *
 * Groups a title, description and optional footer on a forge surface.
 * Styling comes entirely from the contract classes in ../../../styles.css:
 *   forge-card, forge-card__title, forge-card__desc, and forge-card--glass.
 *
 * @param {object}   props
 * @param {string}   props.title        Heading text (forge-card__title).
 * @param {string}   [props.description] Body copy (forge-card__desc).
 * @param {boolean}  [props.glass]      Toggle the cast-glass variant.
 * @param {string}   [props.className]  Extra classes appended to the root.
 * @param {React.ReactNode} [props.children] Footer slot (actions, meta).
 */
export function Card({ title, description, glass = false, className = "", children, ...rest }) {
  const classes = ["forge-card", glass && "forge-card--glass", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...rest}>
      {title ? <h3 className="forge-card__title">{title}</h3> : null}
      {description ? <p className="forge-card__desc">{description}</p> : null}
      {children}
    </div>
  );
}

export default Card;
