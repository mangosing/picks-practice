import { Link, Outlet } from "react-router";
import BottomTabs from "./BottomTabs";
import TopNav from "./TopNav";

export default function AppLayout() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between gap-10 px-5 pt-5 pb-3 tablet:px-8 tablet:pt-7 tablet:pb-4 desktop:h-16 desktop:border-b desktop:border-line desktop:px-7 desktop:py-0">
        <Link
          to="/"
          className="font-display text-2xl font-bold tracking-tight tablet:text-[28px] desktop:text-2xl"
        >
          Picks<span className="text-accent">.</span>
        </Link>
        <TopNav />
        {/* E2-3 replaces this placeholder with the live balance */}
        <span className="rounded-full border border-line-strong bg-surface px-3.5 py-2 text-sm font-semibold text-muted">
          —
        </span>
      </header>

      <main className="px-5 pt-4 pb-28 tablet:px-8 desktop:px-7 desktop:pt-6 desktop:pb-8">
        <Outlet />
      </main>

      <BottomTabs />
    </div>
  );
}
