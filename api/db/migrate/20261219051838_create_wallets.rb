class CreateWallets < ActiveRecord::Migration[8.1]
  def change
    create_table :wallets do |t|
      t.references :user, null: false, foreign_key: true, index: { unique: true }
      t.integer :balance_cents, null: false, default: 0

      t.timestamps
    end
    add_check_constraint :wallets, "balance_cents >= 0", name: "wallets_balance_non_negative"
  end
end
