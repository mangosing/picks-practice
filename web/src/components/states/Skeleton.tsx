import clsx from "clsx";

export default function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        "animate-pulse rounded-lg bg-raised motion-reduce:animate-none",
        className,
      )}
    />
  );
}
