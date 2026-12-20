import type { Direction, Projection } from "../api/projections";

export const MIN_PICKS = 2;
export const MAX_PICKS = 6;

// The whole projection is kept, so the slip can show it and send the line the player saw.
export type SlipPick = { projection: Projection; direction: Direction };

export type SlipState = {
  picks: SlipPick[];
  // null while the amount field holds something that isn't a valid amount (E4-2).
  amountCents: number | null;
};

export type SlipAction =
  | { type: "pick"; projection: Projection; direction: Direction }
  | { type: "remove"; projectionId: number }
  | { type: "setAmount"; amountCents: number | null }
  | { type: "clear" };

export const emptySlip: SlipState = { picks: [], amountCents: 1000 };

// The localStorage key. Bump the version if SlipState changes shape.
export const slipStorageKey = "slip:v1";

export function slipReducer(state: SlipState, action: SlipAction): SlipState {
  switch (action.type) {
    case "pick": {
      const { projection, direction } = action;
      const samePlayer = state.picks.some(
        (pick) => pick.projection.player_name === projection.player_name,
      );

      // One pick per player: a new pick on the same player replaces the old one, in place.
      if (samePlayer) {
        return {
          ...state,
          picks: state.picks.map((pick) =>
            pick.projection.player_name === projection.player_name
              ? { projection, direction }
              : pick,
          ),
        };
      }

      if (state.picks.length >= MAX_PICKS) return state;
      return { ...state, picks: [...state.picks, { projection, direction }] };
    }

    case "remove":
      return {
        ...state,
        picks: state.picks.filter(
          (pick) => pick.projection.id !== action.projectionId,
        ),
      };

    case "setAmount":
      return { ...state, amountCents: action.amountCents };

    case "clear":
      // Keeps the amount: players often play the same amount again.
      return { ...state, picks: [] };
  }
}

// What stops these picks from being an entry, in plain words. null when they're fine.
export function slipHint(picks: SlipPick[]): string | null {
  if (picks.length === 0) return "Add 2 picks to start an entry";
  if (picks.length < MIN_PICKS) return "Add 1 more pick";
  if (picks.length > MAX_PICKS)
    return `An entry can have at most ${MAX_PICKS} picks`;

  const teams = new Set(picks.map((pick) => pick.projection.team));
  if (teams.size < 2) return "Pick players from at least 2 teams";

  return null;
}
