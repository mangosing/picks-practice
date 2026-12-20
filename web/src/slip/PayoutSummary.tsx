import { formatMoney } from "../lib/money";
import { multiplierFor, potentialPayoutCents } from "./payout";
import { useSlip } from "./slipContext";

export default function PayoutSummary() {
  const { picks, amountCents } = useSlip();
  const multiplier = multiplierFor(picks.length);
  const payout =
    amountCents === null
      ? null
      : potentialPayoutCents(picks.length, amountCents);

  return (
    // aria-live: screen readers read the new payout when it changes.
    <div aria-live="polite">
      <p className="text-[13px] text-muted">
        {multiplier === null
          ? "Add 2 to 6 picks to see your payout"
          : `${picks.length} picks · ${multiplier}x payout`}
      </p>
      <p className="mt-0.5 font-display text-3xl font-bold">
        {payout === null ? (
          <>
            <span aria-hidden="true">—</span>
            <span className="sr-only">No payout yet</span>
          </>
        ) : (
          <>
            <span className="sr-only">Potential payout </span>
            {formatMoney(payout)}
          </>
        )}
      </p>
    </div>
  );
}
