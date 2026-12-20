import clsx from "clsx";
import type { ReactNode } from "react";

export type EntryStatus = "pending" | "won" | "lost" | "refunded";

// Colors and icons from the mockups' My entries screen.
// Each status has its own icon, so the badge doesn't rely on color alone.
const styles: Record<
  EntryStatus,
  { label: string; className: string; icon: ReactNode }
> = {
  pending: {
    label: "Pending",
    className: "bg-raised text-ink-soft",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  won: {
    label: "Won",
    className: "bg-won-bg text-accent-soft",
    icon: <path d="M5 12l5 5L20 7" />,
  },
  lost: {
    label: "Lost",
    className: "bg-lost-bg text-lost-ink",
    icon: <path d="M6 6l12 12M18 6L6 18" />,
  },
  refunded: {
    label: "Refunded",
    className: "bg-raised text-ink-soft",
    icon: (
      <>
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <path d="M3 3v5h5" />
      </>
    ),
  },
};

export default function Badge({ status }: { status: EntryStatus }) {
  const style = styles[status];

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        style.className,
      )}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        aria-hidden="true"
      >
        {style.icon}
      </svg>
      {style.label}
    </span>
  );
}
