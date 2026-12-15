.PHONY: setup up down logs test spec console routes migrate sh reset

# First run only: generates the Rails app in ./api (about 2-4 minutes).
setup:
	@if [ -d api ]; then echo "api/ already exists, skipping rails new"; else docker compose --profile setup run --rm bootstrap; fi
	docker compose run --rm api bash -c "bundle install && bin/rails db:prepare"
	@printf "\nSetup done. Run make up, then open http://localhost:5173\n"

# Start everything: Postgres, Redis, Rails API, Sidekiq, React.
up:
	docker compose up

down:
	docker compose down

logs:
	docker compose logs -f api sidekiq

# Run the whole RSpec suite, or one file: make test F=spec/requests/api/v1/ping_spec.rb
test:
	docker compose run --rm -e RAILS_ENV=test api bash -c "bin/rails db:prepare >/dev/null && bundle exec rspec $(F)"

spec: test

console:
	docker compose run --rm api bin/rails console

routes:
	docker compose run --rm api bin/rails routes -g api

migrate:
	docker compose run --rm api bin/rails db:migrate

# A shell inside the Rails container, for generators: bin/rails g model Wallet ...
sh:
	docker compose run --rm api bash

# Wipe the databases and start over.
reset:
	docker compose run --rm api bin/rails db:drop db:prepare
