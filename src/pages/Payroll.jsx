import React from "react";
import { useTeam } from "../context/TeamContext";
import "../styles/payroll.css";
import { IndianRupee, FileText, Settings, Banknote } from "lucide-react";

export default function Payroll() {
  const { teamMembers } = useTeam();

  const mockSalaryData = teamMembers?.map((member) => ({
    ...member,
    salary: 45000 + (member.role === 'Growth' ? 20000 : 0),
    netPaid: 45000 + (member.role === 'Growth' ? 20000 : 0) - 5000,
  }));

  return (
    <div className="page-wrapper payroll-page">
      <header className="page-header">
        <div className="header-lhs">
          <h1>Payroll Dashboard</h1>
          <p>Review salary structures, deductions, and payslips.</p>
        </div>
        <div className="header-actions">
          <button className="primary-btn">
            <IndianRupee size={18} /> Process Run
          </button>
          <button className="secondary-btn icon-only-btn">
            <Settings size={18} />
          </button>
        </div>
      </header>

      <div className="payroll-grid">
        <div className="main-table-card">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Role</th>
                  <th>CTC</th>
                  <th>Net Paid</th>
                  <th>Status</th>
                  <th>Payslip</th>
                </tr>
              </thead>
              <tbody>
                {mockSalaryData?.map((member, index) => (
                  <tr key={member.id || index}>
                    <td>
                      <div className="member-cell">
                        <div className="avatar-small">
                          {member.name ? member.name.charAt(0).toUpperCase() : "U"}
                        </div>
                        <div>
                          <span className="member-name">{member.name}</span>
                          {/* 🔴 FIXED HERE: Safe ID conversion to string */}
                          <span className="member-id">
                            UID: {String(member.id || index + 1).padStart(4, '0')}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td><span className="role-badge">{member.role || "Member"}</span></td>
                    <td>₹ {member.salary?.toLocaleString()}</td>
                    <td><strong>₹ {member.netPaid?.toLocaleString()}</strong></td>
                    <td><span className="status-badge Paid">Paid</span></td>
                    <td>
                      <button className="secondary-btn icon-only-btn">
                        <FileText size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="payroll-summary-aside">
          <div className="summary-card">
            <div className="card-header">
              <Banknote size={18} className="card-icon" />
              <h4>Next Payout</h4>
            </div>
            <div className="card-body">
              <span className="amount">₹ 7,85,000</span>
              <span className="date">31 Aug 2026</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}