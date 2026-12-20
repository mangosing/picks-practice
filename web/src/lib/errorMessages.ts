import { ApiError } from "./api";

const serverError = "Something went wrong on our side. Try again in a moment.";

// Plain-words messages for error codes. E5-4 adds the entry codes.
const messages: Record<string, string> = {
  network_error: "Can't reach the server. Check your connection and try again.",
  unauthorized: "You're signed out. Sign in and try again.",
};

export function errorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) return "Something went wrong.";
  // Any 5xx (a crash, or the proxy's 502 when Rails is down) gets the same message.
  if (error.status >= 500) return serverError;
  return messages[error.code] ?? error.message;
}
