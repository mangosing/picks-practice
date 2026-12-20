import { render, screen } from "@testing-library/react";
import Badge from "./Badge";

test.each([
  ["pending", "Pending"],
  ["won", "Won"],
  ["lost", "Lost"],
  ["refunded", "Refunded"],
] as const)("%s shows %s", (status, label) => {
  render(<Badge status={status} />);

  expect(screen.getByText(label)).toBeInTheDocument();
});
