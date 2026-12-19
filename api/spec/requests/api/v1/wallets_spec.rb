require "rails_helper"

RSpec.describe "GET /api/v1/wallet", type: :request do
  def auth(user)
    { "Authorization" => "Bearer #{user.api_token}" }
  end

  it "returns the balance and recent transactions" do
    wallet = create(:wallet, balance_cents: 10_000)
    create(:ledger_entry, wallet: wallet, amount_cents: 10_000, kind: :deposit)

    get "/api/v1/wallet", headers: auth(wallet.user)

    expect(response).to have_http_status(:ok)
    expect(response.parsed_body["balance_cents"]).to eq(10_000)
    expect(response.parsed_body["transactions"].first)
      .to include("amount_cents" => 10_000, "kind" => "deposit")
  end

  it "lists the newest 20, newest first" do
    wallet = create(:wallet)
    rows = create_list(:ledger_entry, 21, wallet: wallet)

    get "/api/v1/wallet", headers: auth(wallet.user)

    ids = response.parsed_body["transactions"].map { |t| t["id"] }

    expect(ids.size).to eq(20)
    expect(ids.first).to eq(rows.last.id)
  end

  it "only shows the signed-in player's wallet" do
    mine = create(:wallet, balance_cents: 500)
    create(:wallet, balance_cents: 9_000)

    get "/api/v1/wallet", headers: auth(mine.user)

    expect(response.parsed_body["balance_cents"]).to eq(500)
  end

  it "returns 401 without a token" do
    get "/api/v1/wallet"

    expect(response).to have_http_status(:unauthorized)
  end
end
