import { HttpResponse, http } from "msw";
import { server } from "../test/server";
import { ApiError, apiFetch } from "./api";

test("returns the parsed body on success", async () => {
  const me = await apiFetch<{ id: number; name: string }>("/me");

  expect(me).toEqual({ id: 1, name: "Alice" });
});

test("sends the access key", async () => {
  vi.stubEnv("VITE_API_TOKEN", "test-token");
  let auth: string | null = null;

  server.use(
    http.get("/api/v1/me", ({ request }) => {
      auth = request.headers.get("Authorization");
      return HttpResponse.json({ id: 1, name: "Alice" });
    }),
  );

  await apiFetch("/me");

  expect(auth).toBe("Bearer test-token");
});

test("turns an API error into an ApiError with its code", async () => {
  server.use(
    http.post("/api/v1/entries", () =>
      HttpResponse.json(
        { error: { code: "insufficient_funds", message: "Not enough money." } },
        { status: 422 },
      ),
    ),
  );

  const error = await apiFetch("/entries", {
    method: "POST",
    body: "{}",
  }).catch((e: unknown) => e);

  expect(error).toBeInstanceOf(ApiError);
  expect(error).toMatchObject({ status: 422, code: "insufficient_funds" });
});

test("turns a failed connection into network_error", async () => {
  server.use(http.get("/api/v1/me", () => HttpResponse.error()));

  const error = await apiFetch("/me").catch((e: unknown) => e);

  expect(error).toMatchObject({ status: 0, code: "network_error" });
});

test("uses http_<status> when the error body isn't JSON", async () => {
  server.use(
    http.get("/api/v1/me", () => new HttpResponse("oops", { status: 502 })),
  );

  const error = await apiFetch("/me").catch((e: unknown) => e);

  expect(error).toMatchObject({ status: 502, code: "http_502" });
});
