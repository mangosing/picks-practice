import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import ToggleButton from "./ToggleButton";

function Harness() {
  const [pressed, setPressed] = useState(false);
  return (
    <ToggleButton pressed={pressed} onPressedChange={setPressed}>
      More
    </ToggleButton>
  );
}

test("clicking flips aria-pressed", async () => {
  render(<Harness />);
  const button = screen.getByRole("button", { name: "More" });

  expect(button).toHaveAttribute("aria-pressed", "false");
  await userEvent.click(button);
  expect(button).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(button);
  expect(button).toHaveAttribute("aria-pressed", "false");
});

test("the check mark doesn't change the button's name", () => {
  render(
    <ToggleButton pressed onPressedChange={() => {}}>
      More
    </ToggleButton>,
  );

  expect(screen.getByRole("button", { name: "More" })).toBeInTheDocument();
});
