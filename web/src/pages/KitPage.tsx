import { useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Chip from "../components/ui/Chip";
import ToggleButton from "../components/ui/ToggleButton";

// Every shared piece in every state, to compare with the mockups.
// Only in development: see routes.tsx.
export default function KitPage() {
  const [stat, setStat] = useState("Points");
  const [pick, setPick] = useState<"more" | "less" | null>("more");

  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-display text-2xl font-bold">Kit</h1>

      <section className="flex flex-col gap-3">
        <h2 className="font-semibold text-muted">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button size="sm">Primary sm</Button>
          <Button size="sm" variant="outline">
            Outline sm
          </Button>
          <Button size="sm" variant="ghost">
            Ghost sm
          </Button>
          <Button size="sm" disabled>
            Disabled sm
          </Button>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-semibold text-muted">Chips</h2>
        <div className="flex flex-wrap gap-2">
          {["Points", "Rebounds", "Assists", "3PT"].map((label) => (
            <Chip
              key={label}
              selected={stat === label}
              onClick={() => setStat(label)}
            >
              {label}
            </Chip>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-semibold text-muted">Badges</h2>
        <div className="flex flex-wrap gap-2">
          <Badge status="pending" />
          <Badge status="won" />
          <Badge status="lost" />
          <Badge status="refunded" />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-semibold text-muted">Cards and More / Less</h2>
        <div className="grid grid-cols-1 gap-3 tablet:grid-cols-2">
          <Card selected={pick !== null} className="flex flex-col gap-3">
            <p className="font-semibold">LeBron James · 24.5 points</p>
            <div className="grid grid-cols-2 gap-2">
              <ToggleButton
                pressed={pick === "less"}
                onPressedChange={(on) => setPick(on ? "less" : null)}
              >
                Less
              </ToggleButton>
              <ToggleButton
                pressed={pick === "more"}
                onPressedChange={(on) => setPick(on ? "more" : null)}
              >
                More
              </ToggleButton>
            </div>
          </Card>
          <Card>
            <p className="text-muted">A card with nothing selected</p>
          </Card>
        </div>
      </section>
    </div>
  );
}
