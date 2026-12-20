import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "./Button";

test("calls onClick when clicked", async () => {
  const onClick = vi.fn();
  render(<Button onClick={onClick}>Place entry</Button>);

  await userEvent.click(screen.getByRole("button", { name: "Place entry" }));

  expect(onClick).toHaveBeenCalledTimes(1);
});

test("a disabled button doesn't call onClick", async () => {
  const onClick = vi.fn();
  render(
    <Button onClick={onClick} disabled>
      Place entry
    </Button>,
  );

  await userEvent.click(screen.getByRole("button", { name: "Place entry" }));

  expect(onClick).not.toHaveBeenCalled();
});

test("is type=button by default, so it never submits a form by accident", () => {
  render(<Button>Save</Button>);

  expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute(
    "type",
    "button",
  );
});
