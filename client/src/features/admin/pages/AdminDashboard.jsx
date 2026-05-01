import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth";
import {
  getStats,
  getUsers,
  getRecentReports,
  getErrorLogs,
  getRequestAnalytics,
  deleteUser,
} from "../services/admin.api";
import Loader from "../../../components/Loader";
import { toast } from "react-hot-toast";
import SEO from "../../../components/SEO";
import "../style/admin.scss";


const AdminDashboard = () => {
  const navigate = useNavigate();
  const { handleLogout } = useAuth();

  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [usersPagination, setUsersPagination] = useState({});
  const [reports, setReports] = useState([]);
  const [errors, setErrors] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, usersRes, reportsRes, errorsRes, analyticsRes] =
        await Promise.all([
          getStats(),
          getUsers(),
          getRecentReports(),
          getErrorLogs(),
          getRequestAnalytics(),
        ]);
      setStats(statsRes.stats);
      setUsers(usersRes.users);
      setUsersPagination(usersRes.pagination);
      setReports(reportsRes.reports);
      setErrors(errorsRes.errors);
      setAnalytics(analyticsRes.analytics);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load admin data");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId, username) => {
    if (!confirm(`Delete user "${username}" and all their data?`)) return;
    try {
      await deleteUser(userId);
      toast.success("User deleted");
      setUsers((prev) => prev.filter((u) => u._id !== userId));
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete user");
    }
  };

  if (loading) return <Loader text="Loading admin dashboard..." />;

  const navItems = [
    { id: "overview", label: "Overview", icon: "📊" },
    { id: "users", label: "User Management", icon: "👥" },
    { id: "reports", label: "Recent Reports", icon: "📝" },
    { id: "errors", label: "System Errors", icon: "⚠️" },
    { id: "analytics", label: "API Analytics", icon: "📈" },
  ];

  return (
    <div className={`admin-layout ${isSidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
      <SEO title="Admin Console" description="Management dashboard for InterviewForge. Monitor system health, user activity, and AI analytics." />
      {/* Sidebar */}

      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ff2d78" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            <span>Admin<span className="text-accent">Forge</span></span>
          </div>
          <button className="sidebar-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? "◀" : "▶"}
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeTab === item.id ? "nav-item--active" : ""}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="nav-item__icon">{item.icon}</span>
              <span className="nav-item__label">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item nav-item--ghost" onClick={() => navigate("/dashboard")}>
            <span className="nav-item__icon">🏠</span>
            <span className="nav-item__label">Back to App</span>
          </button>
          <button className="nav-item nav-item--danger" onClick={handleLogout}>
            <span className="nav-item__icon">🚪</span>
            <span className="nav-item__label">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-topbar">
          <div className="topbar-left">
            <button className="mobile-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
               ☰
            </button>
            <h2>{navItems.find(i => i.id === activeTab)?.label}</h2>
          </div>
          <div className="topbar-right">
            <button className="refresh-btn" onClick={fetchData} title="Refresh Data">
              🔄
            </button>
            <div className="admin-profile">
               <span className="profile-status"></span>
               Admin
            </div>
          </div>
        </header>

        <div className="admin-scroll-area">
          {activeTab === "overview" && stats && (
            <div className="tab-content fade-in">
              <div className="stats-grid">
                <StatCard label="Total Users" value={stats.totalUsers} sub="Lifetime" color="blue" />
                <StatCard label="Total Reports" value={stats.totalReports} sub="Generated" color="pink" />
                <StatCard label="Avg Match" value={`${stats.avgMatchScore}%`} sub="Across all users" color="green" />
                <StatCard label="Active Today" value={stats.usersToday} sub="New signups" color="yellow" />
              </div>

              <div className="dashboard-charts">
                <div className="admin-card chart-card">
                   <div className="card-header">
                     <h3>Report Generation Trend</h3>
                     <span className="badge">Last 14 Days</span>
                   </div>
                   <div className="bar-chart">
                    {stats.reportsPerDay.map((day) => (
                      <div key={day._id} className="bar-chart__col">
                        <div className="bar-chart__bar-wrapper">
                          <span className="bar-chart__value">{day.count}</span>
                          <div
                            className="bar-chart__bar"
                            style={{
                              height: `${Math.max((day.count / Math.max(...stats.reportsPerDay.map(d => d.count))) * 100, 8)}%`
                            }}
                          ></div>
                        </div>
                        <span className="bar-chart__label">
                          {new Date(day._id).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                        </span>
                      </div>
                    ))}
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "users" && (
            <div className="tab-content fade-in">
              <div className="admin-card table-card">
                <div className="card-header">
                  <h3>User Database</h3>
                  <span className="count-badge">{usersPagination.total} users</span>
                </div>
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Status</th>
                        <th>Activity</th>
                        <th>Joined</th>
                        <th className="text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u._id}>
                          <td>
                            <div className="user-info">
                              <div className="user-avatar">{u.username[0]}</div>
                              <div className="user-details">
                                <span className="user-name">{u.username}</span>
                                <span className="user-email">{u.email}</span>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className={`role-badge role-badge--${u.role}`}>
                              {u.role}
                            </span>
                          </td>
                          <td>
                            <div className="activity-stat">
                               <span className="activity-count">{u.reportCount}</span>
                               <span className="activity-label">reports</span>
                            </div>
                          </td>
                          <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                          <td className="text-right">
                            {u.role !== "admin" && (
                              <button
                                className="action-btn action-btn--danger"
                                onClick={() => handleDeleteUser(u._id, u.username)}
                              >
                                Delete
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "reports" && (
            <div className="tab-content fade-in">
              <div className="admin-card table-card">
                <div className="card-header">
                  <h3>Recent Report Generations</h3>
                </div>
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>User</th>
                        <th>Score</th>
                        <th>Timestamp</th>
                      </tr>
                    </thead>
                    <tbody>
                      {reports.map((r) => (
                        <tr key={r._id}>
                          <td className="title-cell">{r.title || "Untitled Analysis"}</td>
                          <td>{r.user?.username || "Deleted User"}</td>
                          <td>
                            <span className={`score-pill ${r.matchScore >= 80 ? "high" : r.matchScore >= 60 ? "mid" : "low"}`}>
                              {r.matchScore}%
                            </span>
                          </td>
                          <td>{new Date(r.createdAt).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "errors" && (
            <div className="tab-content fade-in">
              <div className="admin-card">
                 <div className="card-header">
                   <h3>System Error Logs</h3>
                   <span className={`status-indicator ${errors.length > 0 ? "warning" : "healthy"}`}>
                      {errors.length > 0 ? "Issues Detected" : "Healthy"}
                   </span>
                 </div>
                 {errors.length === 0 ? (
                  <div className="empty-state">
                    <span className="empty-icon">✅</span>
                    <p>System is running smoothly. No errors reported.</p>
                  </div>
                 ) : (
                  <div className="error-timeline">
                    {errors.map((e) => (
                      <div key={e._id} className="error-node">
                        <div className="error-node__header">
                          <span className="error-code">{e.statusCode}</span>
                          <span className="error-method">{e.method}</span>
                          <span className="error-path">{e.path}</span>
                          <span className="error-date">{new Date(e.timestamp).toLocaleString()}</span>
                        </div>
                        <p className="error-msg">{e.message}</p>
                      </div>
                    ))}
                  </div>
                 )}
              </div>
            </div>
          )}

          {activeTab === "analytics" && analytics && (
            <div className="tab-content fade-in">
              <div className="analytics-grid">
                <div className="admin-card table-card">
                  <h3>Endpoint Performance</h3>
                  <div className="table-responsive">
                    <table className="admin-table condensed">
                      <thead>
                        <tr>
                          <th>Route</th>
                          <th>Hits</th>
                          <th>Latency</th>
                        </tr>
                      </thead>
                      <tbody>
                        {analytics.topEndpoints.map((ep, i) => (
                          <tr key={i}>
                            <td>
                              <div className="endpoint-route">
                                <span className={`method ${ep._id.method.toLowerCase()}`}>{ep._id.method}</span>
                                <span className="path">{ep._id.path}</span>
                              </div>
                            </td>
                            <td>{ep.count}</td>
                            <td>
                               <span className={`latency-tag ${ep.avgTime > 500 ? "slow" : "fast"}`}>
                                 {Math.round(ep.avgTime)}ms
                               </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="admin-card">
                   <h3>Traffic Distribution (24h)</h3>
                   <div className="mini-chart">
                      {analytics.trafficByHour.map((h) => (
                        <div key={h._id} className="mini-chart__bar" style={{ 
                          height: `${Math.max((h.count / Math.max(...analytics.trafficByHour.map(x => x.count))) * 100, 10)}%`,
                          background: h.count === Math.max(...analytics.trafficByHour.map(x => x.count)) ? "#ff2d78" : "rgba(255, 45, 120, 0.3)"
                        }} title={`${h.count} hits at ${h._id}:00`}></div>
                      ))}
                   </div>
                   <div className="mini-chart-labels">
                      <span>00:00</span>
                      <span>12:00</span>
                      <span>23:59</span>
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const StatCard = ({ label, value, sub, color }) => (
  <div className={`modern-stat-card modern-stat-card--${color}`}>
    <div className="stat-glow"></div>
    <div className="stat-content">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      <span className="stat-sub">{sub}</span>
    </div>
  </div>
);

export default AdminDashboard;
