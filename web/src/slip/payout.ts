// Practice payouts: number of picks -> multiplier. Must match Entry::MULTIPLIERS in the API.
export const MULTIPLIERS: Record<number, number> = {
  2: 3,
  3: 5,
  4: 10,
  5: 20,
  6: 35,
};

export const MIN_AMOUNT_CENTS = 100;
export const MAX_AMOUNT_CENTS = 10_000;

export function multiplierFor(pickCount: number): number | null {
  return MULTIPLIERS[pickCount] ?? null;
}

// What a winning entry pays, or null when this many picks can't make an entry.
export function potentialPayoutCents(
  pickCount: number,
  amountCents: number,
): number | null {
  const multiplier = multiplierFor(pickCount);
  return multiplier === null ? null : amountCents * multiplier;
}

// "10", "10.5" or "$10.50" -> cents. null for anything else, or outside $1 to $100.
// Reads the digits instead of using parseFloat(text) * 100, because 0.29 * 100 is 28.999999999999996.
export function parseAmount(text: string): number | null {
  const match = /^\$?(\d{1,3})(?:\.(\d{1,2}))?$/.exec(text.trim());
  if (!match) return null;

  const [, dollars, cents = ""] = match;
  const total = Number(dollars) * 100 + Number(cents.padEnd(2, "0"));
  return total >= MIN_AMOUNT_CENTS && total <= MAX_AMOUNT_CENTS ? total : null;
}
