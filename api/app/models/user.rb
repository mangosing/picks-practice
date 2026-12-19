class User < ApplicationRecord
  has_secure_token :api_token
  has_one :wallet

  validates :name, presence: true
end
