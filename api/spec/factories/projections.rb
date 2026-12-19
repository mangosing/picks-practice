FactoryBot.define do
  factory :projection do
    player_name { "LeBron James" }
    team { "LAL" }
    opponent { "BOS" }
    sport { "NBA" }
    stat { "points" }
    line { 24.5 }
    locks_at { 2.hours.from_now }
  end
end
