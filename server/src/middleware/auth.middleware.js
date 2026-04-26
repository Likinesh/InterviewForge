const jwt = require("jsonwebtoken");
const TokenBlacklist = require("../models/token_blacklist.model");

async function authUser(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const isTokenBlacklisted = await TokenBlacklist.findOne({ token });

  if (isTokenBlacklisted) {
    return res
      .status(401)
      .json({ message: "Unauthorized : Token has been blacklisted" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized Token" });
  }
}

module.exports = { authUser };
