import { type ReactNode, useEffect, useReducer } from "react";
import { type SlipState, emptySlip, slipReducer, slipStorageKey } from "./slip";
import { SlipDispatchContext, SlipStateContext } from "./slipContext";

// Reads the saved slip. localStorage can throw (blocked storage) or hold anything, so check it.
function loadSlip(): SlipState {
  try {
    const saved = JSON.parse(
      localStorage.getItem(slipStorageKey) ?? "null",
    ) as Partial<SlipState> | null;
    if (saved && Array.isArray(saved.picks)) return { ...emptySlip, ...saved };
  } catch {
    // Bad JSON or no storage: start with an empty slip.
  }
  return emptySlip;
}

export default function SlipProvider({ children }: { children: ReactNode }) {
  // The third argument runs once, on the first render, instead of on every render.
  const [state, dispatch] = useReducer(slipReducer, undefined, loadSlip);

  useEffect(() => {
    try {
      localStorage.setItem(slipStorageKey, JSON.stringify(state));
    } catch {
      // Storage is full or blocked. The slip still works; it just won't survive a refresh.
    }
  }, [state]);

  return (
    <SlipStateContext value={state}>
      <SlipDispatchContext value={dispatch}>{children}</SlipDispatchContext>
    </SlipStateContext>
  );
}
