const userModel = require("../models/user.model");

async function isAdmin(req, res, next) {
  try {
    const user = await userModel.findById(req.user.id);

    if (!user || user.role !== "admin") {
      return res.status(403).json({
        message: "Access denied. Admin privileges required.",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      message: "Failed to verify admin status.",
    });
  }
}

module.exports = { isAdmin };
