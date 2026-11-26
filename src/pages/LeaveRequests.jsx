import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "../styles/dashboard.css";
import "../styles/login.css";
import "../styles/staff-portal.css";
import { API_URL } from "../config";

const LEAVE_TYPES = ["Casual", "Sick", "Earned", "Unpaid"];

const formatDate = (dateStr) => {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

const EMPTY_FORM = { type: "Casual", from: "", to: "", reason: "" };

// 🌴 Staff: request leave and track what the admin decided
export default function LeaveRequests() {
  const { authHeaders } = useContext(AuthContext);
  const [leaves, setLeaves] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [pendingCancel, setPendingCancel] = useState(null);
  // 🌴 This year's balance per type; reloaded after every request / cancel
  const [balance, setBalance] = useState(null);
  const [balanceVersion, setBalanceVersion] = useState(0);

  useEffect(() => {
    axios
      .get(`${API_URL}/leaves/mine`, authHeaders())
      .then((res) => setLeaves(res.data))
      .catch((err) => setMessage({ type: "error", text: err.response?.data?.message || "Failed to load leave requests" }));
  }, [authHeaders]);

  useEffect(() => {
    axios
      .get(`${API_URL}/leaves/balance`, authHeaders())
      .then((res) => setBalance(res.data))
      .catch(() => setBalance(null));
  }, [authHeaders, balanceVersion]);

  const balanceOf = (type) => balance?.balances.find((b) => b.type === type);
  const selectedBalance = balanceOf(form.type);
  // Working days in the chosen range (weekly off days aren't counted as leave)
  const offDays = balance?.weeklyOffDays || [];
  let requestedDays = 0;
  if (form.from && form.to && form.from <= form.to) {
    for (let d = new Date(`${form.from}T00:00:00`); d <= new Date(`${form.to}T00:00:00`); d.setDate(d.getDate() + 1)) {
      if (!offDays.includes(d.getDay())) requestedDays++;
    }
  }
  const onlyOffDays = form.from && form.to && form.from <= form.to && requestedDays === 0;
  // Only this year's balance is known here; the server checks other years
  const overBalance =
    selectedBalance?.remaining != null &&
    requestedDays > selectedBalance.remaining &&
    form.from.startsWith(String(balance.year)) &&
    form.to.startsWith(String(balance.year));

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Picking a start date after the end date moves the end date along
    setForm((prev) => ({ ...prev, [name]: value, ...(name === "from" && (!prev.to || prev.to < value) ? { to: value } : {}) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await axios.post(`${API_URL}/leaves`, form, authHeaders());
      setLeaves((prev) => [res.data, ...prev]);
      setForm(EMPTY_FORM);
      setBalanceVersion((v) => v + 1);
      setMessage({ type: "success", text: "Leave request sent. Your admin will approve or reject it." });
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Failed to send leave request" });
    }

    setSaving(false);
  };

  const handleCancel = async (id) => {
    try {
      const res = await axios.post(`${API_URL}/leaves/${id}/cancel`, {}, authHeaders());
      setLeaves((prev) => prev.map((l) => (l.id === id ? res.data : l)));
      setBalanceVersion((v) => v + 1);
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Failed to cancel request" });
    }
    setPendingCancel(null);
  };

  return (
    <div className="dashboard-container">
      <div className="top-header">
        <div>
          <h1>Leave requests</h1>
          <p className="welcome-text">Ask for time off. Approved days show as Leave in your attendance.</p>
        </div>
      </div>

      {/* 🌴 LEAVE BALANCE */}
      {balance && (
        <>
          <h3 className="sp-card-title">Leave balance · {balance.year}</h3>
          <div className="sp-stats">
            {balance.balances.map((b) => (
              <div key={b.type} className={`sp-stat ${b.remaining === 0 ? "exhausted" : ""}`}>
                <span>{b.type} leave</span>
                <strong>{b.allowance === null ? "Unlimited" : `${b.remaining} left`}</strong>
                <small className="sp-muted">
                  {b.allowance === null ? `${b.used} used` : `${b.used} used of ${b.allowance}`}
                  {b.pending > 0 && ` · ${b.pending} pending`}
                </small>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="sp-grid">
        <div className="card">
          <h3 className="sp-card-title">Request leave</h3>

          <form className="sp-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Leave type</label>
              <select name="type" value={form.type} onChange={handleChange}>
                {LEAVE_TYPES.map((type) => {
                  const b = balanceOf(type);
                  const noneLeft = b?.remaining === 0;
                  return (
                    <option key={type} value={type} disabled={noneLeft}>
                      {type} leave
                      {b && (b.allowance === null ? " · unlimited" : ` · ${b.remaining} left`)}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="sp-row-2">
              <div className="input-group">
                <label>From</label>
                <input type="date" name="from" value={form.from} onChange={handleChange} required />
              </div>
              <div className="input-group">
                <label>To</label>
                <input type="date" name="to" value={form.to} min={form.from} onChange={handleChange} required />
              </div>
            </div>

            {onlyOffDays && (
              <p className="sp-message info" style={{ margin: "0 0 14px" }}>
                Those dates are all weekly off days, so no leave is needed.
              </p>
            )}

            {requestedDays > 0 && (
              <p className={`sp-message ${overBalance ? "error" : "info"}`} style={{ margin: "0 0 14px" }}>
                {requestedDays} working day{requestedDays > 1 ? "s" : ""} of {form.type} leave
                {selectedBalance?.remaining != null &&
                  (overBalance
                    ? `: you only have ${selectedBalance.remaining} left this year.`
                    : ` · ${selectedBalance.remaining - requestedDays} left after this if approved.`)}
              </p>
            )}

            <div className="input-group">
              <label>Reason (optional)</label>
              <textarea name="reason" value={form.reason} onChange={handleChange} placeholder="e.g. Family function" maxLength={500} />
            </div>

            <button type="submit" className="btn-primary-auth" disabled={saving || overBalance || onlyOffDays}>
              {saving ? "Sending..." : "Send request"}
            </button>
          </form>

          {message && <p className={`sp-message ${message.type}`}>{message.text}</p>}
        </div>

        <div className="card">
          <h3 className="sp-card-title">My requests</h3>

          {leaves.length === 0 && <p className="sp-empty">You haven't requested any leave yet.</p>}

          {leaves.map((leave) => (
            <div key={leave.id} className="sp-list-item">
              <div>
                <span className="sp-title">
                  {leave.type} leave · {leave.days} day{leave.days > 1 ? "s" : ""}
                </span>
                <span className="sp-sub">
                  {leave.from === leave.to ? formatDate(leave.from) : `${formatDate(leave.from)} → ${formatDate(leave.to)}`}
                  {leave.reason && ` · ${leave.reason}`}
                </span>
                {leave.adminNote && <span className="sp-sub">Admin note: {leave.adminNote}</span>}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span className={`sp-pill ${leave.status}`}>{leave.status}</span>
                {leave.status === "Pending" &&
                  (pendingCancel === leave.id ? (
                    <>
                      <button className="sp-btn danger" onClick={() => handleCancel(leave.id)}>Cancel request</button>
                      <button className="sp-btn" onClick={() => setPendingCancel(null)}>Keep</button>
                    </>
                  ) : (
                    <button className="sp-btn" onClick={() => setPendingCancel(leave.id)}>Cancel</button>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
