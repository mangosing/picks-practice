class ProjectionSerializer
  def initialize(projection)
    @projection = projection
  end

  # Only what the board shows. final_value and status stay private.
  def as_json(*)
    {
      id: @projection.id,
      player_name: @projection.player_name,
      team: @projection.team,
      opponent: @projection.opponent,
      sport: @projection.sport,
      stat: @projection.stat,
      line: @projection.line.to_f,
      locks_at: @projection.locks_at.iso8601
    }
  end
end
