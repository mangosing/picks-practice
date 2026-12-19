module Api
  module V1
    class MeController < ApplicationController
      skip_before_action :authenticate!

      def show
        render json: { id: current_user.id, name: current_user.name }
      end
    end
  end
end
