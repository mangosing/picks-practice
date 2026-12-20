class EntrySerializer
  def initialize(entry)
    @entry = entry
  end

  def as_json(*)
    {
      id: @entry.id,
      status: @entry.status,
      amount_cents: @entry.amount_cents,
      potential_payout_cents: @entry.potential_payout_cents,
      payout_cents: @entry.payout_cents,
      created_at: @entry.created_at.iso8601,
      # sort_by instead of order(:id), so picks loaded ahead of time (E6-4) aren't queried again.
      picks: @entry.picks.sort_by(&:id).map do |pick|
        {
          id: pick.id,
          projection_id: pick.projection_id,
          player_name: pick.projection.player_name,
          team: pick.projection.team,
          stat: pick.projection.stat,
          direction: pick.direction,
          line: pick.line.to_f,
          result: pick.result
        }
      end
    }
  end
end
