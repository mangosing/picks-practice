import { type Dispatch, createContext, useContext } from "react";
import type { SlipAction, SlipState } from "./slip";

// Two contexts: a component that only dispatches (a More button) doesn't re-render when the slip changes.
export const SlipStateContext = createContext<SlipState | null>(null);
export const SlipDispatchContext = createContext<Dispatch<SlipAction> | null>(
  null,
);

export function useSlip(): SlipState {
  const state = useContext(SlipStateContext);
  if (!state) throw new Error("useSlip must be used inside <SlipProvider>");
  return state;
}

export function useSlipDispatch(): Dispatch<SlipAction> {
  const dispatch = useContext(SlipDispatchContext);
  if (!dispatch) {
    throw new Error("useSlipDispatch must be used inside <SlipProvider>");
  }
  return dispatch;
}
