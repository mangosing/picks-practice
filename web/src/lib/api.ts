// The one way the website talks to the Rails API.
// Every failure becomes an ApiError, so screens only handle one kind of error.

export class ApiError extends Error {
  status: number; // HTTP status, or 0 when the request never reached the server
  code: string; // machine-readable reason, e.g. "insufficient_funds"
  details?: unknown;

  constructor(
    status: number,
    code: string,
    message: string,
    details?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

type ErrorBody = {
  error?: { code?: string; message?: string; details?: unknown };
};

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  headers.set("Authorization", `Bearer ${import.meta.env.VITE_API_TOKEN}`);
  if (init.body) headers.set("Content-Type", "application/json");

  let res: Response;
  try {
    res = await fetch(`/api/v1${path}`, { ...init, headers });
  } catch {
    throw new ApiError(
      0,
      "network_error",
      "Can't reach the server. Check your connection.",
    );
  }

  if (res.status === 204) return undefined as T;

  const body: unknown = await res.json().catch(() => ({}));

  if (!res.ok) {
    const error = (body as ErrorBody).error ?? {};
    throw new ApiError(
      res.status,
      error.code ?? `http_${res.status}`,
      error.message ?? "Something went wrong.",
      error.details,
    );
  }

  return body as T;
}
