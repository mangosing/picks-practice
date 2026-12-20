require "rails_helper"

RSpec.describe PlaceEntry do
  let(:wallet) { create(:wallet, balance_cents: 5_000) }
  let(:lebron) { create(:projection) }
  let(:tatum) { create(:projection, player_name: "Jayson Tatum", team: "BOS", opponent: "LAL", line: 26.5) }
  let(:two_picks) do
    [ { projection_id: lebron.id, direction: "more" }, { projection_id: tatum.id, direction: "less" } ]
  end

  def place(picks: two_picks, amount_cents: 1_000)
    PlaceEntry.new(user: wallet.user, picks:, amount_cents:, idempotency_key: SecureRandom.uuid).call
  end

  # Expects PlaceEntry::Error with this code.
  def expect_error(code, &block)
    expect(&block).to raise_error(PlaceEntry::Error) { |error| expect(error.code).to eq(code) }
  end

  it "charges the wallet and saves the entry with its picks" do
    entry = place

    expect(wallet.reload.balance_cents).to eq(4_000)
    expect(entry).to have_attributes(amount_cents: 1_000, potential_payout_cents: 3_000, user: wallet.user)
    expect(entry.picks.map { |pick| [ pick.projection, pick.direction, pick.line ] })
      .to contain_exactly([ lebron, "more", 24.5 ], [ tatum, "less", 26.5 ])
    expect(wallet.ledger_entries.sole)
      .to have_attributes(amount_cents: -1_000, kind: "entry_fee", reference: entry)
  end

  it "pays more for more picks" do
    davis = create(:projection, player_name: "Anthony Davis", stat: "rebounds", line: 11.5)
    picks = two_picks + [ { projection_id: davis.id, direction: "more" } ]

    expect(place(picks:).potential_payout_cents).to eq(5_000)
  end

  it "rejects fewer than 2 picks" do
    expect_error(:too_few_picks) { place(picks: two_picks.first(1)) }
  end

  it "rejects more than 6 picks" do
    picks = (1..7).map { |id| { projection_id: id, direction: "more" } }

    expect_error(:too_many_picks) { place(picks:) }
  end

  it "rejects an amount under $1 or over $100" do
    expect_error(:invalid_amount) { place(amount_cents: 99) }
    expect_error(:invalid_amount) { place(amount_cents: 10_001) }
  end

  it "rejects a direction that isn't more or less" do
    picks = [ two_picks.first, { projection_id: tatum.id, direction: "sideways" } ]

    expect_error(:invalid_pick) { place(picks:) }
  end

  it "rejects two picks on the same player" do
    lebron_rebounds = create(:projection, stat: "rebounds", line: 7.5)
    picks = two_picks + [ { projection_id: lebron_rebounds.id, direction: "more" } ]

    expect_error(:duplicate_player) { place(picks:) }
  end

  it "rejects picks that are all on one team" do
    davis = create(:projection, player_name: "Anthony Davis", stat: "rebounds", line: 11.5)
    picks = [ two_picks.first, { projection_id: davis.id, direction: "more" } ]

    expect_error(:one_team) { place(picks:) }
  end

  it "rejects a game that has started" do
    tatum.update!(locks_at: 1.minute.ago)

    expect_error(:game_started) { place }
  end

  it "rejects an entry the wallet can't cover, and changes nothing" do
    wallet.update!(balance_cents: 500)
    expect_error(:insufficient_funds) { place(amount_cents: 1_000) }
    expect(Entry.count).to eq(0)
    expect(wallet.reload.balance_cents).to eq(500)
  end

  it "undoes everything if a write fails partway" do
    allow_any_instance_of(LedgerEntry).to receive(:save!).and_raise(ActiveRecord::ActiveRecordError, "disk full")

    expect { place }.to raise_error(ActiveRecord::ActiveRecordError, "disk full")
    expect(Entry.count).to eq(0)
    expect(Pick.count).to eq(0)
    expect(wallet.reload.balance_cents).to eq(5_000)
  end
end
