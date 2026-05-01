const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRouter = require("./routes/auth.routes");
const interviewRouter = require("./routes/interview.routes");
const adminRouter = require("./routes/admin.routes");

const { apiLimiter } = require("./middleware/rateLimiter");
const requestLogger = require("./middleware/requestLogger");
const errorHandler = require("./middleware/errorHandler");

const mongoSanitize = require("express-mongo-sanitize");
const { doubleCsrfProtection, generateCsrfToken } = require("./config/csrf");

const app = express();

// ── Core Middleware ──────────────────────────────────────
app.use(express.json());
app.use((req, res, next) => {
  // Express 5 exposes req.query as a getter-only property, so sanitize in place.
  if (req.body && typeof req.body === "object") {
    mongoSanitize.sanitize(req.body);
  }

  if (req.params && typeof req.params === "object") {
    mongoSanitize.sanitize(req.params);
  }

  if (req.query && typeof req.query === "object") {
    mongoSanitize.sanitize(req.query);
  }

  next();
});
app.use(cookieParser());


const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://interview-forge-virid.vercel.app", // Current deployment
  "https://interview-forge.vercel.app",       // Production alias
  process.env.CLIENT_URL,                      // Environment variable
].filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

// ── CSRF Protection (Double Submit Cookie) ─────────────
// Expose the token generation endpoint
app.get("/api/csrf-token", (req, res) => {
  res.json({ csrfToken: generateCsrfToken(req, res) });
});

// Protect all non-GET routes
app.use(doubleCsrfProtection);

// ── Rate Limiting ───────────────────────────────────────
app.use("/api", apiLimiter);

// ── Request Logging (Analytics) ─────────────────────────
app.use(requestLogger);

// ── Health Check ────────────────────────────────────────
app.get("/api/health", (req, res) => {
  const mongoose = require("mongoose");
  res.status(200).json({
    status: "ok",
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

// ── Routes ──────────────────────────────────────────────
app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);
app.use("/api/admin", adminRouter);


// ── Global Error Handler (must be LAST) ─────────────────
app.use(errorHandler);

module.exports = app;