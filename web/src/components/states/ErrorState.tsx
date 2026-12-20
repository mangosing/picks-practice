import { errorMessage } from "../../lib/errorMessages";
import Button from "../ui/Button";

type ErrorStateProps = {
  error: unknown;
  onRetry: () => void;
};

// role="alert" makes screen readers read the message as soon as it appears.
export default function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-8 text-center"
    >
      <p className="text-lost-ink">{errorMessage(error)}</p>
      <Button size="sm" variant="outline" onClick={onRetry}>
        Retry
      </Button>
    </div>
  );
}
