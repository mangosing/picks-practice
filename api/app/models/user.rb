class User < ApplicationRecord
  has_secure_token :api_token
  has_one :wallet
  has_many :entries

  validates :name, presence: true
end
