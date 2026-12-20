import { type Stat, statLabels } from "../../api/projections";
import Chip from "../ui/Chip";

const stats = Object.keys(statLabels) as Stat[];

type StatChipsProps = {
  selected: Stat | null; // null means All
  onSelect: (stat: Stat | null) => void;
};

export default function StatChips({ selected, onSelect }: StatChipsProps) {
  return (
    <div role="group" aria-label="Stat" className="flex flex-wrap gap-2">
      <Chip selected={selected === null} onClick={() => onSelect(null)}>
        All
      </Chip>
      {stats.map((stat) => (
        <Chip
          key={stat}
          selected={selected === stat}
          onClick={() => onSelect(stat)}
        >
          {statLabels[stat]}
        </Chip>
      ))}
    </div>
  );
}
