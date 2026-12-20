import { formatMoney, formatSignedMoney } from "./money";

test("formats cents as dollars", () => {
  expect(formatMoney(10000)).toBe("$100.00");
  expect(formatMoney(5)).toBe("$0.05");
});

test("shows a sign for wallet history", () => {
  expect(formatSignedMoney(1500)).toBe("+$15.00");
  expect(formatSignedMoney(-1000)).toBe("-$10.00");
  expect(formatSignedMoney(0)).toBe("$0.00");
});
