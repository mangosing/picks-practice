FactoryBot.define do
  factory :entry do
    user
    amount_cents { 1_000 }
    potential_payout_cents { 3_000 }
    idempotency_key { SecureRandom.uuid }
  end
end
