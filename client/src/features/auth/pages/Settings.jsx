import React, { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router";
import "../../interview/style/home.scss"; // Reuse home page styles for consistency
import Loader from "../../../components/Loader";

const Settings = () => {
  const {
    user,
    loading,
    handleUpdateProfile,
    handleUpdatePassword,
    handleLogout,
  } = useAuth();
  const navigate = useNavigate();

  const [profileData, setProfileData] = useState({
    defaultResumeText: "",
    defaultSelfDescription: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    if (user) {
      setProfileData({
        defaultResumeText: user.defaultResumeText || "",
        defaultSelfDescription: user.defaultSelfDescription || "",
      });
    }
  }, [user]);

  const onProfileSubmit = (e) => {
    e.preventDefault();
    handleUpdateProfile(profileData);
  };

  const onPasswordSubmit = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      return alert("New passwords do not match!");
    }
    handleUpdatePassword({
      currentPassword: passwordData.currentPassword,
      newPassword: passwordData.newPassword,
    });
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  if (loading && !user) return <Loader text="Loading settings..." />;

  return (
    <div className="home-page">
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "-1rem",
        }}
      >
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            background: "none",
            border: "none",
            color: "#8a94a6",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            transition: "color 0.2s ease",
            padding: 0,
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
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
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

      <header className="page-header">
        <h1>
          User <span className="highlight">Settings</span>
        </h1>
        <p>
          Manage your account, update your password, and save your default
          profile to speed up report generation.
        </p>
      </header>

      <div
        className="interview-card"
        style={{ display: "flex", flexDirection: "column" }}
      >
        <div className="panel" style={{ borderBottom: "1px solid #2a3348" }}>
          <div className="panel__header">
            <h2>Profile Settings</h2>
          </div>
          <form
            onSubmit={onProfileSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <div className="self-description">
              <span className="section-label">
                Default Resume (Markdown/Text)
              </span>
              <textarea
                className="panel__textarea"
                style={{ minHeight: "150px" }}
                placeholder="Paste your default resume text here..."
                value={profileData.defaultResumeText}
                onChange={(e) =>
                  setProfileData({
                    ...profileData,
                    defaultResumeText: e.target.value,
                  })
                }
              />
              <p style={{ fontSize: "0.75rem", color: "#7d8590" }}>
                If you don't upload a PDF, we'll use this saved resume.
              </p>
            </div>
            <div className="self-description">
              <span className="section-label">Default Self Description</span>
              <textarea
                className="panel__textarea panel__textarea--short"
                placeholder="E.g., I'm a frontend developer with 5 years of React experience..."
                value={profileData.defaultSelfDescription}
                onChange={(e) =>
                  setProfileData({
                    ...profileData,
                    defaultSelfDescription: e.target.value,
                  })
                }
              />
            </div>
            <button
              type="submit"
              className="generate-btn"
              disabled={loading}
              style={{ alignSelf: "flex-start" }}
            >
              Save Profile
            </button>
          </form>
        </div>

        <div className="panel">
          <div className="panel__header">
            <h2>Change Password</h2>
          </div>
          <form
            onSubmit={onPasswordSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              maxWidth: "400px",
            }}
          >
            <div className="self-description">
              <span className="section-label">Current Password</span>
              <input
                type="password"
                className="panel__textarea"
                style={{ height: "48px", padding: "0 1rem" }}
                required
                value={passwordData.currentPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    currentPassword: e.target.value,
                  })
                }
              />
            </div>
            <div className="self-description">
              <span className="section-label">New Password</span>
              <input
                type="password"
                className="panel__textarea"
                style={{ height: "48px", padding: "0 1rem" }}
                required
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    newPassword: e.target.value,
                  })
                }
              />
            </div>
            <div className="self-description">
              <span className="section-label">Confirm New Password</span>
              <input
                type="password"
                className="panel__textarea"
                style={{ height: "48px", padding: "0 1rem" }}
                required
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData({
                    ...passwordData,
                    confirmPassword: e.target.value,
                  })
                }
              />
            </div>
            <button
              type="submit"
              className="generate-btn"
              disabled={loading}
              style={{ alignSelf: "flex-start" }}
            >
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;
