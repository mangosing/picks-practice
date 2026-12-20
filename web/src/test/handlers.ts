import { HttpResponse, http } from "msw";

// The fake API every test starts with. A test can override one route with server.use(...).
export const handlers = [
  http.get("/api/v1/me", () => HttpResponse.json({ id: 1, name: "Alice" })),
  http.get("/api/v1/wallet", () =>
    HttpResponse.json({
      balance_cents: 10000,
      transactions: [
        {
          id: 1,
          amount_cents: 10000,
          kind: "deposit",
          created_at: "2026-12-18T12:00:00Z",
        },
      ],
    }),
  ),
];
