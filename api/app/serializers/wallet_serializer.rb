class WalletSerializer
  def initialize(wallet, transactions)
    @wallet = wallet
    @transactions = transactions
  end

  def as_json(*)
    {
      balance_cents: @wallet.balance_cents,
      transactions: @transactions.map do |row|
        { id: row.id, amount_cents: row.amount_cents, kind: row.kind, created_at: row.created_at.iso8601 }
      end
    }
  end
end
