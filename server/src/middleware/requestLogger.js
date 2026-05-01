const RequestLog = require("../models/requestLog.model");

function requestLogger(req, res, next) {
  const start = Date.now();

  // Hook into response finish event
  res.on("finish", async () => {
    try {
      await RequestLog.create({
        method: req.method,
        path: req.originalUrl,
        statusCode: res.statusCode,
        responseTime: Date.now() - start,
        userId: req.user?.id || null,
        ip: req.ip,
        userAgent: req.get("User-Agent"),
      });
    } catch (err) {
      // Silently fail — logging should never crash the app
      console.error("Request logging failed:", err.message);
    }
  });

  next();
}

module.exports = requestLogger;
