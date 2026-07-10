const pdfParse = require("pdf-parse");
const mongoose = require("mongoose");
const {
  generateInterviewReport,
  generateResumePdf,
  fixResumeAi,
} = require("../services/ai.service");
const interviewReportModel = require("../models/interviewReport.model");

/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterViewReportController(req, res) {
  let resumeText = "";

  if (req.file) {
    const resumeContent = await new pdfParse.PDFParse(
      Uint8Array.from(req.file.buffer),
    ).getText();
    resumeText = resumeContent.text;
  }

  let { selfDescription, jobDescription } = req.body;

  const userModel = require("../models/user.model");
  const user = await userModel.findById(req.user.id);

  if (!req.file && user.defaultResumeText) {
    resumeText = user.defaultResumeText;
  }

  if (!selfDescription && user.defaultSelfDescription) {
    selfDescription = user.defaultSelfDescription;
  }

  if (!resumeText && !selfDescription) {
    return res
      .status(400)
      .json({ message: "Either a resume or a self description is required." });
  }

  if (!jobDescription || jobDescription.trim() === "") {
    return res.status(400).json({ message: "Job description is required." });
  }

  const interViewReportByAi = await generateInterviewReport({
    resume: resumeText,
    selfDescription,
    jobDescription,
  });

  const interviewReport = await interviewReportModel.create({
    user: req.user.id,
    resume: resumeText,
    selfDescription,
    jobDescription,
    ...interViewReportByAi,
  });

  res.status(201).json({
    message: "Interview report generated successfully.",
    interviewReport,
  });
}

/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {
  const { interviewId } = req.params;

  const interviewReport = await interviewReportModel.findOne({
    _id: interviewId,
    user: req.user.id,
  });

  if (!interviewReport) {
    return res.status(404).json({
      message: "Interview report not found.",
    });
  }

  res.status(200).json({
    message: "Interview report fetched successfully.",
    interviewReport,
  });
}

/**
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
  const interviewReports = await interviewReportModel
    .find({ user: req.user.id })
    .sort({ createdAt: -1 })
    .select(
      "-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan",
    );

  res.status(200).json({
    message: "Interview reports fetched successfully.",
    interviewReports,
  });
}

/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
  const { interviewReportId } = req.params;

  const interviewReport =
    await interviewReportModel.findById(interviewReportId);

  if (!interviewReport) {
    return res.status(404).json({
      message: "Interview report not found.",
    });
  }

  const { resume, jobDescription, selfDescription } = interviewReport;

  const pdfBuffer = await generateResumePdf({
    resume,
    jobDescription,
    selfDescription,
  });

  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`,
  });

  res.send(pdfBuffer);
}

async function fixResumeController(req, res) {
  const { interviewId } = req.params;

  const interviewReport = await interviewReportModel.findOne({
    _id: interviewId,
    user: req.user.id,
  });

  if (!interviewReport) {
    return res.status(404).json({
      message: "Interview report not found.",
    });
  }

  if (interviewReport.tailoredResume) {
    return res.status(200).json({
      message: "Resume already tailored.",
      tailoredResume: interviewReport.tailoredResume,
    });
  }

  const { resume, jobDescription, selfDescription, skillGaps } =
    interviewReport;

  const tailoredResume = await fixResumeAi({
    resume,
    jobDescription,
    selfDescription,
    skillGaps,
  });

  interviewReport.tailoredResume = tailoredResume;
  await interviewReport.save();

  res.status(200).json({
    message: "Resume tailored successfully.",
    tailoredResume,
  });
}

async function toggleBookmarkController(req, res) {
  const { interviewId, questionId } = req.params;
  const { type } = req.body; // 'technical' or 'behavioral'

  const interviewReport = await interviewReportModel.findOne({
    _id: interviewId,
    user: req.user.id,
  });

  if (!interviewReport) {
    return res.status(404).json({ message: "Interview report not found." });
  }

  const questions =
    type === "technical"
      ? interviewReport.technicalQuestions
      : interviewReport.behavioralQuestions;

  const question = questions.id(questionId);
  if (!question) {
    return res.status(404).json({ message: "Question not found." });
  }

  question.isBookmarked = !question.isBookmarked;
  await interviewReport.save();

  res.status(200).json({
    message: "Bookmark toggled successfully.",
    isBookmarked: question.isBookmarked,
  });
}

async function getMatchScoreTrendsController(req, res) {
  try {
    const trends = await interviewReportModel.aggregate([
      { $match: { user: new mongoose.Types.ObjectId(req.user.id) } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          avgScore: { $avg: "$matchScore" },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
      { $limit: 10 }, // limit to last 10 days
    ]);

    res.status(200).json({
      message: "Trends fetched successfully.",
      trends,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch trends." });
  }
}

module.exports = {
  generateInterViewReportController,
  getInterviewReportByIdController,
  getAllInterviewReportsController,
  generateResumePdfController,
  fixResumeController,
  toggleBookmarkController,
  getMatchScoreTrendsController,
};
