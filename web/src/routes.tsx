import type { RouteObject } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import BoardPage from "./pages/BoardPage";
import EntriesPage from "./pages/EntriesPage";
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
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
