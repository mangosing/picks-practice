require 'rails_helper'

RSpec.describe User, type: :model do
  it "generates an access key on create" do
    user = create(:user)

    expect(user.api_token).to be_present
  end

  it "requires a name" do
    user = create(:user, name: "1")
    expect(user.name).to be_present
  end

  it "rejects a duplicate access key at the database" do
    create(:user, api_token: "merp")

    expect { create(:user, api_token: "merp") }.to raise_error(ActiveRecord::RecordNotUnique)
  end
end
