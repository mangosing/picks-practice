import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiFetch } from "../lib/api";

// Matches GET /api/v1/projections (api/app/serializers/projection_serializer.rb)
export type Stat = "points" | "rebounds" | "assists" | "threes" | "pra";

export type Projection = {
  id: number;
  player_name: string;
  team: string;
  opponent: string;
  sport: string;
  stat: Stat;
  line: number;
  locks_at: string;
};

export type Direction = "more" | "less";

// Chip and card labels, in the order the chips show.
export const statLabels: Record<Stat, string> = {
  points: "Points",
  rebounds: "Rebounds",
  assists: "Assists",
  threes: "3PT",
  pra: "PRA",
};

// The address can say anything (?stat=dunks), so check before trusting it.
export function isStat(value: string | null): value is Stat {
  return value !== null && Object.hasOwn(statLabels, value);
}

// Only NBA has lines for now, so the sport is fixed.
export function useProjections(stat: Stat | null) {
  const params = new URLSearchParams({ sport: "NBA" });
  if (stat) params.set("stat", stat);

  return useQuery({
    queryKey: ["projections", { sport: "NBA", stat }],
    queryFn: () =>
      apiFetch<{ projections: Projection[] }>(`/projections?${params}`),
    // While a new filter loads, keep showing the old cards instead of nothing.
    placeholderData: keepPreviousData,
  });
}
