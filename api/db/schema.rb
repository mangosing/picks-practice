# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_12_19_161705) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "entries", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.integer "amount_cents", null: false
    t.integer "potential_payout_cents", null: false
    t.integer "payout_cents", default: 0, null: false
    t.string "status", default: "pending", null: false
    t.string "idempotency_key", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id", "idempotency_key"], name: "index_entries_on_user_id_and_idempotency_key", unique: true
    t.index ["user_id"], name: "index_entries_on_user_id"
    t.check_constraint "amount_cents >= 100 AND amount_cents <= 10000", name: "entries_amount_range"
  end

  create_table "ledger_entries", force: :cascade do |t|
    t.bigint "wallet_id", null: false
    t.integer "amount_cents", null: false
    t.string "kind", null: false
    t.string "reference_type"
    t.bigint "reference_id"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["reference_type", "reference_id"], name: "index_ledger_entries_on_reference"
    t.index ["wallet_id"], name: "index_ledger_entries_on_wallet_id"
  end

  create_table "picks", force: :cascade do |t|
    t.bigint "entry_id", null: false
    t.bigint "projection_id", null: false
    t.string "direction", null: false
    t.decimal "line", precision: 5, scale: 1, null: false
    t.string "result", default: "pending", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["entry_id", "projection_id"], name: "index_picks_on_entry_id_and_projection_id", unique: true
    t.index ["entry_id"], name: "index_picks_on_entry_id"
    t.index ["projection_id"], name: "index_picks_on_projection_id"
  end

  create_table "projections", force: :cascade do |t|
    t.string "player_name", null: false
    t.string "team", null: false
    t.string "opponent", null: false
    t.string "sport", null: false
    t.string "stat", null: false
    t.decimal "line", precision: 5, scale: 1, null: false
    t.datetime "locks_at", null: false
    t.decimal "final_value", precision: 6, scale: 1
    t.string "status", default: "open", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["status", "locks_at"], name: "index_projections_on_status_and_locks_at"
    t.check_constraint "line > 0::numeric AND (line % 1::numeric) = 0.5", name: "projections_line_ends_in_half"
  end

  create_table "users", force: :cascade do |t|
    t.string "name", null: false
    t.string "api_token", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["api_token"], name: "index_users_on_api_token", unique: true
  end

  create_table "wallets", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.integer "balance_cents", default: 0, null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["user_id"], name: "index_wallets_on_user_id", unique: true
    t.check_constraint "balance_cents >= 0", name: "wallets_balance_non_negative"
  end

  add_foreign_key "entries", "users"
  add_foreign_key "ledger_entries", "wallets"
  add_foreign_key "picks", "entries"
  add_foreign_key "picks", "projections"
  add_foreign_key "wallets", "users"
end
