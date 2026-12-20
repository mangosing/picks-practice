import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderRoute } from "../test/render";

test("shows a card for every open line", async () => {
  renderRoute("/");

  const list = await screen.findByRole("list", { name: "Lines" });

  expect(within(list).getAllByRole("listitem")).toHaveLength(6);
  expect(within(list).getByText("LeBron James")).toBeInTheDocument();
});

test("a stat chip filters the board", async () => {
  renderRoute("/");
  await screen.findByText("LeBron James");

  await userEvent.click(screen.getByRole("button", { name: "Rebounds" }));

  await waitFor(() => expect(screen.queryByText("LeBron James")).toBeNull());
  expect(await screen.findByText("Joel Embiid")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Rebounds" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("reads the stat filter from the address", async () => {
  renderRoute("/?stat=assists");

  expect(await screen.findByText("Draymond Green")).toBeInTheDocument();
  expect(screen.queryByText("LeBron James")).toBeNull();
  expect(screen.getByRole("button", { name: "Assists" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("a card has More or Less, never both", async () => {
  renderRoute("/");
  const more = await screen.findByRole("button", {
    name: "More than 24.5 Points, LeBron James",
  });
  const less = screen.getByRole("button", {
    name: "Less than 24.5 Points, LeBron James",
  });

  await userEvent.click(more);
  expect(more).toHaveAttribute("aria-pressed", "true");

  await userEvent.click(less);
  expect(less).toHaveAttribute("aria-pressed", "true");
  expect(more).toHaveAttribute("aria-pressed", "false");
});
