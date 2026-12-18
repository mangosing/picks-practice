import { render, screen } from "@testing-library/react";
import App from "./App";

test("shows the API status", async () => {
  vi.stubGlobal(
    "fetch", // 1. which global to replace
    vi.fn().mockResolvedValue(
      // 2. the fake fetch
      new Response(
        JSON.stringify({ status: "ok", time: "2026-12-18T12:00:00Z" }),
      ),
    ),
  );
  render(<App />);
  expect(await screen.findByText(/api says/i)).toBeInTheDocument();
  expect(await screen.findByText(/ok/i)).toBeInTheDocument();
});
