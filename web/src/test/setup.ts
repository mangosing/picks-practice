import "@testing-library/jest-dom/vitest";
import { server } from "./server";

// A request with no matching handler fails the test, so nothing reaches a real network.
beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
