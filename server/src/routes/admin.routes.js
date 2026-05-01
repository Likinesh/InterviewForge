const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const { isAdmin } = require("../middleware/admin.middleware");
const { 
    getStatsController, 
    getUsersController, 
    getRecentReportsController, 
    deleteUserController, 
    getErrorLogsController, 
    getRequestAnalyticsController  } = require("../controllers/admin.controller");

const adminRouter = express.Router();

// All admin routes require auth + admin role
adminRouter.use(authMiddleware.authUser, isAdmin);

/**
 * @route GET /api/admin/stats
 * @description Get platform-wide statistics
 * @access admin
 */
adminRouter.get("/stats", getStatsController);

/**
 * @route GET /api/admin/users
 * @description Get paginated list of all users
 * @access admin
 */
adminRouter.get("/users", getUsersController);

/**
 * @route GET /api/admin/reports
 * @description Get recent reports across all users
 * @access admin
 */
adminRouter.get("/reports", getRecentReportsController);

/**
 * @route DELETE /api/admin/users/:userId
 * @description Delete a user and all their data
 * @access admin
 */
adminRouter.delete("/users/:userId", deleteUserController);

/**
 * @route GET /api/admin/errors
 * @description Get error logs
 * @access admin
 */
adminRouter.get("/errors", getErrorLogsController);

/**
 * @route GET /api/admin/analytics
 * @description Get request analytics
 * @access admin
 */
adminRouter.get("/analytics", getRequestAnalyticsController);

module.exports = adminRouter;