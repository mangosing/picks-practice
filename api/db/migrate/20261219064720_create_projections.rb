class CreateProjections < ActiveRecord::Migration[8.1]
  def change
    create_table :projections do |t|
      t.string :player_name, null: false
      t.string :team, null: false
      t.string :opponent, null: false
      t.string :sport, null: false
      t.string :stat, null: false
      t.decimal :line, precision: 5, scale: 1, null: false
      t.datetime :locks_at, null: false
      t.decimal :final_value, precision: 6, scale: 1
      t.string :status, null: false, default: "open"

      t.timestamps
    end
    add_index :projections, [ :status, :locks_at ]
    add_check_constraint :projections, "line > 0 AND line % 1 = 0.5", name: "projections_line_ends_in_half"
  end
end
