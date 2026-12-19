class Wallet < ApplicationRecord
  belongs_to :user
  has_many :ledger_entries

  def ledger_total
    ledger_entries.sum(:amount_cents)
  end
end
