class CreatePicks < ActiveRecord::Migration[8.1]
  def change
    create_table :picks do |t|
      t.references :entry, null: false, foreign_key: true
      t.references :projection, null: false, foreign_key: true
      t.string :direction, null: false
      t.decimal :line, precision: 5, scale: 1, null: false
      t.string :result, null: false, default: "pending"

      t.timestamps
    end
    add_index :picks, [ :entry_id, :projection_id ], unique: true
  end
end
