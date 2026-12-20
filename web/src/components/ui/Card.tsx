import clsx from "clsx";
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  selected?: boolean; // green border, e.g. a board card with a pick on it
};

export default function Card({
  selected = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-2xl border bg-surface px-4 py-3.5",
        selected ? "border-accent" : "border-line",
        className,
      )}
      {...props}
    />
  );
}
