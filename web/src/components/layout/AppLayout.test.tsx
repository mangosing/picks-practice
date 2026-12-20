import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderRoute } from "../../test/render";

test("the tabs switch pages", async () => {
  renderRoute("/");
  const tabs = screen.getByRole("navigation", { name: "Tabs" });

  await userEvent.click(within(tabs).getByRole("link", { name: "Entries" }));

  expect(
    screen.getByRole("heading", { name: "My entries" }),
  ).toBeInTheDocument();
});

test("marks only the current page in the tabs", () => {
  renderRoute("/packs");
  const tabs = screen.getByRole("navigation", { name: "Tabs" });

  expect(within(tabs).getByRole("link", { name: "Packs" })).toHaveAttribute(
    "aria-current",
    "page",
  );

  expect(within(tabs).getByRole("link", { name: "Board" })).not.toHaveAttribute(
    "aria-current",
  );
});

test("the desktop nav has no Slip link", () => {
  renderRoute("/");
  const nav = screen.getByRole("navigation", { name: "Main" });

  expect(within(nav).queryByRole("link", { name: "Slip" })).toBeNull();
});

test("an unknown address shows Page not found", () => {
  renderRoute("/nope");

  expect(
    screen.getByRole("heading", { name: "Page not found" }),
  ).toBeInTheDocument();
});
