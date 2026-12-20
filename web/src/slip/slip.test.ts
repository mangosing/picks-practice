import { testProjections } from "../test/handlers";
import { type SlipState, emptySlip, slipHint, slipReducer } from "./slip";

// From the test data: LeBron (LAL), Tatum (BOS), Davis (LAL).
const [lebron, tatum, davis] = testProjections;

// Adds a More pick on each projection, in order.
function slipWith(...projections: typeof testProjections): SlipState {
  return projections.reduce(
    (state, projection) =>
      slipReducer(state, { type: "pick", projection, direction: "more" }),
    emptySlip,
  );
}

test("adds a pick", () => {
  const state = slipReducer(emptySlip, {
    type: "pick",
    projection: lebron,
    direction: "more",
  });

  expect(state.picks).toEqual([{ projection: lebron, direction: "more" }]);
});

test("picking the same line again switches More to Less", () => {
  const state = slipReducer(slipWith(lebron), {
    type: "pick",
    projection: lebron,
    direction: "less",
  });

  expect(state.picks).toEqual([{ projection: lebron, direction: "less" }]);
});

test("a second stat for the same player replaces the first pick", () => {
  const lebronRebounds = {
    ...lebron,
    id: 99,
    stat: "rebounds" as const,
    line: 7.5,
  };
  const state = slipReducer(slipWith(lebron, tatum), {
    type: "pick",
    projection: lebronRebounds,
    direction: "less",
  });

  expect(state.picks).toEqual([
    { projection: lebronRebounds, direction: "less" },
    { projection: tatum, direction: "more" },
  ]);
});

test("stops at 6 picks", () => {
  const six = slipWith(...testProjections);
  const seventh = { ...lebron, id: 99, player_name: "Kevin Durant" };

  const state = slipReducer(six, {
    type: "pick",
    projection: seventh,
    direction: "more",
  });

  expect(state).toBe(six);
});

test("removes a pick", () => {
  const state = slipReducer(slipWith(lebron, tatum), {
    type: "remove",
    projectionId: lebron.id,
  });

  expect(state.picks).toEqual([{ projection: tatum, direction: "more" }]);
});

test("clear empties the picks and keeps the amount", () => {
  const start = { ...slipWith(lebron, tatum), amountCents: 2500 };

  expect(slipReducer(start, { type: "clear" })).toEqual({
    picks: [],
    amountCents: 2500,
  });
});

test("the hint says what's missing", () => {
  expect(slipHint([])).toBe("Add 2 picks to start an entry");
  expect(slipHint(slipWith(lebron).picks)).toBe("Add 1 more pick");
  expect(slipHint(slipWith(lebron, davis).picks)).toBe(
    "Pick players from at least 2 teams",
  );
  expect(slipHint(slipWith(lebron, tatum).picks)).toBeNull();
});
