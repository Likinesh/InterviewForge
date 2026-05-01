const { doubleCsrf } = require("csrf-csrf");

const doubleCsrfOptions = {
  getSecret: () => process.env.CSRF_SECRET || "fallback_secret_for_dev_only",
  getSessionIdentifier: (req) => {
    // Use the auth token when available; fallback keeps pre-auth routes functional.
    return String(req.cookies?.token || req.ip || "anonymous");
  },
  cookieName: "ps-csrf-token",
  cookieOptions: {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
  },
  size: 64,
  ignoredMethods: ["GET", "HEAD", "OPTIONS"],
  getCsrfTokenFromRequest: (req) => req.headers["x-csrf-token"],
};

const {
  invalidCsrfTokenError,
  generateCsrfToken,
  validateRequest,
  doubleCsrfProtection,
} = doubleCsrf(doubleCsrfOptions);

module.exports = {
  invalidCsrfTokenError,
  generateCsrfToken,
  doubleCsrfProtection,
};
