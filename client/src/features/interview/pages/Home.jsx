import React, { useState, useRef } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview.js";
import { useAuth } from "../../auth/hooks/useAuth.js";
import { useNavigate } from "react-router";
import Loader from "../../../components/Loader";
import { Joyride, STATUS } from "react-joyride";
import { useAnalytics } from "../../../hooks/useAnalytics";
import SEO from "../../../components/SEO";

const Home = () => {
  const { trackEvent } = useAnalytics();
  const { loading, generateReport, reports, trends } = useInterview();
  const { handleLogout, user, handleCompleteOnboarding } = useAuth();
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const resumeInputRef = useRef();

  const navigate = useNavigate();

  const handleGenerateReport = async () => {
    trackEvent("report_generation_started");
    const formData = new FormData();
    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);
    if (selectedFile) formData.append("resume", selectedFile);

    const success = await generateReport(formData);
    if (success) {
      trackEvent("report_generation_success");
      setJobDescription("");
      setSelfDescription("");
      setSelectedFile(null);
    }
  };

  const hasDefaultProfile = Boolean(
    user?.defaultResumeText || user?.defaultSelfDescription,
  );
  const isFormValid =
    jobDescription.trim() &&
    (selectedFile || selfDescription.trim() || hasDefaultProfile);

  const handleClearFile = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedFile(null);
    if (resumeInputRef.current) {
      resumeInputRef.current.value = "";
    }
  };

  const tourSteps = [
    {
      target: ".tour-job-desc",
      content:
        "First, paste the description of the job you are applying for. The more detailed, the better our AI can tailor your strategy.",
      disableBeacon: true,
    },
    {
      target: ".tour-resume",
      content:
        "Next, upload your resume. Alternatively, you can write a brief self-description if you don't have a resume handy.",
    },
    {
      target: ".tour-settings",
      content:
        "Tired of uploading your resume every time? Click here to save a default profile that will be used automatically!",
    },
    {
      target: ".tour-generate",
      content:
        "Finally, click here to let our AI work its magic and generate your personalized interview strategy!",
    },
  ];

  const handleJoyrideCallback = (data) => {
    const { status } = data;
    if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      trackEvent("onboarding_completed", { status });
      handleCompleteOnboarding();
    }
  };

  if (loading) {
    return <Loader text="Loading your interview plan..." />;
  }

  return (
    <div className="home-page">
      <SEO title="My Dashboard" description="Generate your interview strategy, track your match score progress, and view your recent reports." />
      {!user?.hasCompletedOnboarding && (
        <Joyride
          steps={tourSteps}
          run={!loading && user && !user.hasCompletedOnboarding}
          continuous={true}
          showSkipButton={true}
          showProgress={true}
          callback={handleJoyrideCallback}
          styles={{
            options: {
              arrowColor: "#1e2535",
              backgroundColor: "#1e2535",
              overlayColor: "rgba(0, 0, 0, 0.6)",
              primaryColor: "#ff2d78",
              textColor: "#e6edf3",
              zIndex: 1000,
            },
            tooltipContainer: {
              textAlign: "left",
            },
            buttonNext: {
              backgroundColor: "#ff2d78",
            },
            buttonBack: {
              color: "#8a94a6",
            },
          }}
        />
      )}
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "-1rem",
          gap: "1rem",
        }}
      >
        {user?.role === "admin" && (
          <button
            onClick={() => navigate("/admin")}
            style={{
              background: "rgba(255, 45, 120, 0.1)",
              border: "1px solid rgba(255, 45, 120, 0.3)",
              color: "#ff2d78",
              padding: "0.5rem 1rem",
              borderRadius: "0.5rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              transition: "all 0.2s",
              fontSize: "0.85rem",
              fontWeight: 600,
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "rgba(255, 45, 120, 0.2)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "rgba(255, 45, 120, 0.1)";
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            Admin
          </button>
        )}
        <button
          className="tour-settings"
          onClick={() => navigate("/settings")}
          style={{
            background: "rgba(30, 37, 53, 0.5)",
            border: "1px solid #2a3348",
            color: "#e6edf3",
            padding: "0.5rem 1rem",
            borderRadius: "0.5rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "all 0.2s",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = "#3fb950";
            e.currentTarget.style.color = "#3fb950";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = "#2a3348";
            e.currentTarget.style.color = "#e6edf3";
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
          Settings
        </button>
        <button
          onClick={handleLogout}
          style={{
            background: "rgba(30, 37, 53, 0.5)",
            border: "1px solid #2a3348",
            color: "#e6edf3",
            padding: "0.5rem 1rem",
            borderRadius: "0.5rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "all 0.2s",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = "#ff2d78";
            e.currentTarget.style.color = "#ff2d78";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = "#2a3348";
            e.currentTarget.style.color = "#e6edf3";
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
          Logout
        </button>
      </div>

      {/* Page Header */}
      <header className="page-header">
        <h1>
          Welcome to <span className="highlight">InterviewForge</span>
        </h1>
        <p>
          Let our AI analyze the job requirements and your unique profile to
          build a winning strategy.
        </p>
      </header>

      {/* Main Card */}
      <div className="interview-card">
        <div className="interview-card__body">
          {/* Left Panel - Job Description */}
          <div className="panel panel--left">
            <div className="panel__header">
              <span className="panel__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </span>
              <h2>Target Job Description</h2>
              <span className="badge badge--required">Required</span>
            </div>
            <textarea
              onChange={(e) => {
                setJobDescription(e.target.value);
              }}
              className="panel__textarea tour-job-desc"
              placeholder={`Paste the full job description here...\ne.g. 'Senior Frontend Engineer at Google requires proficiency in React, TypeScript, and large-scale system design...'`}
              maxLength={5000}
            />
            <div className="char-counter">0 / 5000 chars</div>
          </div>

          {/* Vertical Divider */}
          <div className="panel-divider" />

          {/* Right Panel - Profile */}
          <div className="panel panel--right">
            <div className="panel__header">
              <span className="panel__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <h2>Your Profile</h2>
            </div>

            {/* Upload Resume */}
            <div className="upload-section tour-resume">
              <label className="section-label">
                Upload Resume
                <span className="badge badge--best">Best Results</span>
              </label>
              <label
                className="dropzone"
                htmlFor="resume"
                style={{ position: "relative" }}
              >
                {selectedFile ? (
                  <>
                    <div
                      onClick={handleClearFile}
                      style={{
                        position: "absolute",
                        top: "8px",
                        right: "8px",
                        padding: "4px",
                        cursor: "pointer",
                        color: "#ff4d4d",
                        zIndex: 10,
                        background: "rgba(255, 77, 77, 0.1)",
                        borderRadius: "50%",
                      }}
                      title="Remove file"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </div>
                    <span
                      className="dropzone__icon"
                      style={{ color: "#3fb950" }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <polyline points="10 9 9 8 9" />
                      </svg>
                    </span>
                    <p className="dropzone__title">{selectedFile.name}</p>
                    <p className="dropzone__subtitle">Click to replace file</p>
                  </>
                ) : (
                  <>
                    <span className="dropzone__icon">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="16 16 12 12 8 16" />
                        <line x1="12" y1="12" x2="12" y2="21" />
                        <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
                      </svg>
                    </span>
                    <p className="dropzone__title">
                      Click to upload or drag &amp; drop
                    </p>
                    <p className="dropzone__subtitle">PDF or DOCX (Max 5MB)</p>
                  </>
                )}
                <input
                  ref={resumeInputRef}
                  hidden
                  type="file"
                  id="resume"
                  name="resume"
                  accept=".pdf,.docx"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                />
              </label>
            </div>

            {/* OR Divider */}
            <div className="or-divider">
              <span>OR</span>
            </div>

            {/* Quick Self-Description */}
            <div className="self-description">
              <label className="section-label" htmlFor="selfDescription">
                Quick Self-Description
              </label>
              <textarea
                onChange={(e) => {
                  setSelfDescription(e.target.value);
                }}
                id="selfDescription"
                name="selfDescription"
                className="panel__textarea panel__textarea--short"
                placeholder="Briefly describe your experience, key skills, and years of experience if you don't have a resume handy..."
              />
            </div>

            {/* Info Box */}
            <div className="info-box">
              <span className="info-box__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line
                    x1="12"
                    y1="8"
                    x2="12"
                    y2="12"
                    stroke="#1a1f27"
                    strokeWidth="2"
                  />
                  <line
                    x1="12"
                    y1="16"
                    x2="12.01"
                    y2="16"
                    stroke="#1a1f27"
                    strokeWidth="2"
                  />
                </svg>
              </span>
              <p>
                Either a <strong>Resume</strong> or a{" "}
                <strong>Self Description</strong> is required to generate a
                personalized plan.{" "}
                {hasDefaultProfile && (
                  <span style={{ color: "#3fb950", fontWeight: "bold" }}>
                    Your default profile is currently active and will be used if
                    left empty.
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Card Footer */}
        <div className="interview-card__footer">
          <span className="footer-info">
            AI-Powered Strategy Generation &bull; Approx 30s
          </span>
          <button
            disabled={!isFormValid}
            onClick={handleGenerateReport}
            className="generate-btn tour-generate"
            style={{
              opacity: isFormValid ? 1 : 0.5,
              cursor: isFormValid ? "pointer" : "not-allowed",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
            </svg>
            Generate My Interview Strategy
          </button>
        </div>
      </div>

      {/* Recent Reports List */}
      {reports.length > 0 && (
        <section className="recent-reports">
          <h2>My Recent Interview Plans</h2>
          <ul className="reports-list">
            {reports.map((report) => (
              <li
                key={report._id}
                className="report-item"
                onClick={() => navigate(`/interview/${report._id}`)}
              >
                <h3>{report.title || "Untitled Position"}</h3>
                <p className="report-meta">
                  Generated on {new Date(report.createdAt).toLocaleDateString()}
                </p>
                <p
                  className={`match-score ${report.matchScore >= 80 ? "score--high" : report.matchScore >= 60 ? "score--mid" : "score--low"}`}
                >
                  Match Score: {report.matchScore}%
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Progress Dashboard */}
      {trends && trends.length > 0 && (
        <section
          className="progress-dashboard"
          style={{
            width: "100%",
            maxWidth: "900px",
            background: "rgba(22, 27, 34, 0.4)",
            borderRadius: "1rem",
            padding: "1.5rem",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            marginTop: "0.5rem",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "1.5rem",
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ff2d78"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
            </svg>
            <h2 style={{ fontSize: "1.1rem", color: "#e6edf3", margin: 0 }}>
              Progress Dashboard
            </h2>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              height: "180px",
              gap: "1rem",
              overflowX: "auto",
              paddingBottom: "0.5rem",
            }}
          >
            {trends.map((trend) => (
              <div
                key={trend._id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.5rem",
                  flex: 1,
                  minWidth: "40px",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    width: "100%",
                    alignItems: "center",
                    borderBottom: "1px solid #2a3348",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "#e6edf3",
                      marginBottom: "0.25rem",
                      fontWeight: 600,
                    }}
                  >
                    {Math.round(trend.avgScore)}%
                  </span>
                  <div
                    style={{
                      width: "100%",
                      maxWidth: "35px",
                      height: `${Math.round(trend.avgScore)}%`,
                      background:
                        trend.avgScore >= 80
                          ? "linear-gradient(to top, #2ea043, #3fb950)"
                          : trend.avgScore >= 60
                            ? "linear-gradient(to top, #d28c11, #f5a623)"
                            : "linear-gradient(to top, #da3633, #ff4d4d)",
                      borderRadius: "4px 4px 0 0",
                    }}
                  ></div>
                </div>
                <span
                  style={{
                    fontSize: "0.7rem",
                    color: "#7d8590",
                    whiteSpace: "nowrap",
                  }}
                >
                  {new Date(trend._id).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Page Footer */}
      <footer className="page-footer">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Help Center</a>
      </footer>
    </div>
  );
};

export default Home;
