import clsx from "clsx";
import type { ReactNode } from "react";

type ToggleButtonProps = {
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
  children: ReactNode;
  "aria-label"?: string;
};

// The More / Less buttons on a board card.
export default function ToggleButton({
  pressed,
  onPressedChange,
  children,
  "aria-label": ariaLabel,
}: ToggleButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-label={ariaLabel}
      onClick={() => onPressedChange(!pressed)}
      className={clsx(
        "inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] border text-sm",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        pressed
          ? "border-accent bg-accent font-bold text-on-accent"
          : "border-line-strong bg-transparent font-semibold text-ink",
      )}
    >
      {children}
      {pressed && <span aria-hidden="true">✓</span>}
    </button>
  );
}
