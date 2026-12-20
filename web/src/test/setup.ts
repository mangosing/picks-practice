import "@testing-library/jest-dom/vitest";
import { server } from "./server";

// A request with no matching handler fails the test, so nothing reaches a real network.
beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => {
  server.resetHandlers();
  // The slip saves itself to localStorage. Clear it so one test's picks don't show up in the next.
  localStorage.clear();
});
afterAll(() => server.close());
