class Pick < ApplicationRecord
  belongs_to :entry
  belongs_to :projection

  enum :direction, { more: "more", less: "less" }
  enum :result, { pending: "pending", hit: "hit", miss: "miss", void: "void" }, prefix: true
end
