import type { RouteObject } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import BoardPage from "./pages/BoardPage";
import EntriesPage from "./pages/EntriesPage";
import KitPage from "./pages/KitPage";
import NotFoundPage from "./pages/NotFoundPage";
import PacksPage from "./pages/PacksPage";
import SlipPage from "./pages/SlipPage";

export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <BoardPage /> },
      { path: "slip", element: <SlipPage /> },
      { path: "entries", element: <EntriesPage /> },
      { path: "packs", element: <PacksPage /> },
      // Development only: Vite sets import.meta.env.DEV to false in builds, so /kit is left out.
      ...(import.meta.env.DEV ? [{ path: "kit", element: <KitPage /> }] : []),
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
