import { parseAmount, potentialPayoutCents } from "./payout";

test("pays by the number of picks", () => {
  expect(potentialPayoutCents(2, 1000)).toBe(3000);
  expect(potentialPayoutCents(3, 1000)).toBe(5000);
  expect(potentialPayoutCents(4, 1000)).toBe(10000);
  expect(potentialPayoutCents(5, 1000)).toBe(20000);
  expect(potentialPayoutCents(6, 1000)).toBe(35000);
});

test("1 or 7 picks can't make an entry", () => {
  expect(potentialPayoutCents(1, 1000)).toBeNull();
  expect(potentialPayoutCents(7, 1000)).toBeNull();
});

test("reads dollars as cents", () => {
  expect(parseAmount("1")).toBe(100);
  expect(parseAmount("100")).toBe(10000);
  expect(parseAmount("10.5")).toBe(1050);
  expect(parseAmount("$12.34")).toBe(1234);
  expect(parseAmount(" 25 ")).toBe(2500);
});

test("rejects amounts outside $1 to $100, and anything that isn't an amount", () => {
  expect(parseAmount("0.99")).toBeNull();
  expect(parseAmount("100.01")).toBeNull();
  expect(parseAmount("abc")).toBeNull();
  expect(parseAmount("")).toBeNull();
  expect(parseAmount("10.555")).toBeNull();
  expect(parseAmount("-5")).toBeNull();
});
