require "rails_helper"

RSpec.describe "GET /api/v1/me", type: :request do
  context "when no Authorization header is provided" do
    it "returns 401 unauthorized" do
      get "/api/v1/me"

      expect(response).to have_http_status(:unauthorized)
      expect(response.parsed_body.dig("error", "code")).to eq("unauthorized")
    end
  end

  context "when a wrong token is provided" do
    it "returns 401 unauthorized" do
      get "/api/v1/me", headers: { "Authorization" => "Bearer nope" }

      expect(response).to have_http_status(:unauthorized)
      expect(response.parsed_body.dig("error", "code")).to eq("unauthorized")
    end
  end

  context "when a valid token is provided" do
    it "returns 200 with that user's id and name" do
      user = User.create!(name: "Alice")

      get "/api/v1/me", headers: { "Authorization" => "Bearer #{user.api_token}" }

      expect(response).to have_http_status(:ok)
      expect(response.parsed_body).to include(
        "id" => user.id,
        "name" => user.name
      )
    end
  end

  context "when multiple users exist" do
    it "authenticates the user matching the token rather than the first row" do
      first_user = User.create!(name: "Player One")
      second_user = User.create!(name: "Player Two")

      get "/api/v1/me", headers: { "Authorization" => "Bearer #{second_user.api_token}" }

      expect(response).to have_http_status(:ok)
      expect(response.parsed_body).to include(
        "id" => second_user.id,
        "name" => "Player Two"
      )
      expect(response.parsed_body["name"]).not_to eq(first_user.name)
    end
  end
end
