.PHONY: setup check up down logs test spec console routes migrate sh reset test-web test-all lint lint-fix

# First run only: generates the Rails app in ./api (about 2-4 minutes).
setup:
	@if [ -d api ]; then echo "api/ already exists, skipping rails new"; else docker compose --profile setup run --rm bootstrap; fi
	docker compose run --rm api bash -c "bundle install && bin/rails db:prepare"
	@$(MAKE) --no-print-directory check
	@printf "\nSetup done. Run make up, then open http://localhost:5173\n"

# Guards against api/ made by a plain `rails new` instead of make setup:
# that skips the template (no RSpec) and nests a second git repo.
check:
	@if [ -d api/.git ]; then echo "api/.git exists: api/ is a nested git repo. If it has no commits you need, run: rm -rf api/.git"; exit 1; fi
	@if [ ! -f api/spec/rails_helper.rb ]; then echo "api/spec is missing: the Rails template was not applied. Run: cp templates/rails_template.rb api/tmp/ && docker compose run --rm api bin/rails app:template LOCATION=tmp/rails_template.rb"; exit 1; fi

# Start everything: Postgres, Redis, Rails API, Sidekiq, React.
up:
	docker compose up

down:
	docker compose down

logs:
	docker compose logs -f api sidekiq

# Run the whole RSpec suite, or one file: make test F=spec/requests/api/v1/ping_spec.rb
test: check
	docker compose run --rm -e RAILS_ENV=test api bash -c "bin/rails db:test:prepare >/dev/null && bundle exec rspec $(F)"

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

# Empty every table and reload the sample data (db/seeds.rb). Works while `make up` is running.
reset:
	docker compose run --rm api bin/rails db:seed:replant

test-web:
	docker compose exec web npm run test:run

test-all:
	$(MAKE) test
	$(MAKE) test-web

# Check style on both sides. Stops at the first failure. Needs `make up`.
lint:
	docker compose exec api bin/rubocop
	docker compose exec web npm run lint
	docker compose exec web npm run format:check

# Fix everything that can be fixed safely.
lint-fix:
	docker compose exec api bin/rubocop -a
	docker compose exec web npm run lint -- --fix
	docker compose exec web npm run format