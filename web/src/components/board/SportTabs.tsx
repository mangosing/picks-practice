import clsx from "clsx";

const sports = ["NBA", "NFL", "NHL", "MLB"];

// Only NBA has lines for now. The others are shown, but can't be chosen yet.
export default function SportTabs() {
  return (
    <div
      role="group"
      aria-label="Sport"
      className="flex gap-6 border-b border-line"
    >
      {sports.map((sport) => (
        <button
          key={sport}
          type="button"
          aria-pressed={sport === "NBA"}
          disabled={sport !== "NBA"}
          className={clsx(
            "-mb-px border-b-2 pt-2.5 pb-3 text-[15px]",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
            sport === "NBA"
              ? "border-accent font-semibold text-ink"
              : "border-transparent font-medium text-muted",
          )}
        >
          {sport}
        </button>
      ))}
    </div>
  );
}
