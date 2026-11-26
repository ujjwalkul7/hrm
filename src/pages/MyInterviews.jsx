import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "../styles/dashboard.css";
import "../styles/login.css";
import "../styles/staff-portal.css";
import { API_URL } from "../config";


const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// e.g. "Tue 30 Sep, 10:30"
const formatSchedule = ({ date, time }) => {
  const [y, m, d] = date.split("-").map(Number);
  const day = new Date(y, m - 1, d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  return time ? `${day}, ${time}` : day;
};

// 🎤 Staff: interview rounds the admin assigned to me. I record Pass / Fail;
// Fail rejects the candidate, Pass sends them on to the next round.
export default function MyInterviews() {
  const { authHeaders } = useContext(AuthContext);
  const [interviews, setInterviews] = useState(null);
  const [error, setError] = useState("");
  // candidateId -> { result, feedback } being filled in
  const [drafts, setDrafts] = useState({});
  const [saving, setSaving] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}/interviews/mine`, authHeaders())
      .then((res) => setInterviews(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load interviews"));
  }, [authHeaders]);

  const draftOf = (id) => drafts[id] || { result: "", feedback: "" };
  const setDraft = (id, changes) => setDrafts((prev) => ({ ...prev, [id]: { ...draftOf(id), ...changes } }));

  const submitResult = async (interview) => {
    const draft = draftOf(interview.candidateId);
    if (!draft.result) return;

    setSaving(interview.candidateId);
    try {
      await axios.post(
        `${API_URL}/interviews/${interview.candidateId}/result`,
        { result: draft.result, feedback: draft.feedback },
        authHeaders()
      );
      setInterviews((prev) =>
        prev.map((i) =>
          i.roundId === interview.roundId
            ? { ...i, result: draft.result, feedback: draft.feedback.trim(), completedAt: new Date().toISOString() }
            : i
        )
      );
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save result");
    }
    setSaving(null);
  };

  const pending = (interviews || []).filter((i) => i.result === "Pending");
  const done = (interviews || []).filter((i) => i.result !== "Pending");

  return (
    <div className="dashboard-container">
      <div className="top-header">
        <div>
          <h1>My interviews</h1>
          <p className="welcome-text">
            Candidates your admin asked you to interview. Record Pass or Fail when the round is done.
          </p>
        </div>
      </div>

      {error && <p className="sp-message error">{error}</p>}

      <div className="card" style={{ marginBottom: "20px" }}>
        <h3 className="sp-card-title">To interview · {pending.length}</h3>

        {interviews === null && <p className="sp-empty">Loading...</p>}
        {interviews && pending.length === 0 && <p className="sp-empty">No interviews waiting for you.</p>}

        {pending.map((interview) => {
          const draft = draftOf(interview.candidateId);
          return (
            <div key={interview.roundId} className="interview-card">
              <div className="interview-card-head">
                <div>
                  <span className="sp-title">{interview.candidateName}</span>
                  <span className="sp-sub">
                    {interview.role} · <strong>{interview.stage}</strong> · assigned {formatDate(interview.assignedAt)}
                  </span>
                  <span className="sp-sub">
                    {interview.email}
                    {interview.phone && ` · ${interview.phone}`}
                  </span>
                </div>
                {interview.date && (
                  <div className="interview-when">
                    <span>🗓️ {formatSchedule(interview)}</span>
                    {interview.meetLink ? (
                      <a className="sp-btn primary" href={interview.meetLink} target="_blank" rel="noopener noreferrer">
                        Join →
                      </a>
                    ) : (
                      <span className="sp-muted">No link yet</span>
                    )}
                  </div>
                )}
              </div>

              <div className="interview-result-picker">
                <button
                  type="button"
                  className={`interview-choice pass ${draft.result === "Pass" ? "active" : ""}`}
                  onClick={() => setDraft(interview.candidateId, { result: "Pass" })}
                >
                  ✅ Pass
                </button>
                <button
                  type="button"
                  className={`interview-choice fail ${draft.result === "Fail" ? "active" : ""}`}
                  onClick={() => setDraft(interview.candidateId, { result: "Fail" })}
                >
                  ❌ Fail
                </button>
              </div>

              <div className="sp-form">
                <textarea
                  placeholder="Feedback for the admin (strengths, concerns, notes)"
                  value={draft.feedback}
                  maxLength={2000}
                  onChange={(e) => setDraft(interview.candidateId, { feedback: e.target.value })}
                />
              </div>

              {draft.result && (
                <p className={`sp-message ${draft.result === "Fail" ? "error" : "info"}`} style={{ margin: "8px 0 0" }}>
                  {draft.result === "Fail"
                    ? "Failing will reject this candidate."
                    : "Passing moves the candidate on; your admin assigns the next round."}
                </p>
              )}

              <button
                className="btn-primary-auth"
                disabled={!draft.result || saving === interview.candidateId}
                onClick={() => submitResult(interview)}
              >
                {saving === interview.candidateId ? "Saving..." : "Submit result"}
              </button>
            </div>
          );
        })}
      </div>

      {done.length > 0 && (
        <div className="card">
          <h3 className="sp-card-title">Completed</h3>
          {done.map((interview) => (
            <div key={interview.roundId} className="sp-list-item">
              <div>
                <span className="sp-title">
                  {interview.candidateName} · {interview.stage}
                </span>
                <span className="sp-sub">
                  {interview.role} · {formatDate(interview.completedAt)}
                  {interview.feedback && ` · "${interview.feedback}"`}
                </span>
              </div>
              <span className={`sp-pill ${interview.result === "Pass" ? "Approved" : "Rejected"}`}>
                {interview.result === "Pass" ? "Passed" : "Failed"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
