module Api
  module V1
    class EntriesController < ApplicationController
      def create
        entry = PlaceEntry.new(
          user: current_user,
          picks: entry_params.fetch(:picks, []).map { |pick| pick.to_h.symbolize_keys },
          amount_cents: entry_params[:amount_cents],
          # Temporary: E5-1 makes the Idempotency-Key header required.
          idempotency_key: request.headers["Idempotency-Key"].presence || SecureRandom.uuid
        ).call

        render json: EntrySerializer.new(entry).as_json, status: :created
      rescue PlaceEntry::Error => e
        render json: { error: { code: e.code, message: e.message, details: e.details }.compact },
               status: :unprocessable_content
      end

      private

      # Only these keys get through. Anything else in the body, like a user_id, is dropped.
      def entry_params
        params.expect(entry: [ :amount_cents, picks: [ [ :projection_id, :direction, :line ] ] ])
      end
    end
  end
end
