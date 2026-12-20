import { ApiError } from "./api";
import { errorMessage } from "./errorMessages";

test("any 5xx says the problem is on our side", () => {
  expect(errorMessage(new ApiError(502, "http_502", "Bad Gateway"))).toBe(
    "Something went wrong on our side. Try again in a moment.",
  );
});

test("a known code gets its friendly message", () => {
  expect(
    errorMessage(new ApiError(401, "unauthorized", "Sign in to continue.")),
  ).toBe("You're signed out. Sign in and try again.");
});

test("an unknown code falls back to the API's own message", () => {
  expect(
    errorMessage(new ApiError(422, "line_changed", "The line moved.")),
  ).toBe("The line moved.");
});

test("anything that isn't an ApiError gets a generic message", () => {
  expect(errorMessage(new Error("boom"))).toBe("Something went wrong.");
});
