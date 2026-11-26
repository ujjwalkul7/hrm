import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import PayslipModal from "../components/PayslipModal";
import { monthLabel } from "../utils/monthLabel";
import "../styles/dashboard.css";
import "../styles/staff-portal.css";
import { API_URL } from "../config";


// 💰 Staff: payslips their admin has issued
export default function Payslips() {
  const { currentUser, authHeaders } = useContext(AuthContext);
  const [payslips, setPayslips] = useState(null);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`${API_URL}/payslips`, authHeaders())
      .then((res) => setPayslips(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load payslips"));
  }, [authHeaders]);

  return (
    <div className="dashboard-container">
      <div className="top-header">
        <div>
          <h1>Payslips</h1>
          <p className="welcome-text">Your monthly salary slips. Open one to view or print it.</p>
        </div>
      </div>

      {error && <p className="sp-message error">{error}</p>}

      <div className="card">
        {payslips === null ? (
          <p className="sp-empty">Loading...</p>
        ) : payslips.length === 0 ? (
          <p className="sp-empty">No payslips yet. They appear here once your admin runs payroll.</p>
        ) : (
          payslips.map((payslip) => (
            <div key={payslip.id} className="sp-list-item">
              <div>
                <span className="sp-title">{monthLabel(payslip.month)}</span>
                <span className="sp-sub">
                  Net pay ₹ {payslip.netPaid.toLocaleString("en-IN")} · Gross ₹ {payslip.gross.toLocaleString("en-IN")} ·
                  Issued {new Date(payslip.issuedAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}
                </span>
              </div>
              <button className="sp-btn primary" onClick={() => setSelected(payslip)}>View payslip</button>
            </div>
          ))
        )}
      </div>

      {selected && (
        <PayslipModal
          payslip={selected}
          month={selected.month}
          companyName={currentUser?.organizationName}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
