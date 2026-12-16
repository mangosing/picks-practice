import { render, screen } from "@testing-library/react";
import App from "./App";

test("shows the API status", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: "ok" }))),
  );
  render(<App />);
  expect(await screen.findByText(/api says ok/i)).toBeInTheDocument();
});
