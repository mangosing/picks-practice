import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse, http } from "msw";
import { renderWithProviders } from "../../test/render";
import { server } from "../../test/server";
import WalletActivity from "./WalletActivity";

test("shows placeholders while loading, then the activity", async () => {
  renderWithProviders(<WalletActivity />);

  expect(
    screen.getByRole("status", { name: "Loading activity" }),
  ).toBeInTheDocument();
  expect(await screen.findByText("Deposit")).toBeInTheDocument();
  expect(screen.getByText("+$100.00")).toBeInTheDocument();
});

test("says so when there's no activity", async () => {
  server.use(
    http.get("/api/v1/wallet", () =>
      HttpResponse.json({ balance_cents: 0, transactions: [] }),
    ),
  );

  renderWithProviders(<WalletActivity />);

  expect(await screen.findByText("No activity yet")).toBeInTheDocument();
});

test("shows an alert on failure, and Retry loads the activity", async () => {
  // { once: true }: only the first request fails. The retry gets the default handler.
  server.use(
    http.get("/api/v1/wallet", () => new HttpResponse(null, { status: 500 }), {
      once: true,
    }),
  );

  renderWithProviders(<WalletActivity />);

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Something went wrong on our side",
  );

  await userEvent.click(screen.getByRole("button", { name: "Retry" }));

  expect(await screen.findByText("Deposit")).toBeInTheDocument();
});
