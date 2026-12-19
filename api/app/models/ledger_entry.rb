class LedgerEntry < ApplicationRecord
  belongs_to :wallet
  belongs_to :reference, polymorphic: true,  optional: true

  enum :kind, {
    deposit: "deposit",
    entry_fee: "entry_fee",
    payout: "payout",
    refund: "refund",
    pack_purchase: "pack_purchase",
    sell_back: "sell_back"
  }
end
