import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "../styles/login.css";
import { API_URL } from "../config";

const MIN_PASSWORD_LENGTH = 8;
const STAFF_ROLES = ["staff", "member"];

// 🔑 First login: members replace the random password their admin gave them
export default function ChangePassword() {
  const { currentUser, authHeaders, updateCurrentUser, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (newPassword.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }

    setSaving(true);
    try {
      await axios.post(`${API_URL}/change-password`, { newPassword }, authHeaders());
      updateCurrentUser({ mustChangePassword: false });
      navigate(STAFF_ROLES.includes(currentUser?.role) ? "/employee" : "/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to change password. Try again.");
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/staff-login", { replace: true });
  };

  return (
    <div className="change-password-page">
      <div className="login-box animate-fade-in">
        <h2>Set your password</h2>
        <p className="subtitle">
          Hi {currentUser?.name?.split(" ")[0] || "there"}, you signed in with a temporary password from your
          company admin. Choose your own password to continue.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>New password</label>
            <input
              type="password"
              placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={saving}
              autoFocus
              required
            />
          </div>

          <div className="input-group">
            <label>Confirm new password</label>
            <input
              type="password"
              placeholder="Type it again"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={saving}
              required
            />
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="btn-primary-auth" disabled={saving}>
            {saving ? "Saving..." : "Save password & continue"}
          </button>
        </form>

        <p className="auth-footer">
          Not you? <span onClick={handleLogout}>Log out</span>
        </p>
      </div>
    </div>
  );
}
