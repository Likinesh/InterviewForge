const express = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const interviewController = require("../controllers/interview.controller");
const upload = require("../middleware/file.middleware");
const { aiGenerationLimiter } = require("../middleware/rateLimiter");

const interviewRouter = express.Router();

/**
 * @route POST /api/interview/
 * @description generate new interview report (AI-powered, rate-limited)
 * @access private
 */
interviewRouter.post(
  "/",
  authMiddleware.authUser,
  aiGenerationLimiter,
  upload.single("resume"),
  interviewController.generateInterViewReportController,
);

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interviewId
 * @access private
 */
interviewRouter.get(
  "/report/:interviewId",
  authMiddleware.authUser,
  interviewController.getInterviewReportByIdController,
);

/**
 * @route GET /api/interview/
 * @description get all interview reports of logged in user
 * @access private
 */
interviewRouter.get(
  "/",
  authMiddleware.authUser,
  interviewController.getAllInterviewReportsController,
);

/**
 * @route POST /api/interview/resume/pdf/:interviewReportId
 * @description generate resume PDF
 * @access private
 */
interviewRouter.post(
  "/resume/pdf/:interviewReportId",
  authMiddleware.authUser,
  interviewController.generateResumePdfController,
);

/**
 * @route POST /api/interview/resume/fix/:interviewId
 * @description fix/tailor resume using AI (rate-limited)
 * @access private
 */
interviewRouter.post(
  "/resume/fix/:interviewId",
  authMiddleware.authUser,
  aiGenerationLimiter,
  interviewController.fixResumeController,
);

/**
 * @route PUT /api/interview/report/:interviewId/question/:questionId/bookmark
 * @description toggle bookmark for a question
 * @access private
 */
interviewRouter.put(
  "/report/:interviewId/question/:questionId/bookmark",
  authMiddleware.authUser,
  interviewController.toggleBookmarkController,
);

/**
 * @route GET /api/interview/trends
 * @description get interview trends
 * @access private
 */
interviewRouter.get(
  "/trends",
  authMiddleware.authUser,
  interviewController.getMatchScoreTrendsController,
);

module.exports = interviewRouter;
