const ErrorLog = require("../models/errorLog.model");

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  // Log the error to database
  ErrorLog.create({
    message: err.message,
    stack: err.stack,
    path: req.originalUrl,
    method: req.method,
    userId: req.user?.id || null,
    statusCode,
  }).catch((logErr) => {
    console.error("Error logging failed:", logErr.message);
  });

  // Always log to console in development
  if (process.env.NODE_ENV !== "production") {
    console.error("❌ Error:", err.stack || err.message);
  }

  res.status(statusCode).json({
    message,
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
}

module.exports = errorHandler;
