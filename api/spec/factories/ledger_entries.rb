FactoryBot.define do
  factory :ledger_entry do
    wallet
    amount_cents { 1_000 }
    kind { :deposit }
  end
end
