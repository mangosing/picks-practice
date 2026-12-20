import AmountInput from "../slip/AmountInput";
import PayoutSummary from "../slip/PayoutSummary";
import { MAX_PICKS } from "../slip/slip";
import { useSlip } from "../slip/slipContext";

// For now: the amount and the payout. E4-5 adds the picks and the Place entry button.
export default function SlipPage() {
  const { picks } = useSlip();

  return (
    <div className="flex max-w-md flex-col gap-5">
      <div className="flex items-baseline justify-between">
        <h1 className="font-display text-2xl font-bold">Entry slip</h1>
        <span className="text-[13px] text-muted">
          {picks.length} of {MAX_PICKS} picks
        </span>
      </div>
      <AmountInput />
      <PayoutSummary />
    </div>
  );
}
