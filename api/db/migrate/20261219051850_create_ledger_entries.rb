class CreateLedgerEntries < ActiveRecord::Migration[8.1]
  def change
    create_table :ledger_entries do |t|
      t.references :wallet, null: false, foreign_key: true
      t.integer :amount_cents, null: false
      t.string :kind, null: false
      t.references :reference, polymorphic: true

      t.timestamps
    end
  end
end
