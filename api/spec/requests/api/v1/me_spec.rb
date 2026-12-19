require "rails_helper"

RSpec.describe "GET /api/v1/me", type: :request do
  it "return a 401 unauthorized error" do
    get "/api/v1/me"

    expect(response).to have_http_status(:unauthorized)
    expect(response.parsed_body.dig("error", "code")).to eq("unauthorized")
  end
end

