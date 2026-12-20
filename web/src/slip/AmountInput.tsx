import clsx from "clsx";
import { useId, useState } from "react";
import Button from "../components/ui/Button";
import { parseAmount } from "./payout";
import { useSlip, useSlipDispatch } from "./slipContext";

const quickAmounts = [500, 1000, 2500];

// 1050 -> "10.50"
function toDollars(cents: number) {
  return (cents / 100).toFixed(2);
}

export default function AmountInput() {
  const { amountCents } = useSlip();
  const dispatch = useSlipDispatch();
  // The field keeps the raw text, so a half-typed "1." isn't rewritten while typing.
  // The slip only ever gets a valid amount in cents, or null.
  const [text, setText] = useState(
    amountCents === null ? "" : toDollars(amountCents),
  );
  const id = useId();
  const errorId = useId();
  const invalid = parseAmount(text) === null;

  function change(next: string) {
    setText(next);
    dispatch({ type: "setAmount", amountCents: parseAmount(next) });
  }

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[13px] text-muted">
        Entry amount
      </label>
      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute top-1/2 left-3.5 -translate-y-1/2 font-display text-lg font-semibold text-muted"
        >
          $
        </span>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={text}
          onChange={(event) => change(event.target.value)}
          aria-invalid={invalid}
          aria-describedby={invalid ? errorId : undefined}
          className={clsx(
            "h-12 w-full rounded-xl border bg-ground pr-3.5 pl-7 font-display text-lg font-semibold",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
            invalid ? "border-danger" : "border-accent",
          )}
        />
      </div>
      {invalid && (
        <p id={errorId} className="text-[13px] text-lost-ink">
          Enter an amount from $1 to $100.
        </p>
      )}
      <div className="grid grid-cols-3 gap-2">
        {quickAmounts.map((cents) => (
          <Button
            key={cents}
            variant="outline"
            size="sm"
            onClick={() => change(toDollars(cents))}
          >
            ${cents / 100}
          </Button>
        ))}
      </div>
    </div>
  );
}
