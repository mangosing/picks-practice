const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const signedUsd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  signDisplay: "exceptZero",
});

// The API sends money as integer cents: 10000 -> "$100.00"
export function formatMoney(cents: number): string {
  return usd.format(cents / 100);
}

// For wallet history: 1500 -> "+$15.00", -1000 -> "-$10.00"
export function formatSignedMoney(cents: number): string {
  return signedUsd.format(cents / 100);
}
