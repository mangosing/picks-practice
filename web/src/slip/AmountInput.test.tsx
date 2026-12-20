import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { testProjections } from "../test/handlers";
import AmountInput from "./AmountInput";
import PayoutSummary from "./PayoutSummary";
import SlipProvider from "./SlipProvider";
import { type SlipState, slipStorageKey } from "./slip";

// Saves a slip to localStorage, so SlipProvider starts with it.
function saveSlip(state: SlipState) {
  localStorage.setItem(slipStorageKey, JSON.stringify(state));
}

// Three picks on two teams: LeBron (LAL), Tatum (BOS), Davis (LAL).
const threePicks = testProjections
  .slice(0, 3)
  .map((projection) => ({ projection, direction: "more" as const }));

function renderSlip() {
  render(
    <SlipProvider>
      <AmountInput />
      <PayoutSummary />
    </SlipProvider>,
  );
}

test("$1 and $100 are valid amounts", async () => {
  renderSlip();
  const input = screen.getByLabelText("Entry amount");

  for (const amount of ["1", "100"]) {
    await userEvent.clear(input);
    await userEvent.type(input, amount);
    expect(input).toHaveAttribute("aria-invalid", "false");
  }
});

test("shows a message for amounts outside $1 to $100, and for text", async () => {
  renderSlip();
  const input = screen.getByLabelText("Entry amount");

  for (const amount of ["0.99", "100.01", "abc"]) {
    await userEvent.clear(input);
    await userEvent.type(input, amount);
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription(
      "Enter an amount from $1 to $100.",
    );
  }
});

test("a quick amount fills in the field", async () => {
  renderSlip();

  await userEvent.click(screen.getByRole("button", { name: "$25" }));
  expect(screen.getByLabelText("Entry amount")).toHaveValue("25.00");
});

test("the payout follows the picks and the amount", async () => {
  saveSlip({ picks: threePicks, amountCents: 1000 });
  renderSlip();

  expect(screen.getByText("3 picks · 5x payout")).toBeInTheDocument();
  expect(screen.getByText("$50.00")).toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: "$5" }));

  expect(screen.getByText("$25.00")).toBeInTheDocument();
});

test("fewer than 2 picks shows no payout", () => {
  saveSlip({ picks: threePicks.slice(0, 1), amountCents: 1000 });
  renderSlip();

  expect(
    screen.getByText("Add 2 to 6 picks to see your payout"),
  ).toBeInTheDocument();
  expect(screen.getByText("No payout yet")).toBeInTheDocument();
});
