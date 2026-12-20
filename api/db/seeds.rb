# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

PLAYERS = {
  "Alice" => "dev-token-alice",
  "Ben" => "dev-token-ben",
  "Cam" => "dev-token-cam"
}.freeze

# Each game: [home, away, [[player, team, stat, line], ...]]
GAMES = [
  [ "LAL", "BOS", [
    [ "LeBron James", "LAL", "points", 24.5 ],
    [ "Anthony Davis", "LAL", "rebounds", 11.5 ],
    [ "Austin Reaves", "LAL", "assists", 5.5 ],
    [ "Jayson Tatum", "BOS", "points", 26.5 ],
    [ "Jaylen Brown", "BOS", "threes", 2.5 ]
  ] ],
  [ "GSW", "DEN", [
    [ "Stephen Curry", "GSW", "threes", 4.5 ],
    [ "Draymond Green", "GSW", "assists", 6.5 ],
    [ "Jonathan Kuminga", "GSW", "points", 16.5 ],
    [ "Nikola Jokic", "DEN", "pra", 50.5 ],
    [ "Jamal Murray", "DEN", "points", 21.5 ]
  ] ],
  [ "MIL", "PHI", [
    [ "Giannis Antetokounmpo", "MIL", "points", 30.5 ],
    [ "Damian Lillard", "MIL", "threes", 3.5 ],
    [ "Brook Lopez", "MIL", "rebounds", 5.5 ],
    [ "Joel Embiid", "PHI", "rebounds", 10.5 ],
    [ "Tyrese Maxey", "PHI", "points", 25.5 ]
  ] ],
  [ "DAL", "PHX", [
    [ "Luka Doncic", "DAL", "pra", 48.5 ],
    [ "Kyrie Irving", "DAL", "points", 24.5 ],
    [ "Dereck Lively II", "DAL", "rebounds", 8.5 ],
    [ "Kevin Durant", "PHX", "points", 27.5 ],
    [ "Devin Booker", "PHX", "assists", 6.5 ]
  ] ],
  [ "NYK", "MIA", [
    [ "Jalen Brunson", "NYK", "points", 26.5 ],
    [ "Karl-Anthony Towns", "NYK", "rebounds", 12.5 ],
    [ "Josh Hart", "NYK", "assists", 5.5 ],
    [ "Bam Adebayo", "MIA", "rebounds", 9.5 ],
    [ "Tyler Herro", "MIA", "threes", 3.5 ]
  ] ],
  [ "OKC", "MIN", [
    [ "Shai Gilgeous-Alexander", "OKC", "points", 31.5 ],
    [ "Chet Holmgren", "OKC", "rebounds", 8.5 ],
    [ "Jalen Williams", "OKC", "assists", 5.5 ],
    [ "Anthony Edwards", "MIN", "points", 27.5 ],
    [ "Rudy Gobert", "MIN", "rebounds", 11.5 ]
  ] ],
  [ "SAC", "MEM", [
    [ "Domantas Sabonis", "SAC", "pra", 40.5 ],
    [ "De'Aaron Fox", "SAC", "points", 25.5 ],
    [ "Keegan Murray", "SAC", "threes", 2.5 ],
    [ "Ja Morant", "MEM", "assists", 7.5 ],
    [ "Jaren Jackson Jr.", "MEM", "points", 22.5 ]
  ] ],
  [ "CLE", "ORL", [
    [ "Donovan Mitchell", "CLE", "points", 26.5 ],
    [ "Evan Mobley", "CLE", "rebounds", 9.5 ],
    [ "Darius Garland", "CLE", "assists", 6.5 ],
    [ "Paolo Banchero", "ORL", "pra", 37.5 ],
    [ "Franz Wagner", "ORL", "points", 22.5 ]
  ] ]
].freeze

PLAYERS.each do |name, token|
  user = User.create!(name:, api_token: token)
  wallet = user.create_wallet!(balance_cents: 10_000)
  wallet.ledger_entries.create!(amount_cents: 10_000, kind: :deposit)
end

GAMES.each_with_index do |(home, away, lines), i|
  locks_at = Time.current.beginning_of_hour + (i + 2).hours

  lines.each do |player_name, team, stat, line|
    Projection.create!(
      player_name:, team:, stat:, line:, locks_at:,
      opponent: team == home ? away : home,
      sport: "NBA"
    )
  end
end

puts "Seeded #{User.count} players and #{Projection.count} projections."
PLAYERS.each { |name, token| puts "  #{name}: #{token}" }
