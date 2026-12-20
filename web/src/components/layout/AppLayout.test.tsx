import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RouterProvider, createMemoryRouter } from "react-router";
import { routes } from "../../routes";

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(<RouterProvider router={router} />);
}

test("the tabs switch pages", async () => {
  renderAt("/");
  const tabs = screen.getByRole("navigation", { name: "Tabs" });

  await userEvent.click(within(tabs).getByRole("link", { name: "Entries" }));

  expect(
    screen.getByRole("heading", { name: "My entries" }),
  ).toBeInTheDocument();
});

test("marks only the current page in the tabs", () => {
  renderAt("/packs");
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
  renderAt("/");
  const nav = screen.getByRole("navigation", { name: "Main" });

  expect(within(nav).queryByRole("link", { name: "Slip" })).toBeNull();
});

test("an unknown address shows Page not found", () => {
  renderAt("/nope");

  expect(
    screen.getByRole("heading", { name: "Page not found" }),
  ).toBeInTheDocument();
});
