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

// Auto-delete blacklisted tokens after 24 hours (matches JWT expiry)
tokenBlacklistSchema.index({ createdAt: 1 }, { expireAfterSeconds: 86400 });

const TokenBlacklist = mongoose.model("blacklistTokens", tokenBlacklistSchema);
module.exports = TokenBlacklist;