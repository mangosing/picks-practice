module Api
  module V1
    class WalletsController < ApplicationController
      def show
        wallet = current_user.wallet
        transactions = wallet.ledger_entries.order(id: :desc).limit(20)

        render json: WalletSerializer.new(wallet, transactions).as_json
      end
    end
  end
end
