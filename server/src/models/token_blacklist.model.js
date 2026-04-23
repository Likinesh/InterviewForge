const mongoose = require("mongoose");

const tokenBlacklistSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "Token is required to be added to blacklist"],
    },
  },
  {
    timestamps: true,
  },
);

const TokenBlacklist = mongoose.model("blacklistTokens", tokenBlacklistSchema);
module.exports = TokenBlacklist;
