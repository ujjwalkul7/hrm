import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "../styles/dashboard.css";
import "../styles/login.css";
import "../styles/staff-portal.css";
import { API_URL } from "../config";

const MIN_PASSWORD_LENGTH = 8;

// 👤 Staff: see their details, update their phone, change their password
export default function Profile() {
  const { authHeaders } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [phone, setPhone] = useState("");
  const [phoneMessage, setPhoneMessage] = useState(null);
  const [savingPhone, setSavingPhone] = useState(false);

  const [passwords, setPasswords] = useState({ current: "", next: "", confirm: "" });
  const [passwordMessage, setPasswordMessage] = useState(null);
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    axios
      .get(`${API_URL}/me`, authHeaders())
      .then((res) => {
        setProfile(res.data);
        setPhone(res.data.phone || "");
      })
      .catch((err) => setPhoneMessage({ type: "error", text: err.response?.data?.message || "Failed to load profile" }));
  }, [authHeaders]);

  const handleSavePhone = async (e) => {
    e.preventDefault();
    setSavingPhone(true);
    setPhoneMessage(null);

    try {
      const res = await axios.put(`${API_URL}/me`, { phone }, authHeaders());
      setProfile((prev) => ({ ...prev, phone: res.data.phone }));
      setPhoneMessage({ type: "success", text: "Phone number updated." });
    } catch (err) {
      setPhoneMessage({ type: "error", text: err.response?.data?.message || "Failed to update phone" });
    }

    setSavingPhone(false);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordMessage(null);

    if (passwords.next.length < MIN_PASSWORD_LENGTH) {
      setPasswordMessage({ type: "error", text: `New password must be at least ${MIN_PASSWORD_LENGTH} characters.` });
      return;
    }
    if (passwords.next !== passwords.confirm) {
      setPasswordMessage({ type: "error", text: "New passwords don't match." });
      return;
    }

    setSavingPassword(true);
    try {
      await axios.post(
        `${API_URL}/change-password`,
        { currentPassword: passwords.current, newPassword: passwords.next },
        authHeaders()
      );
      setPasswords({ current: "", next: "", confirm: "" });
      setPasswordMessage({ type: "success", text: "Password changed. Use the new one next time you sign in." });
    } catch (err) {
      setPasswordMessage({ type: "error", text: err.response?.data?.message || "Failed to change password" });
    }
    setSavingPassword(false);
  };

  const setPasswordField = (e) => setPasswords({ ...passwords, [e.target.name]: e.target.value });

  const joined = profile?.joinedDate
    ? new Date(`${profile.joinedDate}T00:00:00`).toLocaleDateString("en-IN", { dateStyle: "medium" })
    : "—";

  return (
    <div className="dashboard-container">
      <div className="top-header">
        <div>
          <h1>My profile</h1>
          <p className="welcome-text">Your details at {profile?.organizationName || "your company"}.</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: "20px" }}>
        <h3 className="sp-card-title">Details</h3>
        {profile ? (
          <div className="sp-details">
            <div><label>Name</label><span>{profile.name}</span></div>
            <div><label>Email</label><span>{profile.email}</span></div>
            <div><label>Company</label><span>{profile.organizationName || "—"}</span></div>
            <div><label>Department</label><span>{profile.department || "—"}</span></div>
            <div><label>Role</label><span>{profile.jobTitle || "—"}</span></div>
            <div><label>Joined</label><span>{joined}</span></div>
            <div><label>Status</label><span>{profile.status || "Active"}</span></div>
          </div>
        ) : (
          <p className="sp-empty">Loading...</p>
        )}
        <p className="sp-muted" style={{ fontSize: "13px", margin: "16px 0 0 0" }}>
          Need a change to your name, email, role or department? Ask your company admin.
        </p>
      </div>

      <div className="sp-grid even">
        <div className="card">
          <h3 className="sp-card-title">Phone number</h3>
          <form className="sp-form" onSubmit={handleSavePhone}>
            <div className="input-group">
              <label>Phone</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" maxLength={20} />
            </div>
            <button type="submit" className="btn-primary-auth" disabled={savingPhone || !profile}>
              {savingPhone ? "Saving..." : "Save phone"}
            </button>
          </form>
          {phoneMessage && <p className={`sp-message ${phoneMessage.type}`}>{phoneMessage.text}</p>}
        </div>

        <div className="card">
          <h3 className="sp-card-title">Change password</h3>
          <form className="sp-form" onSubmit={handleChangePassword}>
            <div className="input-group">
              <label>Current password</label>
              <input type="password" name="current" value={passwords.current} onChange={setPasswordField} required />
            </div>
            <div className="input-group">
              <label>New password</label>
              <input
                type="password"
                name="next"
                value={passwords.next}
                onChange={setPasswordField}
                placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
                required
              />
            </div>
            <div className="input-group">
              <label>Confirm new password</label>
              <input type="password" name="confirm" value={passwords.confirm} onChange={setPasswordField} required />
            </div>
            <button type="submit" className="btn-primary-auth" disabled={savingPassword}>
              {savingPassword ? "Saving..." : "Change password"}
            </button>
          </form>
          {passwordMessage && <p className={`sp-message ${passwordMessage.type}`}>{passwordMessage.text}</p>}
        </div>
      </div>
    </div>
  );
}
