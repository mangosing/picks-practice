import { screen } from "@testing-library/react";
import { HttpResponse, http } from "msw";
import { renderWithProviders } from "../../test/render";
import { server } from "../../test/server";
import BalancePill from "./BalancePill";

test("shows a placeholder, then the balance as money", async () => {
  renderWithProviders(<BalancePill />);

  expect(screen.getByText("loading")).toBeInTheDocument();
  expect(await screen.findByText("$100.00")).toBeInTheDocument();
});

test("shows a dash when the wallet fails to load", async () => {
  server.use(
    http.get("/api/v1/wallet", () => new HttpResponse(null, { status: 500 })),
  );

  renderWithProviders(<BalancePill />);

  expect(await screen.findByText("—")).toBeInTheDocument();
  // your turn:
  // 1. server.use(...) a handler for GET /api/v1/wallet that returns
  //    new HttpResponse(null, { status: 500 })
  // 2. renderWithProviders(<BalancePill />)
  // 3. expect(await screen.findByText("—")) to be in the document
  //    (that's an em dash: copy it from this comment)
});
