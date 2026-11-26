import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { monthLabel } from "../utils/monthLabel";
import "../styles/dashboard.css";
import "../styles/staff-portal.css";
import { API_URL } from "../config";

const EmployeeDashboard = () => {
  const { currentUser, authHeaders } = useContext(AuthContext);
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [pendingTaskCount, setPendingTaskCount] = useState(null);
  // null = loading/failed, false = none issued yet
  const [latestPayslip, setLatestPayslip] = useState(null);

  // 📅 Opening the portal marks today's attendance (first time each day)
  useEffect(() => {
    axios
      .post(`${API_URL}/attendance/check-in`, {}, authHeaders())
      .then((res) => setTodayAttendance(res.data))
      .catch(() => setTodayAttendance(null));

    axios
      .get(`${API_URL}/tasks`, authHeaders())
      .then((res) => setPendingTaskCount(res.data.filter((t) => t.status !== "Done").length))
      .catch(() => setPendingTaskCount(null));

    axios
      .get(`${API_URL}/payslips`, authHeaders())
      .then((res) => setLatestPayslip(res.data[0] || false))
      .catch(() => setLatestPayslip(null));
  }, [authHeaders]);

  const attendanceLabel = {
    PRESENT: "Present",
    ABSENT: "Absent",
    HALF_DAY: "Half Day",
    LEAVE: "On Leave",
  }[todayAttendance?.status] || "—";

  const checkedInAt = todayAttendance?.clockIn
    ? new Date(todayAttendance.clockIn).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : null;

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
            {currentUser?.department && ` · ${currentUser.department} department`}
            {currentUser?.organizationName && ` at ${currentUser.organizationName}`}
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card indigo-glow">
          <div className="stat-card-inner">
            <div className="stat-icon-circle indigo">📅</div>
            <div>
              <p className="stat-label">TODAY'S ATTENDANCE</p>
              <h2>{attendanceLabel}</h2>
            </div>
          </div>
          <span className="sub-text">
            {checkedInAt ? `Checked in at ${checkedInAt}` : "Marked automatically when you sign in"}
          </span>
          <div className="stat-bar indigo-bar"></div>
        </div>

        <div className="stat-card sky-glow">
          <div className="stat-card-inner">
            <div className="stat-icon-circle sky">✅</div>
            <div>
              <p className="stat-label">ASSIGNED TASKS</p>
              <h2>{pendingTaskCount ?? "—"}</h2>
            </div>
          </div>
          <span className="sub-text">
            <Link to="/tasks">Pending · view my tasks →</Link>
          </span>
          <div className="stat-bar sky-bar"></div>
        </div>

        <div className="stat-card emerald-glow">
          <div className="stat-card-inner">
            <div className="stat-icon-circle emerald">💰</div>
            <div>
              <p className="stat-label">LATEST PAYSLIP</p>
              <h2>{latestPayslip ? `₹ ${latestPayslip.netPaid.toLocaleString("en-IN")}` : latestPayslip === false ? "None yet" : "—"}</h2>
            </div>
          </div>
          <span className="sub-text">
            {latestPayslip ? (
              <Link to="/payslips">{monthLabel(latestPayslip.month)} · view payslip →</Link>
            ) : (
              "Appears once your admin runs payroll"
            )}
          </span>
          <div className="stat-bar emerald-bar"></div>
        </div>
      </div>

      <div className="mid-grid" style={{ marginTop: "20px" }}>
        <div className="card shadow-card">
          <h3 className="card-title">📌 Quick Actions</h3>
          <div className="quick-actions-list">
            <Link to="/my-attendance">📅 View my attendance history</Link>
            <Link to="/tasks">✅ View assigned tasks</Link>
            <Link to="/interviews">🎤 My interviews (record Pass / Fail)</Link>
            <Link to="/leave">🌴 Request leave / time off</Link>
            <Link to="/payslips">💰 View & download salary slips</Link>
            <Link to="/profile">👤 My profile & password</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;