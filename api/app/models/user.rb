class User < ApplicationRecord
  has_secure_token :api_token

  validates :name, presence: true
end
