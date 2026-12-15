# Applied by `rails new` during `make setup`.
# Adds RSpec, FactoryBot, Sidekiq and Bullet, plus one ping endpoint
# and its request spec, so Day 1 ends with a green test.

gem "sidekiq"

gem_group :development, :test do
  gem "rspec-rails"
  gem "factory_bot_rails"
end

gem_group :development do
  gem "bullet"
end

# Bullet flags N+1 queries in the log (Day 6).
environment <<~RUBY, env: "development"
  config.after_initialize do
    Bullet.enable = true
    Bullet.rails_logger = true
  end
RUBY

# Background jobs run through Sidekiq. Sidekiq reads REDIS_URL on its own.
environment 'config.active_job.queue_adapter = :sidekiq'

route <<~RUBY
  namespace :api do
    namespace :v1 do
      get "ping", to: "ping#show"
    end
  end
RUBY

file "app/controllers/api/v1/ping_controller.rb", <<~RUBY
  module Api
    module V1
      class PingController < ApplicationController
        def show
          render json: { status: "ok", time: Time.current.iso8601 }
        end
      end
    end
  end
RUBY

after_bundle do
  generate "rspec:install"

  inject_into_file "spec/rails_helper.rb", after: "RSpec.configure do |config|\n" do
    "  config.include FactoryBot::Syntax::Methods\n"
  end

  file "spec/factories/.keep", ""

  file "spec/requests/api/v1/ping_spec.rb", <<~RUBY
    require "rails_helper"

    RSpec.describe "GET /api/v1/ping", type: :request do
      it "returns ok" do
        get "/api/v1/ping"

        expect(response).to have_http_status(:ok)
        expect(response.parsed_body["status"]).to eq("ok")
      end
    end
  RUBY
end
