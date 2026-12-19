class CreateEntries < ActiveRecord::Migration[8.1]
  def change
    create_table :entries do |t|
      t.references :user, null: false, foreign_key: true
      t.integer :amount_cents, null: false
      t.integer :potential_payout_cents, null: false
      t.integer :payout_cents, null: false, default: 0
      t.string :status, null: false, default: "pending"
      t.string :idempotency_key, null: false

      t.timestamps
    end
    add_index :entries, [ :user_id, :idempotency_key ], unique: true
    add_check_constraint :entries, "amount_cents BETWEEN 100 AND 10000", name: "entries_amount_range"
  end
end
