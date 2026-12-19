import { useEffect, useState } from "react";

type Ping = { status: string; time: string };

// Day 1 only checks that React can reach Rails.
// From Day 2 on, replace this with the router and the real pages:
// Board, Slip, Entries and Packs (see the mockups linked in the README).
export default function App() {
  const [ping, setPing] = useState<Ping | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/v1/ping")
      .then((res) => {
        if (!res.ok) throw new Error(`API returned ${res.status}`);
        return res.json() as Promise<Ping>;
      })
      .then(setPing)
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 px-5">
      <h1 className="font-display text-3xl font-bold tracking-tight">
        Picks<span className="text-accent">.</span>
      </h1>

      <section className="rounded-2xl border border-line bg-surface p-5">
        {error && <p className="text-lost-ink">Can't reach the API: {error}</p>}
        {!error && !ping && <p className="text-muted">Checking the API…</p>}
        {ping && (
          <p>
            API says <strong className="text-accent">{ping.status}</strong>{" "}
            <span className="text-muted">
              at {new Date(ping.time).toLocaleTimeString()}
            </span>
          </p>
        )}
      </section>

      {/* Token and breakpoint check: 1 column on phone, 2 on tablet, 3 on desktop */}
      <div className="grid grid-cols-1 gap-3 tablet:grid-cols-2 desktop:grid-cols-3">
        <button className="h-11 rounded-xl border border-line-strong text-sm font-semibold">
          Less
        </button>
        <button
          aria-pressed="true"
          className="h-11 rounded-xl bg-accent text-sm font-bold text-on-accent"
        >
          More ✓
        </button>
        <button
          disabled
          className="h-11 rounded-xl border border-line-strong bg-raised text-sm font-bold text-muted"
        >
          Place entry
        </button>
      </div>
    </main>
  );
}
