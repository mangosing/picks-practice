import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse, delay, http } from "msw";
import { testProjections } from "../test/handlers";
import { renderRoute } from "../test/render";
import { server } from "../test/server";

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

test("shows placeholder cards while loading", async () => {
  renderRoute("/");

  expect(
    screen.getByRole("status", { name: "Loading lines" }),
  ).toBeInTheDocument();
  expect(await screen.findByText("LeBron James")).toBeInTheDocument();
});

test("an empty filter offers to show all stats", async () => {
  // The test data has no PRA lines.
  renderRoute("/?stat=pra");

  await userEvent.click(
    await screen.findByRole("button", { name: "Show all stats" }),
  );

  expect(await screen.findByText("LeBron James")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "All" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("shows an alert on failure, and Retry loads the board", async () => {
  server.use(
    http.get(
      "/api/v1/projections",
      () => new HttpResponse(null, { status: 500 }),
      {
        once: true,
      },
    ),
  );

  renderRoute("/");

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Something went wrong on our side",
  );

  await userEvent.click(screen.getByRole("button", { name: "Retry" }));

  expect(await screen.findByText("LeBron James")).toBeInTheDocument();
});

test("keeps the old cards, faded, while a new filter loads", async () => {
  renderRoute("/");
  const list = await screen.findByRole("list", { name: "Lines" });

  // From here on, answers take 100ms, so there's time to look.
  server.use(
    http.get("/api/v1/projections", async () => {
      await delay(100);
      return HttpResponse.json({
        projections: testProjections.filter((p) => p.stat === "rebounds"),
      });
    }),
  );
  await userEvent.click(screen.getByRole("button", { name: "Rebounds" }));

  expect(list).toHaveAttribute("aria-busy", "true");
  expect(screen.getByText("LeBron James")).toBeInTheDocument();

  await waitFor(() => expect(screen.queryByText("LeBron James")).toBeNull());
  expect(list).toHaveAttribute("aria-busy", "false");
});

test("a pick survives a page reload", async () => {
  const { unmount } = renderRoute("/");
  await userEvent.click(
    await screen.findByRole("button", {
      name: "More than 24.5 Points, LeBron James",
    }),
  );

  // Unmounting and rendering again is a reload: only localStorage carries over.
  unmount();
  renderRoute("/");

  expect(
    await screen.findByRole("button", {
      name: "More than 24.5 Points, LeBron James",
    }),
  ).toHaveAttribute("aria-pressed", "true");
});
