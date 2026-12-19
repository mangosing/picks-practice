require "rails_helper"

RSpec.describe Projection, type: :model do
  describe ".pickable" do
    it "includes an open projection that locks in the future" do
      projection = create(:projection)

      expect(Projection.pickable).to contain_exactly(projection)
    end

    it "skips a projection whose lock time has passed, even if still open" do
      create(:projection, locks_at: 2.minutes.ago)

      expect(Projection.pickable).to be_empty
    end

    it "skips a final projection" do
      create(:projection, status: :final, final_value: 31)

      expect(Projection.pickable).to be_empty
    end
  end

  describe "validations" do
    it "is valid from the factory" do
      expect(build(:projection)).to be_valid
    end

    it "rejects a missing player" do
      expect(build(:projection, player_name: "")).not_to be_valid
    end

    it "rejects an unknown stat" do
      expect(build(:projection, stat: "dunks")).not_to be_valid
    end

    it "rejects a line of zero" do
      expect(build(:projection, line: 0)).not_to be_valid
    end

    it "rejects a whole-number line" do
      expect(build(:projection, line: 25)).not_to be_valid
      # your turn: same shape, with line: 25
    end

    it "rejects a whole-number line at the database too" do
      projection = create(:projection)

      expect { projection.update_column(:line, 25) }.to raise_error(ActiveRecord::CheckViolation)
    end
  end
end
