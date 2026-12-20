import { Link } from "react-router";
import { useWallet } from "../../api/wallet";
import { formatMoney } from "../../lib/money";

export default function BalancePill() {
  const { data, isPending, isError } = useWallet();

  return (
    <Link
      to="/entries"
      className="flex items-center gap-2 rounded-full border border-line-strong bg-surface px-3.5 py-2 text-sm font-semibold tablet:px-4 tablet:py-2.5 tablet:text-[15px] desktop:px-3.5 desktop:py-2 desktop:text-sm"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="text-accent"
        aria-hidden="true"
      >
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M16 12h2" />
        <path d="M3 10h18" />
      </svg>
      <span className="sr-only">Wallet balance:</span>
      {isPending ? (
        <>
          <span className="sr-only">loading</span>
          <span
            aria-hidden="true"
            className="h-4 w-16 animate-pulse rounded bg-raised motion-reduce:animate-none"
          />
        </>
      ) : isError ? (
        <>
          <span aria-hidden="true">—</span>
          <span className="sr-only">unavailable</span>
        </>
      ) : (
        <span>{formatMoney(data.balance_cents)}</span>
      )}
    </Link>
  );
}
