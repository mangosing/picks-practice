import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-start gap-3">
      <h1 className="font-display text-2xl font-bold">Page not found</h1>
      <p className="text-muted">That page doesn't exist.</p>
      <Link to="/" className="font-semibold text-accent">
        Back to the board
      </Link>
    </div>
  );
}
