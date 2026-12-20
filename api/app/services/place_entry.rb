# Places an entry: checks the rules, takes the money and saves the entry with its picks,
# all in one transaction. Returns the entry, or raises PlaceEntry::Error with a code.
class PlaceEntry
  class Error < StandardError
    attr_reader :code, :details

    def initialize(code, message, details: nil)
      @code = code
      @details = details
      super(message)
    end
  end

  # picks: an array of hashes like { projection_id: 1, direction: "more" }
  def initialize(user:, picks:, amount_cents:, idempotency_key:)
    @user = user
    @picks = picks
    @amount_cents = amount_cents
    @idempotency_key = idempotency_key
  end

  def call
    check_shape!

    ActiveRecord::Base.transaction do
      projections = load_projections!
      check_players_and_teams!(projections)

      # Waits here if another request holds this wallet, so two entries can't both spend the same money.
      wallet = @user.wallet.lock!
      if wallet.balance_cents < @amount_cents
        raise Error.new(:insufficient_funds, "Not enough money in your wallet.")
      end

      entry = @user.entries.create!(
        amount_cents: @amount_cents,
        potential_payout_cents: @amount_cents * Entry::MULTIPLIERS.fetch(@picks.size),
        idempotency_key: @idempotency_key
      )

      @picks.each do |pick|
        projection = projections.fetch(pick[:projection_id])
        entry.picks.create!(projection:, direction: pick[:direction], line: projection.line)
      end

      # Every balance change gets a ledger row in the same transaction.
      wallet.update!(balance_cents: wallet.balance_cents - @amount_cents)
      wallet.ledger_entries.create!(amount_cents: -@amount_cents, kind: :entry_fee, reference: entry)

      entry
    end
  end

  private

  # Checks that don't need the database, so a bad request never opens a transaction.
  def check_shape!
    raise Error.new(:too_few_picks, "An entry needs at least 2 picks.") if @picks.size < 2
    raise Error.new(:too_many_picks, "An entry can have at most 6 picks.") if @picks.size > 6

    unless @amount_cents.is_a?(Integer) && Entry::AMOUNT_RANGE.cover?(@amount_cents)
      raise Error.new(:invalid_amount, "The amount must be between $1 and $100.")
    end

    valid = @picks.all? do |pick|
      pick[:projection_id].is_a?(Integer) && Pick.directions.key?(pick[:direction].to_s)
    end
    raise Error.new(:invalid_pick, "Each pick needs a line and More or Less.") unless valid
  end

  # Returns { projection_id => projection }, for lines that can still be picked.
  def load_projections!
    ids = @picks.map { |pick| pick[:projection_id] }.uniq
    projections = Projection.pickable.where(id: ids).index_by(&:id)

    # A missing id is a line that locked or was taken off the board.
    if projections.size < ids.size
      raise Error.new(:game_started, "One of your games already started. Remove that pick.")
    end

    projections
  end

  def check_players_and_teams!(projections)
    chosen = @picks.map { |pick| projections.fetch(pick[:projection_id]) }

    if chosen.map(&:player_name).uniq.size < chosen.size
      raise Error.new(:duplicate_player, "You can only pick each player once.")
    end

    if chosen.map(&:team).uniq.size < 2
      raise Error.new(:one_team, "Pick players from at least 2 teams.")
    end
  end
end
