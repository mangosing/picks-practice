class ApplicationController < ActionController::API
  include Authentication

  # params.expect raises this when a required key is missing.
  rescue_from ActionController::ParameterMissing do |error|
    render json: { error: { code: "bad_request", message: "The request is missing #{error.param}." } },
           status: :bad_request
  end

  # Raised when the body says it's JSON but isn't.
  rescue_from ActionDispatch::Http::Parameters::ParseError do
    render json: { error: { code: "bad_request", message: "The request body isn't valid JSON." } },
           status: :bad_request
  end
end
