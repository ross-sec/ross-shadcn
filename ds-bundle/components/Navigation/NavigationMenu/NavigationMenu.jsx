// NavigationMenu — Forge Glass (Navigation)
// Glass pill bar. Look comes entirely from the styles.css contract:
//   forge-nav (container) · forge-nav__link (item) · forge-nav__link--active (current)
export default function NavigationMenu({ links = [], "aria-label": ariaLabel = "Primary" }) {
  return (
    <nav className="forge-nav" aria-label={ariaLabel}>
      {links.map(({ label, href, active }) => (
        <a
          key={href ?? label}
          href={href}
          className={"forge-nav__link" + (active ? " forge-nav__link--active" : "")}
          aria-current={active ? "page" : undefined}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
