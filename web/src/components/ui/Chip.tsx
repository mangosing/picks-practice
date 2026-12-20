import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  selected: boolean;
};

// A filter button, like the Points / Rebounds row on the board.
export default function Chip({ selected, className, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={clsx(
        "rounded-full border px-3.5 py-2 text-[13px]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        selected
          ? "border-ink bg-ink font-semibold text-ground"
          : "border-line-strong bg-transparent font-medium text-ink-soft hover:text-ink",
        className,
      )}
      {...props}
    />
  );
}
