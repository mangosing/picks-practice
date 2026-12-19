module Authentication
  extend ActiveSupport::Concern
  include ActionController::HttpAuthentication::Token::ControllerMethods

  included { before_action :authenticate! }

  private

  attr_reader :current_user

  def authenticate!
    @current_user = authenticate_with_http_token { |token, _| User.find_by(api_token: token) }
    return if @current_user

    render json: { error: { code: "unauthorized", message: "Sign in to continue." } }, status: :unauthorized
  end
end
