class Entry < ApplicationRecord
  belongs_to :user

  has_many :picks, dependent: :destroy
  has_many :projections, through: :picks

  enum :status, { pending: "pending", won: "won", lost: "lost", refunded: "refunded" }
end
