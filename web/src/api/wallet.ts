import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "../lib/api";

// Matches GET /api/v1/wallet (api/app/serializers/wallet_serializer.rb)
export type TransactionKind =
  "deposit" | "entry_fee" | "payout" | "refund" | "pack_purchase" | "sell_back";

export type Transaction = {
  id: number;
  amount_cents: number;
  kind: TransactionKind;
  created_at: string;
};

export type Wallet = {
  balance_cents: number;
  transactions: Transaction[];
};

export const walletQueryKey = ["wallet"];

export function useWallet() {
  return useQuery({
    queryKey: walletQueryKey,
    queryFn: () => apiFetch<Wallet>("/wallet"),
  });
}
