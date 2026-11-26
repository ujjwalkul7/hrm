import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { monthLabel } from "../utils/monthLabel";
import "../styles/dashboard.css";
import "../styles/staff-portal.css";
import { API_URL } from "../config";


const STATUS_LABELS = { PRESENT: "Present", ABSENT: "Absent", HALF_DAY: "Half Day", LEAVE: "Leave", OFF: "Weekly off" };

const localMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

const shiftMonth = (month, delta) => {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

const formatTime = (value) =>
  value ? new Date(value).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—";

// Ends at the Logout time, or else the last time the member had the app open
const hoursWorked = (record) => {
  const end = record?.clockOut || record?.lastSeenAt;
  if (!record?.clockIn || !end) return "—";
  return `${Math.max(0, (new Date(end) - new Date(record.clockIn)) / 3600000).toFixed(1)} hrs`;
};

// 📅 Month-by-month attendance for one member. Used by the staff "My attendance"
// page and, with `onClose`, as the admin's per-employee popup.
export default function AttendanceHistory({ endpoint, title, subtitle, onClose }) {
  const { authHeaders } = useContext(AuthContext);
  const [month, setMonth] = useState(localMonth);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API_URL}${endpoint}`, { ...authHeaders(), params: { month } })
      .then((res) => setData(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load attendance"));
  }, [authHeaders, endpoint, month]);

  // Days from the later of (month start, first day at the company) up to today, newest first
  const days = [];
  if (data) {
    const byDate = Object.fromEntries(data.records.map((r) => [r.date, r]));
    const [y, m] = month.split("-").map(Number);
    const lastDay = new Date(y, m, 0).getDate();

    for (let d = lastDay; d >= 1; d--) {
      const date = `${month}-${String(d).padStart(2, "0")}`;
      if (date > data.today || date < data.startDate) continue;
      const record = byDate[date];
      // No record: weekly off day, still today (not signed in yet), or absent
      const offDay = (data.weeklyOffDays || []).includes(new Date(y, m - 1, d).getDay());
      days.push({ date, record, status: record?.status || (offDay ? "OFF" : date === data.today ? null : "ABSENT") });
    }
  }

  const count = (status) => days.filter((d) => d.status === status).length;
  const isCurrentMonth = data && month >= data.today.slice(0, 7);

  const content = (
    <>
      <div className="top-header">
        <div>
          <h1>{title}</h1>
          {subtitle && <p className="welcome-text">{subtitle}</p>}
        </div>
        <div className="sp-month-nav">
          <button className="sp-icon-btn" onClick={() => setMonth(shiftMonth(month, -1))} title="Previous month">
            <ChevronLeft size={16} />
          </button>
          <span>{monthLabel(month)}</span>
          <button
            className="sp-icon-btn"
            onClick={() => setMonth(shiftMonth(month, 1))}
            disabled={isCurrentMonth}
            title="Next month"
          >
            <ChevronRight size={16} />
          </button>
          {onClose && (
            <button className="sp-icon-btn" onClick={onClose} title="Close">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {error && <p className="sp-message error">{error}</p>}

      <div className="sp-stats">
        <div className="sp-stat"><span>Present</span><strong>{count("PRESENT")}</strong></div>
        <div className="sp-stat"><span>Half day</span><strong>{count("HALF_DAY")}</strong></div>
        <div className="sp-stat"><span>Leave</span><strong>{count("LEAVE")}</strong></div>
        <div className="sp-stat"><span>Absent</span><strong>{count("ABSENT")}</strong></div>
        <div className="sp-stat"><span>Weekly off</span><strong>{count("OFF")}</strong></div>
      </div>

      <div className="card">
        {days.length === 0 ? (
          <p className="sp-empty">{data ? "No working days to show for this month." : "Loading..."}</p>
        ) : (
          <div className="sp-table-wrap">
            <table className="sp-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                  <th>In</th>
                  <th>Out</th>
                  <th>Hours</th>
                </tr>
              </thead>
              <tbody>
                {days.map(({ date, record, status }) => {
                  const [y, m, d] = date.split("-").map(Number);
                  return (
                    <tr key={date}>
                      <td>
                        {new Date(y, m - 1, d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}
                      </td>
                      <td>
                        {status ? (
                          <span className={`sp-pill ${status}`}>{STATUS_LABELS[status]}</span>
                        ) : (
                          <span className="sp-muted">Not signed in yet</span>
                        )}
                      </td>
                      <td>{formatTime(record?.clockIn)}</td>
                      <td>
                        {record?.clockOut ? (
                          formatTime(record.clockOut)
                        ) : record?.lastSeenAt && record?.clockIn ? (
                          <span className="sp-muted" title="Didn't log out; last time the app was open">
                            last seen {formatTime(record.lastSeenAt)}
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>{hoursWorked(record)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );

  if (!onClose) return <div className="dashboard-container">{content}</div>;

  return (
    <div className="sp-modal-overlay" onClick={onClose}>
      <div className="sp-modal dashboard-container" onClick={(e) => e.stopPropagation()}>
        {content}
      </div>
    </div>
  );
}
