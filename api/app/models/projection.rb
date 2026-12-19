class Projection < ApplicationRecord
  STATS = %w[points rebounds assists threes pra].freeze
  SPORTS = %w[NBA NFL].freeze

  enum :status, { open: "open", locked: "locked", final: "final" }

  validates :player_name, :team, :opponent, :locks_at, presence: true
  validates :sport, inclusion: { in: SPORTS }
  validates :stat, inclusion: { in: STATS }
  validates :line, numericality: { greater_than: 0 }
  validate :line_ends_in_half

  scope :pickable, -> { open.where("locks_at > ?", Time.current) }

  private

  def line_ends_in_half
    errors.add(:line, "must end in .5") if line && line % 1 != 0.5
  end
end
