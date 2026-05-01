const mongoose = require("mongoose");

const errorLogSchema = new mongoose.Schema({
  message: { type: String, required: true },
  stack: { type: String },
  path: { type: String },
  method: { type: String },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  statusCode: { type: Number, default: 500 },
  timestamp: { type: Date, default: Date.now },
});

// Auto-delete error logs after 30 days
errorLogSchema.index({ timestamp: 1 }, { expireAfterSeconds: 2592000 });

const ErrorLog = mongoose.model("ErrorLog", errorLogSchema);
module.exports = ErrorLog;
