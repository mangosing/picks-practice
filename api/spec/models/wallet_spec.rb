require "rails_helper"

RSpec.describe Wallet, type: :model do
  it "can't go below zero, even when validations are skipped" do
    wallet = create(:wallet)

    expect { wallet.update_column(:balance_cents, -1) }.to raise_error(ActiveRecord::CheckViolation)
  end

  it "allows only one wallet per player" do
    user = create(:user)
    create(:wallet, user:)

    expect { create(:wallet, user:) }.to raise_error(ActiveRecord::RecordNotUnique)
  end

  it "adds up its ledger rows" do
    wallet = create(:wallet)
    # your turn: create two ledger rows on this wallet with the ledger_entry factory
    #   one with amount_cents: 10_000, kind: :deposit
    #   one with amount_cents: -2_500, kind: :entry_fee
    create(:ledger_entry, wallet:, amount_cents: 10_000)
    create(:ledger_entry, wallet:, amount_cents: -2_500)

    expect(wallet.ledger_total).to eq(7_500)
  end
end
