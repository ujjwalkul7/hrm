import { X, Printer } from "lucide-react";
import { monthLabel } from "../utils/monthLabel";
import "../styles/payroll.css";

const rupees = (value) => `₹ ${Number(value || 0).toLocaleString("en-IN")}`;

// 💰 Payslip receipt: used by the admin Payroll page and the staff Payslips page.
// `preview` = not issued yet (admin looking at the current salary before a run).
export default function PayslipModal({ payslip, month, companyName, preview = false, onClose }) {
  return (
    <div className="payroll-scope">
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container payslip-print" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="brand-badge">{companyName || "LaunchOS HR"}</div>
          <button className="close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="payslip-content">
          <div className="payslip-top">
            <h2>{preview ? "PAYSLIP PREVIEW" : "PAYSLIP RECEIPT"}</h2>
            <div className="payslip-month">{monthLabel(month)}</div>
          </div>

          {preview && (
            <p className="payslip-preview-note">
              Not issued yet. Run payroll for this month to issue it to the employee.
            </p>
          )}

          <div className="employee-info-grid">
            <div>
              <span className="label">Employee Name</span>
              <strong>{payslip.name}</strong>
            </div>
            <div>
              <span className="label">Department / Role</span>
              <strong>{[payslip.department, payslip.jobTitle].filter(Boolean).join(" · ") || "—"}</strong>
            </div>
            <div>
              <span className="label">Email Address</span>
              <strong>{payslip.email || "N/A"}</strong>
            </div>
            <div>
              <span className="label">{preview ? "Status" : "Issued On"}</span>
              <strong>
                {preview ? "Preview" : new Date(payslip.issuedAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}
              </strong>
            </div>
          </div>

          <div className="breakdown-table">
            <div className="breakdown-col">
              <h4>Earnings</h4>
              <div className="breakdown-row">
                <span>Base Salary</span>
                <span>{rupees(payslip.baseSalary)}</span>
              </div>
              <div className="breakdown-row">
                <span>HRA (40%)</span>
                <span>{rupees(payslip.hra)}</span>
              </div>
              <div className="breakdown-row">
                <span>Allowances</span>
                <span>{rupees(payslip.allowances)}</span>
              </div>
              <div className="breakdown-row total">
                <span>Gross Salary</span>
                <span>{rupees(payslip.gross)}</span>
              </div>
            </div>

            <div className="breakdown-col">
              <h4>Deductions</h4>
              <div className="breakdown-row">
                <span>PF ({payslip.pfPercent}%)</span>
                <span>{rupees(payslip.pfDeduction)}</span>
              </div>
              <div className="breakdown-row">
                <span>TDS ({payslip.taxPercent}%)</span>
                <span>{rupees(payslip.taxDeduction)}</span>
              </div>
              <div className="breakdown-row total">
                <span>Total Deductions</span>
                <span>{rupees(payslip.totalDeductions)}</span>
              </div>
            </div>
          </div>

          <div className="net-payable-box">
            <span>NET PAY</span>
            <h3>{rupees(payslip.netPaid)}</h3>
          </div>
        </div>

        <div className="modal-footer">
          <button className="secondary-btn" onClick={() => window.print()}>
            <Printer size={16} /> Print / Save as PDF
          </button>
          <button className="primary-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}
