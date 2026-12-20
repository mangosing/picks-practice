import { NavLink } from "react-router";

// Desktop only. No Slip link: on desktop the slip is a side panel on the board (E4-5).
const links = [
  { to: "/", label: "Board" },
  { to: "/entries", label: "My entries" },
  { to: "/packs", label: "Packs" },
];

export default function TopNav() {
  return (
    <nav aria-label="Main" className="hidden flex-1 gap-2 desktop:flex">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `rounded-[10px] px-3.5 py-2 text-sm ${
              isActive
                ? "bg-surface font-semibold text-ink"
                : "font-medium text-muted hover:text-ink"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
