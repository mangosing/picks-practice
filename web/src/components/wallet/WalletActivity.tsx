import { type TransactionKind, useWallet } from "../../api/wallet";
import { formatSignedMoney } from "../../lib/money";
import EmptyState from "../states/EmptyState";
import ErrorState from "../states/ErrorState";
import Skeleton from "../states/Skeleton";

const kindLabels: Record<TransactionKind, string> = {
  deposit: "Deposit",
  entry_fee: "Entry",
  payout: "Payout",
  refund: "Refund",
  pack_purchase: "Pack",
  sell_back: "Sell-back",
};

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

export default function WalletActivity() {
  const { data, isPending, isError, error, refetch } = useWallet();

  if (isPending) {
    return (
      <div
        role="status"
        aria-label="Loading activity"
        className="flex flex-col gap-3"
      >
        <Skeleton className="h-12" />
        <Skeleton className="h-12" />
        <Skeleton className="h-12" />
      </div>
    );
  }

  if (isError) {
    return <ErrorState error={error} onRetry={() => refetch()} />;
  }

  if (data.transactions.length === 0) {
    return (
      <EmptyState
        title="No activity yet"
        body="Deposits, entries and payouts will show up here."
      />
    );
  }

  return (
    <ul className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface">
      {data.transactions.map((transaction) => (
        <li
          key={transaction.id}
          className="flex items-center justify-between px-4 py-3"
        >
          <div>
            <p className="font-semibold">{kindLabels[transaction.kind]}</p>
            <p className="text-sm text-muted">
              {dateFormat.format(new Date(transaction.created_at))}
            </p>
          </div>
          <p
            className={
              transaction.amount_cents > 0
                ? "font-semibold text-accent-soft"
                : "font-semibold text-ink"
            }
          >
            {formatSignedMoney(transaction.amount_cents)}
          </p>
        </li>
      ))}
    </ul>
  );
}
