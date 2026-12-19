module Api
  module V1
    class PingController < ApplicationController
      skip_before_action :authenticate!

      def show
        render json: { status: "ok", time: Time.current.iso8601 }
      end
    end
  end
end
