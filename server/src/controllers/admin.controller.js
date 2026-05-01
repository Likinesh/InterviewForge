const userModel = require("../models/user.model");
const interviewReportModel = require("../models/interviewReport.model");
const RequestLog = require("../models/requestLog.model");
const ErrorLog = require("../models/errorLog.model");

/**
 * @description Get platform-wide statistics for the admin dashboard
 */
async function getStatsController(req, res) {
  try {
    const [totalUsers, totalReports, avgScore, reportsToday, usersToday] =
      await Promise.all([
        userModel.countDocuments(),
        interviewReportModel.countDocuments(),
        interviewReportModel.aggregate([
          { $group: { _id: null, avg: { $avg: "$matchScore" } } },
        ]),
        interviewReportModel.countDocuments({
          createdAt: {
            $gte: new Date(new Date().setHours(0, 0, 0, 0)),
          },
        }),
        userModel.countDocuments({
          createdAt: {
            $gte: new Date(new Date().setHours(0, 0, 0, 0)),
          },
        }),
      ]);

    // Reports per day (last 14 days)
    const reportsPerDay = await interviewReportModel.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
          },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
          avgScore: { $avg: "$matchScore" },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.status(200).json({
      message: "Stats fetched successfully.",
      stats: {
        totalUsers,
        totalReports,
        avgMatchScore: avgScore[0]?.avg ? Math.round(avgScore[0].avg) : 0,
        reportsToday,
        usersToday,
        reportsPerDay,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch stats." });
  }
}

/**
 * @description Get paginated list of all users
 */
async function getUsersController(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      userModel
        .find()
        .select("-password")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      userModel.countDocuments(),
    ]);

    // Get report count per user
    const userIds = users.map((u) => u._id);
    const reportCounts = await interviewReportModel.aggregate([
      { $match: { user: { $in: userIds } } },
      { $group: { _id: "$user", count: { $sum: 1 } } },
    ]);

    const countMap = {};
    reportCounts.forEach((r) => {
      countMap[r._id.toString()] = r.count;
    });

    const enrichedUsers = users.map((u) => ({
      ...u.toObject(),
      reportCount: countMap[u._id.toString()] || 0,
    }));

    res.status(200).json({
      message: "Users fetched successfully.",
      users: enrichedUsers,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch users." });
  }
}

/**
 * @description Get recent reports across all users
 */
async function getRecentReportsController(req, res) {
  try {
    const limit = parseInt(req.query.limit) || 20;

    const reports = await interviewReportModel
      .find()
      .populate("user", "username email")
      .select("title matchScore createdAt user")
      .sort({ createdAt: -1 })
      .limit(limit);

    res.status(200).json({
      message: "Recent reports fetched successfully.",
      reports,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch reports." });
  }
}

/**
 * @description Delete a user and all their reports
 */
async function deleteUserController(req, res) {
  try {
    const { userId } = req.params;

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (user.role === "admin") {
      return res.status(400).json({ message: "Cannot delete an admin user." });
    }

    await interviewReportModel.deleteMany({ user: userId });
    await userModel.findByIdAndDelete(userId);

    res.status(200).json({ message: "User and their data deleted." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete user." });
  }
}

/**
 * @description Get error logs for monitoring
 */
async function getErrorLogsController(req, res) {
  try {
    const limit = parseInt(req.query.limit) || 50;

    const errors = await ErrorLog.find().sort({ timestamp: -1 }).limit(limit);

    res.status(200).json({
      message: "Error logs fetched successfully.",
      errors,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch error logs." });
  }
}

/**
 * @description Get request analytics (top endpoints, traffic over time)
 */
async function getRequestAnalyticsController(req, res) {
  try {
    const [topEndpoints, trafficByHour, avgResponseTime] = await Promise.all([
      // Top 10 most-hit endpoints
      RequestLog.aggregate([
        {
          $group: {
            _id: { method: "$method", path: "$path" },
            count: { $sum: 1 },
            avgTime: { $avg: "$responseTime" },
          },
        },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]),

      // Traffic in last 24h grouped by hour
      RequestLog.aggregate([
        {
          $match: {
            timestamp: {
              $gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
            },
          },
        },
        {
          $group: {
            _id: { $hour: "$timestamp" },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),

      // Overall average response time
      RequestLog.aggregate([
        {
          $group: {
            _id: null,
            avg: { $avg: "$responseTime" },
          },
        },
      ]),
    ]);

    res.status(200).json({
      message: "Request analytics fetched successfully.",
      analytics: {
        topEndpoints,
        trafficByHour,
        avgResponseTime: avgResponseTime[0]?.avg
          ? Math.round(avgResponseTime[0].avg)
          : 0,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch request analytics." });
  }
}

module.exports = {
  getStatsController,
  getUsersController,
  getRecentReportsController,
  deleteUserController,
  getErrorLogsController,
  getRequestAnalyticsController,
};
