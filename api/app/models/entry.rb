class Entry < ApplicationRecord
  # Practice payouts: number of picks => multiplier. The website shows the same table.
  MULTIPLIERS = { 2 => 3, 3 => 5, 4 => 10, 5 => 20, 6 => 35 }.freeze
  # $1 to $100, in cents. The entries_amount_range check constraint says the same.
  AMOUNT_RANGE = (100..10_000)

  belongs_to :user

  has_many :picks, dependent: :destroy
  has_many :projections, through: :picks

  enum :status, { pending: "pending", won: "won", lost: "lost", refunded: "refunded" }
end
