require "rails_helper"

RSpec.describe "POST /api/v1/entries", type: :request do
  let(:wallet) { create(:wallet, balance_cents: 5_000) }
  let(:lebron) { create(:projection) }
  let(:tatum) { create(:projection, player_name: "Jayson Tatum", team: "BOS", opponent: "LAL", line: 26.5) }

  def auth(user)
    { "Authorization" => "Bearer #{user.api_token}" }
  end

  def entry_body(amount_cents: 1_000)
    {
      amount_cents:,
      picks: [
        { projection_id: lebron.id, direction: "more", line: 24.5 },
        { projection_id: tatum.id, direction: "less", line: 26.5 }
      ]
    }
  end

  it "places the entry and returns it with a 201" do
    post "/api/v1/entries", params: { entry: entry_body }, headers: auth(wallet.user), as: :json

    expect(response).to have_http_status(:created)
    expect(response.parsed_body).to include(
      "status" => "pending", "amount_cents" => 1_000, "potential_payout_cents" => 3_000, "payout_cents" => 0
    )
    expect(response.parsed_body["picks"]).to contain_exactly(
      include("projection_id" => lebron.id, "player_name" => "LeBron James", "direction" => "more", "line" => 24.5),
      include("projection_id" => tatum.id, "player_name" => "Jayson Tatum", "direction" => "less", "line" => 26.5)
    )
    expect(wallet.reload.balance_cents).to eq(4_000)
  end

  it "returns a broken rule as 422 with its code and message" do
    post "/api/v1/entries", params: { entry: entry_body(amount_cents: 50_000) }, headers: auth(wallet.user), as: :json

    expect(response).to have_http_status(:unprocessable_content)
    expect(response.parsed_body["error"]).to eq(
      "code" => "invalid_amount", "message" => "The amount must be between $1 and $100."
    )
  end

  it "charges the player from the token, not one named in the body" do
    other = create(:wallet, balance_cents: 5_000)
    post "/api/v1/entries", params: { entry: entry_body.merge(user_id: other.user.id) },
       headers: auth(wallet.user), as: :json
    expect(response).to have_http_status(:created)
    expect(wallet.reload.balance_cents).to eq(4_000)
    expect(other.reload.balance_cents).to eq(5_000)
  end

  it "returns 400 for an empty body" do
    post "/api/v1/entries", params: {}, headers: auth(wallet.user), as: :json

    expect(response).to have_http_status(:bad_request)
    expect(response.parsed_body.dig("error", "code")).to eq("bad_request")
  end

  it "returns 400 for a body that isn't JSON" do
    post "/api/v1/entries", params: "{oops", headers: auth(wallet.user).merge("Content-Type" => "application/json")

    expect(response).to have_http_status(:bad_request)
    expect(response.parsed_body.dig("error", "code")).to eq("bad_request")
  end

  it "returns 401 without a token" do
    post "/api/v1/entries", params: { entry: entry_body }, as: :json

    expect(response).to have_http_status(:unauthorized)
  end
end
