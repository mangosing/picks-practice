FactoryBot.define do
  factory :pick do
    entry
    projection
    direction { :more }
    line { projection.line }
  end
end
