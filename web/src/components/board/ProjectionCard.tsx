import {
  type Direction,
  type Projection,
  statLabels,
} from "../../api/projections";
import Card from "../ui/Card";
import ToggleButton from "../ui/ToggleButton";

// undefined uses the player's own locale and time zone: "7:30 PM".
const timeFormat = new Intl.DateTimeFormat(undefined, {
  hour: "numeric",
  minute: "2-digit",
});

// "LeBron James" -> "LJ"
function initials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);
}

type ProjectionCardProps = {
  projection: Projection;
  pick: Direction | undefined;
  onPick: (direction: Direction | undefined) => void;
};

export default function ProjectionCard({
  projection,
  pick,
  onPick,
}: ProjectionCardProps) {
  const stat = statLabels[projection.stat];
  // Screen readers hear "More than 24.5 Points, LeBron James", not just "More".
  const label = `${projection.line} ${stat}, ${projection.player_name}`;

  return (
    <Card selected={pick !== undefined} className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="flex size-11 shrink-0 items-center justify-center rounded-full bg-avatar font-display text-[15px] font-bold text-ink-soft"
        >
          {initials(projection.player_name)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold">
            {projection.player_name}
          </p>
          <p className="mt-0.5 truncate text-xs text-muted">
            {projection.team} vs {projection.opponent} ·{" "}
            {timeFormat.format(new Date(projection.locks_at))}
          </p>
        </div>
        <div className="text-right">
          <p className="font-display text-2xl leading-none font-bold">
            {projection.line}
          </p>
          <p className="mt-0.5 text-xs text-muted">{stat}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <ToggleButton
          pressed={pick === "less"}
          onPressedChange={(on) => onPick(on ? "less" : undefined)}
          aria-label={`Less than ${label}`}
        >
          Less
        </ToggleButton>
        <ToggleButton
          pressed={pick === "more"}
          onPressedChange={(on) => onPick(on ? "more" : undefined)}
          aria-label={`More than ${label}`}
        >
          More
        </ToggleButton>
      </div>
    </Card>
  );
}
