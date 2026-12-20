module Api
  module V1
    class ProjectionsController < ApplicationController
      CACHE_TTL = 15.seconds

      def index
        sport = params[:sport].presence
        stat = params[:stat].presence

        if (sport && Projection::SPORTS.exclude?(sport)) || (stat && Projection::STATS.exclude?(stat))
          return render json: { error: { code: "invalid_filter", message: "Unknown sport or stat." } },
                        status: :unprocessable_content
        end

        projections = Rails.cache.fetch([ "projections/v1", sport, stat ], expires_in: CACHE_TTL) do
          scope = Projection.pickable.order(:locks_at, :player_name, :id)
          scope = scope.where(sport: sport) if sport
          scope = scope.where(stat: stat) if stat
          scope.map { |projection| ProjectionSerializer.new(projection).as_json }
        end

        render json: { projections: projections }
      end
    end
  end
end
