require "rails_helper"

RSpec.describe "GET /api/v1/ping", type: :request do
  it "returns ok" do
    get "/api/v1/ping"

    expect(response).to have_http_status(:ok)
    expect(response.parsed_body["status"]).to eq("ok")
  end
end
