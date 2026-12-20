import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { RouterProvider, createMemoryRouter } from "react-router";
import { routes } from "../routes";

// A fresh client per test, so no cached data leaks between tests.
// retry: false makes a failed request show its error right away.
function makeQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false } } });
}

// Render one component with everything it might need (TanStack Query and a router).
export function renderWithProviders(ui: ReactElement) {
  const router = createMemoryRouter([{ path: "*", element: ui }]);
  return render(
    <QueryClientProvider client={makeQueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

// Render the whole app at an address, e.g. renderRoute("/entries").
export function renderRoute(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return render(
    <QueryClientProvider client={makeQueryClient()}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}
