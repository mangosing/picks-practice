import { HttpResponse, http } from "msw";

// The fake API every test starts with. A test can override one route with server.use(...).
export const handlers = [
  http.get("/api/v1/me", () => HttpResponse.json({ id: 1, name: "Alice" })),
];
