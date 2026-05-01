const mongoose = require("mongoose");

const requestLogSchema = new mongoose.Schema({
  method: { type: String, required: true },
  path: { type: String, required: true },
  statusCode: { type: Number },
  responseTime: { type: Number }, // in ms
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  ip: { type: String },
  userAgent: { type: String },
  timestamp: { type: Date, default: Date.now },
});

// Auto-delete logs after 30 days
requestLogSchema.index({ timestamp: 1 }, { expireAfterSeconds: 2592000 });
// Index for analytics queries
requestLogSchema.index({ path: 1, timestamp: -1 });

const RequestLog = mongoose.model("RequestLog", requestLogSchema);
module.exports = RequestLog;
