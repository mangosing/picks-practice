import type { ReactNode } from "react";
import { NavLink } from "react-router";

// Phone and tablet. Icons are copied from the mockups.
const tabs: { to: string; label: string; icon: ReactNode }[] = [
  {
    to: "/",
    label: "Board",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
  },
  {
    to: "/slip",
    label: "Slip",
    icon: <path d="M4 5h16v4a2 2 0 0 0 0 6v4H4v-4a2 2 0 0 0 0-6z" />,
  },
  {
    to: "/entries",
    label: "Entries",
    icon: (
      <>
        <path d="M8 6h13M8 12h13M8 18h13" />
        <circle cx="4" cy="6" r="1" />
        <circle cx="4" cy="12" r="1" />
        <circle cx="4" cy="18" r="1" />
      </>
    ),
  },
  {
    to: "/packs",
    label: "Packs",
    icon: (
      <>
        <rect x="6" y="3" width="12" height="18" rx="2" />
        <path d="M3 7v12a2 2 0 0 0 2 2" />
        <path d="M21 7v12a2 2 0 0 1-2 2" />
      </>
    ),
  },
];

export default function BottomTabs() {
  return (
    <nav
      aria-label="Tabs"
      className="fixed inset-x-0 bottom-0 grid grid-cols-4 border-t border-line bg-ground px-2 pt-2 pb-5 desktop:hidden"
    >
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 py-1.5 text-[11px] ${
              isActive ? "font-semibold text-accent" : "font-medium text-muted"
            }`
          }
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            {tab.icon}
          </svg>
          {tab.label}
        </NavLink>
      ))}
    </nav>
  );
}
