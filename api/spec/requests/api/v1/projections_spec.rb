require "rails_helper"

RSpec.describe "GET /api/v1/projections", type: :request do
  let!(:user) { create(:user) } # let! creates it up front, so the query count test doesn't count its INSERT
  let(:headers) { { "Authorization" => "Bearer #{user.api_token}" } }

  def names
    response.parsed_body["projections"].map { |p| p["player_name"] }
  end

  it "lists open lines, soonest game first" do
    create(:projection, player_name: "Late", locks_at: 3.hours.from_now)
    create(:projection, player_name: "Early", locks_at: 1.hour.from_now)

    get "/api/v1/projections", headers: headers

    expect(response).to have_http_status(:ok)
    expect(names).to eq([ "Early", "Late" ])
  end

  it "leaves out a line whose game has started, even if it's still open" do
    create(:projection, player_name: "Started", locks_at: 1.minute.ago)
    create(:projection, player_name: "Upcoming")

    get "/api/v1/projections", headers: headers

    expect(names).to eq([ "Upcoming" ])
  end

  it "leaves out locked and final lines" do
    create(:projection, player_name: "Locked", status: :locked)
    create(:projection, player_name: "Final", status: :final, final_value: 30)
    create(:projection, player_name: "Open")

    get "/api/v1/projections", headers: headers

    expect(names).to eq([ "Open" ])
  end

  it "filters by stat" do
    create(:projection, player_name: "Scorer", stat: "points")
    create(:projection, player_name: "Rebounder", stat: "rebounds", line: 9.5)

    get "/api/v1/projections", params: { stat: "rebounds" }, headers: headers

    expect(names).to eq([ "Rebounder" ])
  end

  it "filters by sport and stat together" do
    create(:projection, player_name: "NBA points", sport: "NBA", stat: "points")
    create(:projection, player_name: "NFL points", sport: "NFL", stat: "points")
    create(:projection, player_name: "NBA assists", sport: "NBA", stat: "assists", line: 6.5)

    get "/api/v1/projections", params: { sport: "NBA", stat: "points" }, headers: headers

    expect(names).to eq([ "NBA points" ])
  end

  it "rejects an unknown stat" do
    get "/api/v1/projections", params: { stat: "dunks" }, headers: headers

    expect(response).to have_http_status(:unprocessable_content)
    expect(response.parsed_body.dig("error", "code")).to eq("invalid_filter")
  end

  it "returns only the fields the board needs, with the line as a number" do
    create(:projection, line: 24.5)

    get "/api/v1/projections", headers: headers

    projection = response.parsed_body["projections"].first
    expect(projection.keys).to contain_exactly(
      "id", "player_name", "team", "opponent", "sport", "stat", "line", "locks_at"
    )
    expect(projection["line"]).to eq(24.5)
  end

  it "runs the same number of queries for 3 lines as for 30" do
    create_list(:projection, 3)
    few = count_queries { get "/api/v1/projections", headers: headers }

    create_list(:projection, 27)
    many = count_queries { get "/api/v1/projections", headers: headers }

    expect(response.parsed_body["projections"].size).to eq(30)
    expect(many).to eq(few)
  end

  it "serves a cached copy for 15 seconds" do
    allow(Rails).to receive(:cache).and_return(ActiveSupport::Cache::MemoryStore.new)
    create(:projection, player_name: "First")

    get "/api/v1/projections", headers: headers
    create(:projection, player_name: "Second")
    get "/api/v1/projections", headers: headers

    expect(names).to eq([ "First" ])

    travel 16.seconds do
      get "/api/v1/projections", headers: headers
    end

    expect(names).to contain_exactly("First", "Second")
  end

  it "returns 401 without a token" do
    get "/api/v1/projections"

    expect(response).to have_http_status(:unauthorized)
  end
end
