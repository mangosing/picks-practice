import { HttpResponse, http } from "msw";
import type { Projection } from "../api/projections";

// Six lines across four stats. No PRA line, so ?stat=pra is empty.
export const testProjections: Projection[] = [
  {
    id: 1,
    player_name: "LeBron James",
    team: "LAL",
    opponent: "BOS",
    sport: "NBA",
    stat: "points",
    line: 24.5,
    locks_at: "2026-12-20T03:30:00Z",
  },
  {
    id: 2,
    player_name: "Jayson Tatum",
    team: "BOS",
    opponent: "LAL",
    sport: "NBA",
    stat: "points",
    line: 26.5,
    locks_at: "2026-12-20T03:30:00Z",
  },
  {
    id: 3,
    player_name: "Anthony Davis",
    team: "LAL",
    opponent: "BOS",
    sport: "NBA",
    stat: "rebounds",
    line: 11.5,
    locks_at: "2026-12-20T03:30:00Z",
  },
  {
    id: 4,
    player_name: "Joel Embiid",
    team: "PHI",
    opponent: "MIL",
    sport: "NBA",
    stat: "rebounds",
    line: 10.5,
    locks_at: "2026-12-20T04:00:00Z",
  },
  {
    id: 5,
    player_name: "Draymond Green",
    team: "GSW",
    opponent: "DEN",
    sport: "NBA",
    stat: "assists",
    line: 6.5,
    locks_at: "2026-12-20T04:00:00Z",
  },
  {
    id: 6,
    player_name: "Stephen Curry",
    team: "GSW",
    opponent: "DEN",
    sport: "NBA",
    stat: "threes",
    line: 4.5,
    locks_at: "2026-12-20T04:00:00Z",
  },
];

// The fake API every test starts with. A test can override one route with server.use(...).
export const handlers = [
  http.get("/api/v1/me", () => HttpResponse.json({ id: 1, name: "Alice" })),
  http.get("/api/v1/wallet", () =>
    HttpResponse.json({
      balance_cents: 10000,
      transactions: [
        {
          id: 1,
          amount_cents: 10000,
          kind: "deposit",
          created_at: "2026-12-18T12:00:00Z",
        },
      ],
    }),
  ),
  // Filters by ?stat= like the real API does.
  http.get("/api/v1/projections", ({ request }) => {
    const stat = new URL(request.url).searchParams.get("stat");
    return HttpResponse.json({
      projections: stat
        ? testProjections.filter((projection) => projection.stat === stat)
        : testProjections,
    });
  }),
];
