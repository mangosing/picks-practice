FactoryBot.define do
  factory :wallet do
    user
    balance_cents { 0 }
  end
end
