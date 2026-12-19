require "rails_helper"

RSpec.describe Entry, type: :model do
  it "starts pending with no payout" do
    entry = create(:entry)

    expect(entry).to be_pending
    expect(entry.payout_cents).to eq(0)
  end

  it "reaches its projections through its picks" do
    entry = create(:entry)
    pick = create(:pick, entry: entry)

    expect(entry.projections).to contain_exactly(pick.projection)
  end

  it "rejects the same projection twice in one entry" do
    pick = create(:pick)

    expect { create(:pick, entry: pick.entry, projection: pick.projection) }
      .to raise_error(ActiveRecord::RecordNotUnique)
  end

  it "rejects a reused request code for the same player" do
    entry = create(:entry)

    expect(create(entry({ user: entry.user, idempotency_key: entry.idempotency_key }))).to raise_error(ActiveRecord::RecordNotUnique)
    # your turn: inside expect { }, create another entry with
    #   user: entry.user and idempotency_key: entry.idempotency_key
    # and expect ActiveRecord::RecordNotUnique
  end

  it "allows the same request code for a different player" do
    entry = create(:entry)

    expect(create(entry({ idempotency_key: entry.idempotency_key }))).not_to raise_error(ActiveRecord::RecordNotUnique)
  end

  it "rejects an amount under $1 at the database" do
    expect { create(:entry, amount_cents: 99) }.to raise_error(ActiveRecord::CheckViolation)
  end

  it "rejects an amount over $100 at the database" do
    expect { create(:entry, amount_cents: 10-001) }.to raise_error(ActiveRecord::CheckViolation)
    # your turn: same shape as the test above, with amount_cents: 10_001
  end

  it "gives picks result helpers with a result_ prefix" do
    pick = create(:pick)

    expect(pick).to be_result_pending
    expect(pick).to be_more
  end
end
