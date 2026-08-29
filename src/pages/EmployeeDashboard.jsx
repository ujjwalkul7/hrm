import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "../styles/dashboard.css";

const EmployeeDashboard = () => {
  const { currentUser } = useContext(AuthContext);

  const getUserFirstName = () => {
    if (currentUser?.name) return currentUser.name.split(" ")[0];
    if (currentUser?.email) {
      const prefix = currentUser.email.split("@")[0];
      return prefix.charAt(0).toUpperCase() + prefix.slice(1);
    }
    return "Employee";
  };

  return (
    <div className="dashboard-container">
      <div className="top-header">
        <div>
          <h1>Employee Portal</h1>
          <p className="welcome-text">
            Welcome back, {getUserFirstName()}! 👋
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card indigo-glow">
          <div className="stat-card-inner">
            <div className="stat-icon-circle indigo">📅</div>
            <div>
              <p className="stat-label">MY ATTENDANCE</p>
              <h2>95%</h2>
            </div>
          </div>
          <span className="sub-text">Present this month</span>
          <div className="stat-bar indigo-bar"></div>
        </div>

        <div className="stat-card sky-glow">
          <div className="stat-card-inner">
            <div className="stat-icon-circle sky">✅</div>
            <div>
              <p className="stat-label">ASSIGNED TASKS</p>
              <h2>4</h2>
            </div>
          </div>
          <span className="sub-text">1 due today</span>
          <div className="stat-bar sky-bar"></div>
        </div>

        <div className="stat-card emerald-glow">
          <div className="stat-card-inner">
            <div className="stat-icon-circle emerald">💰</div>
            <div>
              <p className="stat-label">PAYSLIPS</p>
              <h2>Ready</h2>
            </div>
          </div>
          <span className="sub-text">Last updated: August 2026</span>
          <div className="stat-bar emerald-bar"></div>
        </div>
      </div>

      <div className="mid-grid" style={{ marginTop: "20px" }}>
        <div className="card shadow-card">
          <h3 className="card-title">📌 Quick Actions</h3>
          <ul style={{ listStyle: "none", padding: 0, marginTop: "15px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li>✔️ Mark Daily Attendance</li>
            <li>✔️ View Assigned Tasks</li>
            <li>✔️ Request Leave / Time Off</li>
            <li>✔️ Download Salary Slip</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;