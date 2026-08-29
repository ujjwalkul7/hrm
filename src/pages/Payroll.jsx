// import React, { useState, useMemo } from "react";
// import { useTeam } from "../context/TeamContext";
// import "../styles/payroll.css";
// import {
//   IndianRupee,
//   FileText,
//   Settings,
//   Banknote,
//   Search,
//   Download,
//   Users,
//   CheckCircle2,
//   TrendingUp,
//   X,
//   Printer
// } from "lucide-react";

// export default function Payroll() {
//   const { teamMembers = [] } = useTeam();

//   // State Management
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedRole, setSelectedRole] = useState("All");
//   const [selectedPayslip, setSelectedPayslip] = useState(null);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [processSuccess, setProcessSuccess] = useState(false);

//   // Dynamic Salary Calculations & Structured Payslip Data
//   const salaryData = useMemo(() => {
//     return (teamMembers.length > 0 ? teamMembers : [
//       { id: 1, name: "Aarav Sharma", role: "Growth", email: "aarav@launchos.com" },
//       { id: 2, name: "Priya Patel", role: "Engineering", email: "priya@launchos.com" },
//       { id: 3, name: "Rohan Verma", role: "Design", email: "rohan@launchos.com" },
//       { id: 4, name: "Ananya Iyer", role: "Growth", email: "ananya@launchos.com" }
//     ]).map((member) => {
//       const baseSalary = member.role === "Growth" ? 65000 : 50000;
//       const hra = Math.round(baseSalary * 0.4);
//       const allowances = 5000;
//       const gross = baseSalary + hra + allowances;
//       const pfDeduction = Math.round(baseSalary * 0.12);
//       const taxDeduction = Math.round(gross * 0.05);
//       const totalDeductions = pfDeduction + taxDeduction;
//       const netPaid = gross - totalDeductions;

//       return {
//         ...member,
//         baseSalary,
//         hra,
//         allowances,
//         gross,
//         pfDeduction,
//         taxDeduction,
//         totalDeductions,
//         netPaid,
//         status: processSuccess ? "Processed" : "Paid"
//       };
//     });
//   }, [teamMembers, processSuccess]);

//   // Filters Logic
//   const filteredData = useMemo(() => {
//     return salaryData.filter((member) => {
//       const matchesSearch =
//         member.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         String(member.id).includes(searchTerm);
//       const matchesRole = selectedRole === "All" || member.role === selectedRole;
//       return matchesSearch && matchesRole;
//     });
//   }, [salaryData, searchTerm, selectedRole]);

//   // Overall Stats
//   const stats = useMemo(() => {
//     const totalPayout = salaryData.reduce((acc, curr) => acc + curr.netPaid, 0);
//     const totalDeductions = salaryData.reduce((acc, curr) => acc + curr.totalDeductions, 0);
//     return {
//       totalPayout,
//       totalDeductions,
//       avgSalary: salaryData.length ? Math.round(totalPayout / salaryData.length) : 0,
//       totalCount: salaryData.length
//     };
//   }, [salaryData]);

//   // Handlers
//   const handleProcessRun = () => {
//     setIsProcessing(true);
//     setTimeout(() => {
//       setIsProcessing(false);
//       setProcessSuccess(true);
//       setTimeout(() => setProcessSuccess(false), 4000);
//     }, 1500);
//   };

//   const handleExportCSV = () => {
//     const headers = ["ID,Name,Role,Gross Salary,Deductions,Net Paid,Status\n"];
//     const rows = filteredData.map(
//       (m) => `${m.id},"${m.name}",${m.role},${m.gross},${m.totalDeductions},${m.netPaid},${m.status}`
//     );
//     const blob = new Blob([headers.concat(rows.join("\n"))], { type: "text/csv" });
//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `Payroll_Report_${new Date().toISOString().slice(0, 10)}.csv`;
//     a.click();
//   };

//   return (
//     <div className="page-wrapper payroll-page">
//       {/* HEADER SECTION */}
//       <header className="page-header">
//         <div className="header-lhs">
//           <h1>Payroll Management</h1>
//           <p>Automated salary disbursements, tax compliance, and digital payslips.</p>
//         </div>
//         <div className="header-actions">
//           <button className="secondary-btn" onClick={handleExportCSV}>
//             <Download size={16} /> Export CSV
//           </button>
//           <button
//             className={`primary-btn ${isProcessing ? "loading" : ""}`}
//             onClick={handleProcessRun}
//             disabled={isProcessing}
//           >
//             <IndianRupee size={18} />
//             {isProcessing ? "Processing..." : "Process Run"}
//           </button>
//           <button className="secondary-btn icon-only-btn" title="Payroll Settings">
//             <Settings size={18} />
//           </button>
//         </div>
//       </header>

//       {/* SUCCESS TOAST */}
//       {processSuccess && (
//         <div className="success-banner">
//           <CheckCircle2 size={18} />
//           <span>Payroll run processed successfully! Notifications sent to all members.</span>
//         </div>
//       )}

//       {/* METRICS / STATS CARDS */}
//       <div className="payroll-stats-grid">
//         <div className="stat-card">
//           <div className="stat-icon green"><Banknote size={20} /></div>
//           <div>
//             <span className="stat-label">Total Monthly Payout</span>
//             <h3 className="stat-value">₹ {stats.totalPayout.toLocaleString("en-IN")}</h3>
//           </div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-icon purple"><Users size={20} /></div>
//           <div>
//             <span className="stat-label">Total Employees</span>
//             <h3 className="stat-value">{stats.totalCount} Members</h3>
//           </div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-icon orange"><TrendingUp size={20} /></div>
//           <div>
//             <span className="stat-label">Avg. Net Salary</span>
//             <h3 className="stat-value">₹ {stats.avgSalary.toLocaleString("en-IN")}</h3>
//           </div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-icon red"><IndianRupee size={20} /></div>
//           <div>
//             <span className="stat-label">TDS & PF Deductions</span>
//             <h3 className="stat-value">₹ {stats.totalDeductions.toLocaleString("en-IN")}</h3>
//           </div>
//         </div>
//       </div>

//       {/* MAIN CONTENT GRID */}
//       <div className="payroll-grid">
//         <div className="main-table-card">
//           {/* SEARCH & FILTER BAR */}
//           <div className="table-toolbar">
//             <div className="search-input-box">
//               <Search size={16} className="search-icon" />
//               <input
//                 type="text"
//                 placeholder="Search employee by name or UID..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//             <div className="filter-group">
//               <select
//                 value={selectedRole}
//                 onChange={(e) => setSelectedRole(e.target.value)}
//                 className="role-select"
//               >
//                 <option value="All">All Departments</option>
//                 <option value="Growth">Growth</option>
//                 <option value="Engineering">Engineering</option>
//                 <option value="Design">Design</option>
//               </select>
//             </div>
//           </div>

//           {/* TABLE SECTION */}
//           <div className="table-wrapper">
//             <table>
//               <thead>
//                 <tr>
//                   <th>Employee</th>
//                   <th>Department</th>
//                   <th>Gross CTC</th>
//                   <th>Deductions</th>
//                   <th>Net Payable</th>
//                   <th>Status</th>
//                   <th style={{ textAlign: "center" }}>Payslip</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredData.length > 0 ? (
//                   filteredData.map((member, index) => (
//                     <tr key={member.id || index}>
//                       <td>
//                         <div className="member-cell">
//                           <div className="avatar-small">
//                             {member.name ? member.name.charAt(0).toUpperCase() : "U"}
//                           </div>
//                           <div>
//                             <span className="member-name">{member.name}</span>
//                             <span className="member-id">
//                               UID: {String(member.id || index + 1).padStart(4, "0")}
//                             </span>
//                           </div>
//                         </div>
//                       </td>
//                       <td>
//                         <span className="role-badge">{member.role || "Member"}</span>
//                       </td>
//                       <td>₹ {member.gross?.toLocaleString("en-IN")}</td>
//                       <td className="deduction-text">- ₹ {member.totalDeductions?.toLocaleString("en-IN")}</td>
//                       <td>
//                         <strong className="net-paid">
//                           ₹ {member.netPaid?.toLocaleString("en-IN")}
//                         </strong>
//                       </td>
//                       <td>
//                         <span className={`status-badge ${member.status}`}>
//                           {member.status}
//                         </span>
//                       </td>
//                       <td style={{ textAlign: "center" }}>
//                         <button
//                           className="secondary-btn icon-only-btn action-btn"
//                           title="View Payslip"
//                           onClick={() => setSelectedPayslip(member)}
//                         >
//                           <FileText size={16} />
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="7" className="no-data-cell">
//                       No matching employee payroll records found.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* ASIDE SUMMARY CARD */}
//         <aside className="payroll-summary-aside">
//           <div className="summary-card">
//             <div className="card-header">
//               <Banknote size={18} className="card-icon" />
//               <h4>Next Scheduled Run</h4>
//             </div>
//             <div className="card-body">
//               <span className="amount">₹ {stats.totalPayout.toLocaleString("en-IN")}</span>
//               <span className="date">31 Aug 2026</span>
//               <div className="cycle-badge">Auto-Debit Enabled</div>
//             </div>
//           </div>

//           <div className="summary-card compliance-card">
//             <h4>Tax & Compliance</h4>
//             <ul>
//               <li><span>PF Submission:</span> <strong className="green-txt">Compliant</strong></li>
//               <li><span>TDS Deduction:</span> <strong className="green-txt">Filed</strong></li>
//               <li><span>Form 16 Generation:</span> <strong>Automated</strong></li>
//             </ul>
//           </div>
//         </aside>
//       </div>

//       {/* PAYSLIP MODAL POPUP */}
//       {selectedPayslip && (
//         <div className="modal-overlay" onClick={() => setSelectedPayslip(null)}>
//           <div className="modal-container" onClick={(e) => e.stopPropagation()}>
//             <div className="modal-header">
//               <div className="brand-badge">LaunchOS HR</div>
//               <button className="close-btn" onClick={() => setSelectedPayslip(null)}>
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="payslip-content" id="printable-payslip">
//               <div className="payslip-top">
//                 <h2>PAYSLIP RECEIPT</h2>
//                 <p className="payslip-month">For Month: August 2026</p>
//               </div>

//               <div className="employee-info-grid">
//                 <div>
//                   <span className="label">Employee Name</span>
//                   <strong>{selectedPayslip.name}</strong>
//                 </div>
//                 <div>
//                   <span className="label">Employee UID</span>
//                   <strong>UID-{String(selectedPayslip.id).padStart(4, "0")}</strong>
//                 </div>
//                 <div>
//                   <span className="label">Department</span>
//                   <strong>{selectedPayslip.role}</strong>
//                 </div>
//                 <div>
//                   <span className="label">Payment Mode</span>
//                   <strong>Direct Bank Transfer</strong>
//                 </div>
//               </div>

//               <div className="breakdown-table">
//                 <div className="breakdown-col">
//                   <h4>Earnings</h4>
//                   <div className="breakdown-row"><span>Basic Salary</span><span>₹ {selectedPayslip.baseSalary.toLocaleString("en-IN")}</span></div>
//                   <div className="breakdown-row"><span>HRA</span><span>₹ {selectedPayslip.hra.toLocaleString("en-IN")}</span></div>
//                   <div className="breakdown-row"><span>Special Allowances</span><span>₹ {selectedPayslip.allowances.toLocaleString("en-IN")}</span></div>
//                   <div className="breakdown-row total"><span>Total Earnings</span><span>₹ {selectedPayslip.gross.toLocaleString("en-IN")}</span></div>
//                 </div>

//                 <div className="breakdown-col">
//                   <h4>Deductions</h4>
//                   <div className="breakdown-row"><span>Provident Fund (PF)</span><span>₹ {selectedPayslip.pfDeduction.toLocaleString("en-IN")}</span></div>
//                   <div className="breakdown-row"><span>TDS / Income Tax</span><span>₹ {selectedPayslip.taxDeduction.toLocaleString("en-IN")}</span></div>
//                   <div className="breakdown-row total"><span>Total Deductions</span><span>₹ {selectedPayslip.totalDeductions.toLocaleString("en-IN")}</span></div>
//                 </div>
//               </div>

//               <div className="net-payable-box">
//                 <span>NET PAYABLE AMOUNT</span>
//                 <h3>₹ {selectedPayslip.netPaid.toLocaleString("en-IN")}</h3>
//               </div>
//             </div>

//             <div className="modal-footer">
//               <button className="secondary-btn" onClick={() => window.print()}>
//                 <Printer size={16} /> Print Payslip
//               </button>
//               <button className="primary-btn" onClick={() => setSelectedPayslip(null)}>
//                 Done
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }







// import React, { useState, useMemo, useEffect } from "react";
// import { useTeam } from "../context/TeamContext";
// import "../styles/payroll.css";
// import {
//   IndianRupee,
//   FileText,
//   Settings,
//   Banknote,
//   Search,
//   Download,
//   Users,
//   CheckCircle2,
//   TrendingUp,
//   X,
//   Printer,
//   Edit3,
//   Check,
//   RotateCcw
// } from "lucide-react";

// export default function Payroll() {
//   const { teamMembers = [] } = useTeam();

//   // State Management
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedRole, setSelectedRole] = useState("All");
//   const [selectedPayslip, setSelectedPayslip] = useState(null);
//   const [isProcessing, setIsProcessing] = useState(false);
//   const [processSuccess, setProcessSuccess] = useState(false);

//   // Editable Member Salaries State
//   const [editableSalaries, setEditableSalaries] = useState({});
//   const [editingId, setEditingId] = useState(null);
//   const [tempEditValues, setTempEditValues] = useState({});

//   // Default Fallback Initializer
//   const defaultMembers = useMemo(() => {
//     return teamMembers.length > 0
//       ? teamMembers
//       : [
//           { id: 1, name: "Aarav Sharma", role: "Growth", email: "aarav@launchos.com" },
//           { id: 2, name: "Priya Patel", role: "Engineering", email: "priya@launchos.com" },
//           { id: 3, name: "Rohan Verma", role: "Design", email: "rohan@launchos.com" },
//           { id: 4, name: "Ananya Iyer", role: "Growth", email: "ananya@launchos.com" }
//         ];
//   }, [teamMembers]);

//   // Sync state with incoming team members
//   useEffect(() => {
//     const initialSalaryMap = {};
//     defaultMembers.forEach((m) => {
//       const defaultBase = m.role === "Growth" ? 65000 : 50000;
//       const defaultAllowances = 5000;
//       const defaultHra = Math.round(defaultBase * 0.4);
//       initialSalaryMap[m.id] = {
//         baseSalary: defaultBase,
//         gross: defaultBase + defaultHra + defaultAllowances,
//         allowances: defaultAllowances,
//         pfPercent: 12,
//         taxPercent: 5
//       };
//     });
//     setEditableSalaries(initialSalaryMap);
//   }, [defaultMembers]);

//   // Dynamic Salary Calculations & Structured Data
//   const salaryData = useMemo(() => {
//     return defaultMembers.map((member) => {
//       const customConfig = editableSalaries[member.id] || {
//         baseSalary: member.role === "Growth" ? 65000 : 50000,
//         gross: 96000,
//         allowances: 5000,
//         pfPercent: 12,
//         taxPercent: 5
//       };

//       const baseSalary = Number(customConfig.baseSalary) || 0;
//       const allowances = Number(customConfig.allowances) || 0;
//       const gross = Number(customConfig.gross) || (baseSalary + Math.round(baseSalary * 0.4) + allowances);
//       const pfPercent = Number(customConfig.pfPercent) || 0;
//       const taxPercent = Number(customConfig.taxPercent) || 0;

//       const hra = Math.round(baseSalary * 0.4);
//       const pfDeduction = Math.round((baseSalary * pfPercent) / 100);
//       const taxDeduction = Math.round((gross * taxPercent) / 100);
//       const totalDeductions = pfDeduction + taxDeduction;
//       const netPaid = gross - totalDeductions;

//       return {
//         ...member,
//         baseSalary,
//         hra,
//         allowances,
//         gross,
//         pfPercent,
//         taxPercent,
//         pfDeduction,
//         taxDeduction,
//         totalDeductions,
//         netPaid,
//         status: processSuccess ? "Processed" : "Paid"
//       };
//     });
//   }, [defaultMembers, editableSalaries, processSuccess]);

//   // Edit Handlers
//   const startEditing = (member) => {
//     setEditingId(member.id);
//     setTempEditValues({
//       baseSalary: member.baseSalary,
//       gross: member.gross,
//       allowances: member.allowances,
//       pfPercent: member.pfPercent,
//       taxPercent: member.taxPercent
//     });
//   };

//   // Jab user Gross CTC change kare
//   const handleGrossChange = (newGross) => {
//     const grossVal = Number(newGross) || 0;
//     const allowances = Number(tempEditValues.allowances) || 0;
//     // Back calculate Base Pay based on Gross: Gross = Base + (0.4 * Base) + Allowances => Gross - Allowances = 1.4 * Base
//     const calculatedBase = Math.max(0, Math.round((grossVal - allowances) / 1.4));

//     setTempEditValues({
//       ...tempEditValues,
//       gross: newGross,
//       baseSalary: calculatedBase
//     });
//   };

//   // Jab user Base Salary change kare
//   const handleBaseChange = (newBase) => {
//     const baseVal = Number(newBase) || 0;
//     const allowances = Number(tempEditValues.allowances) || 0;
//     const calculatedGross = baseVal + Math.round(baseVal * 0.4) + allowances;

//     setTempEditValues({
//       ...tempEditValues,
//       baseSalary: newBase,
//       gross: calculatedGross
//     });
//   };

//   const handleSaveEdit = (id) => {
//     setEditableSalaries((prev) => ({
//       ...prev,
//       [id]: { ...tempEditValues }
//     }));
//     setEditingId(null);
//   };

//   const handleCancelEdit = () => {
//     setEditingId(null);
//     setTempEditValues({});
//   };

//   // Filters Logic
//   const filteredData = useMemo(() => {
//     return salaryData.filter((member) => {
//       const matchesSearch =
//         member.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         String(member.id).includes(searchTerm);
//       const matchesRole = selectedRole === "All" || member.role === selectedRole;
//       return matchesSearch && matchesRole;
//     });
//   }, [salaryData, searchTerm, selectedRole]);

//   // Overall Stats
//   const stats = useMemo(() => {
//     const totalPayout = salaryData.reduce((acc, curr) => acc + curr.netPaid, 0);
//     const totalDeductions = salaryData.reduce((acc, curr) => acc + curr.totalDeductions, 0);
//     return {
//       totalPayout,
//       totalDeductions,
//       avgSalary: salaryData.length ? Math.round(totalPayout / salaryData.length) : 0,
//       totalCount: salaryData.length
//     };
//   }, [salaryData]);

//   // Processing Handler
//   const handleProcessRun = () => {
//     setIsProcessing(true);
//     setTimeout(() => {
//       setIsProcessing(false);
//       setProcessSuccess(true);
//       setTimeout(() => setProcessSuccess(false), 4000);
//     }, 1500);
//   };

//   // CSV Export
//   const handleExportCSV = () => {
//     const headers = ["ID,Name,Role,Base Salary,HRA,Allowances,Gross CTC,PF Deduction,TDS,Total Deductions,Net Paid,Status\n"];
//     const rows = filteredData.map(
//       (m) =>
//         `${m.id},"${m.name}",${m.role},${m.baseSalary},${m.hra},${m.allowances},${m.gross},${m.pfDeduction},${m.taxDeduction},${m.totalDeductions},${m.netPaid},${m.status}`
//     );
//     const blob = new Blob([headers.concat(rows.join("\n"))], { type: "text/csv" });
//     const url = window.URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `Payroll_Report_${new Date().toISOString().slice(0, 10)}.csv`;
//     a.click();
//   };

//   return (
//     <div className="page-wrapper payroll-page">
//       {/* HEADER SECTION */}
//       <header className="page-header">
//         <div className="header-lhs">
//           <h1>Payroll Management</h1>
//           <p>Automated salary disbursements, tax compliance, and dynamic payslips.</p>
//         </div>
//         <div className="header-actions">
//           <button className="secondary-btn" onClick={handleExportCSV}>
//             <Download size={16} /> Export CSV
//           </button>
//           <button
//             className={`primary-btn ${isProcessing ? "loading" : ""}`}
//             onClick={handleProcessRun}
//             disabled={isProcessing}
//           >
//             <IndianRupee size={18} />
//             {isProcessing ? "Processing..." : "Process Run"}
//           </button>
//           <button className="secondary-btn icon-only-btn" title="Payroll Settings">
//             <Settings size={18} />
//           </button>
//         </div>
//       </header>

//       {/* SUCCESS TOAST */}
//       {processSuccess && (
//         <div className="success-banner">
//           <CheckCircle2 size={18} />
//           <span>Payroll run processed successfully! Notifications sent to all members.</span>
//         </div>
//       )}

//       {/* METRICS / STATS CARDS */}
//       <div className="payroll-stats-grid">
//         <div className="stat-card">
//           <div className="stat-icon green"><Banknote size={20} /></div>
//           <div>
//             <span className="stat-label">Total Monthly Payout</span>
//             <h3 className="stat-value">₹ {stats.totalPayout.toLocaleString("en-IN")}</h3>
//           </div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-icon purple"><Users size={20} /></div>
//           <div>
//             <span className="stat-label">Total Employees</span>
//             <h3 className="stat-value">{stats.totalCount} Members</h3>
//           </div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-icon orange"><TrendingUp size={20} /></div>
//           <div>
//             <span className="stat-label">Avg. Net Salary</span>
//             <h3 className="stat-value">₹ {stats.avgSalary.toLocaleString("en-IN")}</h3>
//           </div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-icon red"><IndianRupee size={20} /></div>
//           <div>
//             <span className="stat-label">TDS & PF Deductions</span>
//             <h3 className="stat-value">₹ {stats.totalDeductions.toLocaleString("en-IN")}</h3>
//           </div>
//         </div>
//       </div>

//       {/* MAIN CONTENT GRID */}
//       <div className="payroll-grid">
//         <div className="main-table-card">
//           {/* SEARCH & FILTER BAR */}
//           <div className="table-toolbar">
//             <div className="search-input-box">
//               <Search size={16} className="search-icon" />
//               <input
//                 type="text"
//                 placeholder="Search employee by name or UID..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//             <div className="filter-group">
//               <select
//                 value={selectedRole}
//                 onChange={(e) => setSelectedRole(e.target.value)}
//                 className="role-select"
//               >
//                 <option value="All">All Departments</option>
//                 <option value="Growth">Growth</option>
//                 <option value="Engineering">Engineering</option>
//                 <option value="Design">Design</option>
//               </select>
//             </div>
//           </div>

//           {/* TABLE SECTION */}
//           <div className="table-wrapper">
//             <table>
//               <thead>
//                 <tr>
//                   <th>Employee</th>
//                   <th>Base Pay & Allowances</th>
//                   <th>Gross CTC</th>
//                   <th>Deductions (PF / TDS)</th>
//                   <th>Net Payable</th>
//                   <th>Status</th>
//                   <th style={{ textAlign: "center" }}>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {filteredData.length > 0 ? (
//                   filteredData.map((member, index) => {
//                     const isEditing = editingId === member.id;

//                     return (
//                       <tr key={member.id || index}>
//                         {/* Member Details */}
//                         <td>
//                           <div className="member-cell">
//                             <div className="avatar-small">
//                               {member.name ? member.name.charAt(0).toUpperCase() : "U"}
//                             </div>
//                             <div>
//                               <span className="member-name">{member.name}</span>
//                               <span className="member-id">
//                                 UID: {String(member.id || index + 1).padStart(4, "0")}
//                               </span>
//                             </div>
//                           </div>
//                         </td>

//                         {/* Base Pay & Allowances */}
//                         <td>
//                           {isEditing ? (
//                             <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
//                               <div>
//                                 <small style={{ fontSize: "10px", color: "#64748b" }}>Base Pay:</small>
//                                 <input
//                                   type="number"
//                                   value={tempEditValues.baseSalary}
//                                   onChange={(e) => handleBaseChange(e.target.value)}
//                                   style={{ width: "110px", padding: "3px 6px", fontSize: "12px", display: "block" }}
//                                 />
//                               </div>
//                               <div>
//                                 <small style={{ fontSize: "10px", color: "#64748b" }}>Allowances:</small>
//                                 <input
//                                   type="number"
//                                   value={tempEditValues.allowances}
//                                   onChange={(e) =>
//                                     setTempEditValues({ ...tempEditValues, allowances: e.target.value })
//                                   }
//                                   style={{ width: "110px", padding: "3px 6px", fontSize: "12px", display: "block" }}
//                                 />
//                               </div>
//                             </div>
//                           ) : (
//                             <div>
//                               <div>Base: ₹ {member.baseSalary?.toLocaleString("en-IN")}</div>
//                               <small style={{ color: "#64748b" }}>
//                                 Extra: ₹ {member.allowances?.toLocaleString("en-IN")}
//                               </small>
//                             </div>
//                           )}
//                         </td>

//                         {/* Gross CTC (Directly Editable!) */}
//                         <td>
//                           {isEditing ? (
//                             <div>
//                               <small style={{ fontSize: "10px", color: "#64748b", display: "block" }}>Gross CTC:</small>
//                               <input
//                                 type="number"
//                                 value={tempEditValues.gross}
//                                 onChange={(e) => handleGrossChange(e.target.value)}
//                                 style={{
//                                   width: "110px",
//                                   padding: "4px 6px",
//                                   fontSize: "13px",
//                                   fontWeight: "bold",
//                                   border: "1px solid #3b82f6"
//                                 }}
//                               />
//                             </div>
//                           ) : (
//                             <strong>₹ {member.gross?.toLocaleString("en-IN")}</strong>
//                           )}
//                         </td>

//                         {/* Deductions (PF% / TDS%) */}
//                         <td>
//                           {isEditing ? (
//                             <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
//                               <div style={{ fontSize: "12px" }}>
//                                 PF %:{" "}
//                                 <input
//                                   type="number"
//                                   value={tempEditValues.pfPercent}
//                                   onChange={(e) =>
//                                     setTempEditValues({ ...tempEditValues, pfPercent: e.target.value })
//                                   }
//                                   style={{ width: "50px", padding: "2px 4px" }}
//                                 />
//                               </div>
//                               <div style={{ fontSize: "12px" }}>
//                                 Tax %:{" "}
//                                 <input
//                                   type="number"
//                                   value={tempEditValues.taxPercent}
//                                   onChange={(e) =>
//                                     setTempEditValues({ ...tempEditValues, taxPercent: e.target.value })
//                                   }
//                                   style={{ width: "50px", padding: "2px 4px" }}
//                                 />
//                               </div>
//                             </div>
//                           ) : (
//                             <div>
//                               <span className="deduction-text">
//                                 - ₹ {member.totalDeductions?.toLocaleString("en-IN")}
//                               </span>
//                               <div>
//                                 <small style={{ color: "#94a3b8" }}>
//                                   ({member.pfPercent}% PF, {member.taxPercent}% Tax)
//                                 </small>
//                               </div>
//                             </div>
//                           )}
//                         </td>

//                         {/* Net Payable */}
//                         <td>
//                           <strong className="net-paid">
//                             ₹ {member.netPaid?.toLocaleString("en-IN")}
//                           </strong>
//                         </td>

//                         {/* Status */}
//                         <td>
//                           <span className={`status-badge ${member.status}`}>
//                             {member.status}
//                           </span>
//                         </td>

//                         {/* Action Buttons */}
//                         <td style={{ textAlign: "center" }}>
//                           <div style={{ display: "flex", gap: "6px", justifyContent: "center" }}>
//                             {isEditing ? (
//                               <>
//                                 <button
//                                   className="secondary-btn icon-only-btn"
//                                   title="Save Changes"
//                                   style={{ color: "#16a34a", borderColor: "#16a34a" }}
//                                   onClick={() => handleSaveEdit(member.id)}
//                                 >
//                                   <Check size={14} />
//                                 </button>
//                                 <button
//                                   className="secondary-btn icon-only-btn"
//                                   title="Cancel"
//                                   style={{ color: "#dc2626", borderColor: "#dc2626" }}
//                                   onClick={handleCancelEdit}
//                                 >
//                                   <RotateCcw size={14} />
//                                 </button>
//                               </>
//                             ) : (
//                               <>
//                                 <button
//                                   className="secondary-btn icon-only-btn action-btn"
//                                   title="Edit Salary & Gross CTC"
//                                   onClick={() => startEditing(member)}
//                                 >
//                                   <Edit3 size={15} />
//                                 </button>
//                                 <button
//                                   className="secondary-btn icon-only-btn action-btn"
//                                   title="View Payslip"
//                                   onClick={() => setSelectedPayslip(member)}
//                                 >
//                                   <FileText size={15} />
//                                 </button>
//                               </>
//                             )}
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })
//                 ) : (
//                   <tr>
//                     <td colSpan="7" className="no-data-cell">
//                       No matching employee payroll records found.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* ASIDE SUMMARY CARD */}
//         <aside className="payroll-summary-aside">
//           <div className="summary-card">
//             <div className="card-header">
//               <Banknote size={18} className="card-icon" />
//               <h4>Next Scheduled Run</h4>
//             </div>
//             <div className="card-body">
//               <span className="amount">₹ {stats.totalPayout.toLocaleString("en-IN")}</span>
//               <span className="date">31 Aug 2026</span>
//               <div className="cycle-badge">Auto-Debit Enabled</div>
//             </div>
//           </div>

//           <div className="summary-card compliance-card">
//             <h4>Tax & Compliance</h4>
//             <ul>
//               <li><span>PF Submission:</span> <strong className="green-txt">Compliant</strong></li>
//               <li><span>TDS Deduction:</span> <strong className="green-txt">Filed</strong></li>
//               <li><span>Form 16 Generation:</span> <strong>Automated</strong></li>
//             </ul>
//           </div>
//         </aside>
//       </div>

//       {/* PAYSLIP MODAL POPUP */}
//       {selectedPayslip && (
//         <div className="modal-overlay" onClick={() => setSelectedPayslip(null)}>
//           <div className="modal-container" onClick={(e) => e.stopPropagation()}>
//             <div className="modal-header">
//               <div className="brand-badge">LaunchOS HR</div>
//               <button className="close-btn" onClick={() => setSelectedPayslip(null)}>
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="payslip-content" id="printable-payslip">
//               <div className="payslip-top">
//                 <h2>PAYSLIP RECEIPT</h2>
//                 <p className="payslip-month">For Month: August 2026</p>
//               </div>

//               <div className="employee-info-grid">
//                 <div>
//                   <span className="label">Employee Name</span>
//                   <strong>{selectedPayslip.name}</strong>
//                 </div>
//                 <div>
//                   <span className="label">Employee UID</span>
//                   <strong>UID-{String(selectedPayslip.id).padStart(4, "0")}</strong>
//                 </div>
//                 <div>
//                   <span className="label">Department</span>
//                   <strong>{selectedPayslip.role}</strong>
//                 </div>
//                 <div>
//                   <span className="label">Payment Mode</span>
//                   <strong>Direct Bank Transfer</strong>
//                 </div>
//               </div>

//               <div className="breakdown-table">
//                 <div className="breakdown-col">
//                   <h4>Earnings</h4>
//                   <div className="breakdown-row"><span>Basic Salary</span><span>₹ {selectedPayslip.baseSalary.toLocaleString("en-IN")}</span></div>
//                   <div className="breakdown-row"><span>HRA (40%)</span><span>₹ {selectedPayslip.hra.toLocaleString("en-IN")}</span></div>
//                   <div className="breakdown-row"><span>Special Allowances</span><span>₹ {selectedPayslip.allowances.toLocaleString("en-IN")}</span></div>
//                   <div className="breakdown-row total"><span>Total Gross CTC</span><span>₹ {selectedPayslip.gross.toLocaleString("en-IN")}</span></div>
//                 </div>

//                 <div className="breakdown-col">
//                   <h4>Deductions</h4>
//                   <div className="breakdown-row"><span>Provident Fund ({selectedPayslip.pfPercent}%)</span><span>₹ {selectedPayslip.pfDeduction.toLocaleString("en-IN")}</span></div>
//                   <div className="breakdown-row"><span>TDS / Income Tax ({selectedPayslip.taxPercent}%)</span><span>₹ {selectedPayslip.taxDeduction.toLocaleString("en-IN")}</span></div>
//                   <div className="breakdown-row total"><span>Total Deductions</span><span>₹ {selectedPayslip.totalDeductions.toLocaleString("en-IN")}</span></div>
//                 </div>
//               </div>

//               <div className="net-payable-box">
//                 <span>NET PAYABLE AMOUNT</span>
//                 <h3>₹ {selectedPayslip.netPaid.toLocaleString("en-IN")}</h3>
//               </div>
//             </div>

//             <div className="modal-footer">
//               <button className="secondary-btn" onClick={() => window.print()}>
//                 <Printer size={16} /> Print Payslip
//               </button>
//               <button className="primary-btn" onClick={() => setSelectedPayslip(null)}>
//                 Done
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }






import React, { useState, useMemo, useEffect } from "react";
import { useTeam } from "../context/TeamContext";
import "../styles/payroll.css";
import {
  IndianRupee,
  FileText,
  Settings,
  Banknote,
  Search,
  Download,
  Users,
  CheckCircle2,
  TrendingUp,
  X,
  Printer,
  Edit3,
  Check,
  RotateCcw
} from "lucide-react";

export default function Payroll() {
  const { teamMembers = [] } = useTeam();

  // State Management
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("All");
  const [selectedPayslip, setSelectedPayslip] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processSuccess, setProcessSuccess] = useState(false);

  // Editable Member Salaries State
  const [editableSalaries, setEditableSalaries] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [tempEditValues, setTempEditValues] = useState({});

  // Default Fallback Initializer
  const defaultMembers = useMemo(() => {
    return teamMembers.length > 0
      ? teamMembers
      : [
          { id: 1, name: "Aarav Sharma", role: "Growth", email: "aarav@launchos.com" },
          { id: 2, name: "Priya Patel", role: "Engineering", email: "priya@launchos.com" },
          { id: 3, name: "Rohan Verma", role: "Design", email: "rohan@launchos.com" },
          { id: 4, name: "Ananya Iyer", role: "Growth", email: "ananya@launchos.com" }
        ];
  }, [teamMembers]);

  // Sync state with incoming team members
  useEffect(() => {
    const initialSalaryMap = {};
    defaultMembers.forEach((m) => {
      const defaultBase = m.role === "Growth" ? 65000 : 50000;
      const defaultAllowances = 5000;
      const defaultHra = Math.round(defaultBase * 0.4);
      initialSalaryMap[m.id] = {
        baseSalary: defaultBase,
        gross: defaultBase + defaultHra + defaultAllowances,
        allowances: defaultAllowances,
        pfPercent: 12,
        taxPercent: 5
      };
    });
    setEditableSalaries(initialSalaryMap);
  }, [defaultMembers]);

  // Dynamic Salary Calculations & Structured Data
  const salaryData = useMemo(() => {
    return defaultMembers.map((member) => {
      const customConfig = editableSalaries[member.id] || {
        baseSalary: member.role === "Growth" ? 65000 : 50000,
        gross: 96000,
        allowances: 5000,
        pfPercent: 12,
        taxPercent: 5
      };

      const baseSalary = Number(customConfig.baseSalary) || 0;
      const allowances = Number(customConfig.allowances) || 0;
      const gross = Number(customConfig.gross) || (baseSalary + Math.round(baseSalary * 0.4) + allowances);
      const pfPercent = Number(customConfig.pfPercent) || 0;
      const taxPercent = Number(customConfig.taxPercent) || 0;

      const hra = Math.round(baseSalary * 0.4);
      const pfDeduction = Math.round((baseSalary * pfPercent) / 100);
      const taxDeduction = Math.round((gross * taxPercent) / 100);
      const totalDeductions = pfDeduction + taxDeduction;
      const netPaid = gross - totalDeductions;

      return {
        ...member,
        baseSalary,
        hra,
        allowances,
        gross,
        pfPercent,
        taxPercent,
        pfDeduction,
        taxDeduction,
        totalDeductions,
        netPaid,
        status: processSuccess ? "Processed" : "Paid"
      };
    });
  }, [defaultMembers, editableSalaries, processSuccess]);

  // Edit Handlers
  const startEditing = (member) => {
    setEditingId(member.id);
    setTempEditValues({
      baseSalary: member.baseSalary,
      gross: member.gross,
      allowances: member.allowances,
      pfPercent: member.pfPercent,
      taxPercent: member.taxPercent
    });
  };

  const handleGrossChange = (newGross) => {
    const grossVal = Number(newGross) || 0;
    const allowances = Number(tempEditValues.allowances) || 0;
    const calculatedBase = Math.max(0, Math.round((grossVal - allowances) / 1.4));

    setTempEditValues((prev) => ({
      ...prev,
      gross: newGross,
      baseSalary: calculatedBase
    }));
  };

  const handleBaseChange = (newBase) => {
    const baseVal = Number(newBase) || 0;
    const allowances = Number(tempEditValues.allowances) || 0;
    const calculatedGross = baseVal + Math.round(baseVal * 0.4) + allowances;

    setTempEditValues((prev) => ({
      ...prev,
      baseSalary: newBase,
      gross: calculatedGross
    }));
  };

  const handleSaveEdit = (id) => {
    setEditableSalaries((prev) => ({
      ...prev,
      [id]: { ...tempEditValues }
    }));
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setTempEditValues({});
  };

  // Filters Logic
  const filteredData = useMemo(() => {
    return salaryData.filter((member) => {
      const matchesSearch =
        member.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        String(member.id).includes(searchTerm);
      const matchesRole = selectedRole === "All" || member.role === selectedRole;
      return matchesSearch && matchesRole;
    });
  }, [salaryData, searchTerm, selectedRole]);

  // Overall Stats
  const stats = useMemo(() => {
    const totalPayout = salaryData.reduce((acc, curr) => acc + curr.netPaid, 0);
    const totalDeductions = salaryData.reduce((acc, curr) => acc + curr.totalDeductions, 0);
    return {
      totalPayout,
      totalDeductions,
      avgSalary: salaryData.length ? Math.round(totalPayout / salaryData.length) : 0,
      totalCount: salaryData.length
    };
  }, [salaryData]);

  // Processing Handler
  const handleProcessRun = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setProcessSuccess(true);
      setTimeout(() => setProcessSuccess(false), 4000);
    }, 1500);
  };

  // CSV Export
  const handleExportCSV = () => {
    const headers = ["ID,Name,Role,Base Salary,HRA,Allowances,Gross CTC,PF Deduction,TDS,Total Deductions,Net Paid,Status\n"];
    const rows = filteredData.map(
      (m) =>
        `${m.id},"${m.name}",${m.role},${m.baseSalary},${m.hra},${m.allowances},${m.gross},${m.pfDeduction},${m.taxDeduction},${m.totalDeductions},${m.netPaid},${m.status}`
    );
    const blob = new Blob([headers.concat(rows.join("\n"))], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Payroll_Report_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className="payroll-page">
      {/* HEADER SECTION */}
      <header className="page-header">
        <div className="header-lhs">
          <h1>Payroll Management</h1>
          <p>Automated salary disbursements, tax compliance, and dynamic payslips.</p>
        </div>
        <div className="header-actions">
          <button className="secondary-btn" onClick={handleExportCSV}>
            <Download size={16} /> Export CSV
          </button>
          <button
            className={`primary-btn ${isProcessing ? "loading" : ""}`}
            onClick={handleProcessRun}
            disabled={isProcessing}
          >
            <IndianRupee size={18} />
            {isProcessing ? "Processing..." : "Process Run"}
          </button>
          <button className="secondary-btn icon-only-btn" title="Payroll Settings">
            <Settings size={18} />
          </button>
        </div>
      </header>

      {/* SUCCESS TOAST */}
      {processSuccess && (
        <div className="success-banner">
          <CheckCircle2 size={18} />
          <span>Payroll run processed successfully! Notifications sent to all members.</span>
        </div>
      )}

      {/* METRICS CARDS */}
      <div className="payroll-stats-grid">
        <div className="stat-card">
          <div className="stat-icon green"><Banknote size={20} /></div>
          <div>
            <span className="stat-label">Total Monthly Payout</span>
            <h3 className="stat-value">₹ {stats.totalPayout.toLocaleString("en-IN")}</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple"><Users size={20} /></div>
          <div>
            <span className="stat-label">Total Employees</span>
            <h3 className="stat-value">{stats.totalCount} Members</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange"><TrendingUp size={20} /></div>
          <div>
            <span className="stat-label">Avg. Net Salary</span>
            <h3 className="stat-value">₹ {stats.avgSalary.toLocaleString("en-IN")}</h3>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon red"><IndianRupee size={20} /></div>
          <div>
            <span className="stat-label">TDS & PF Deductions</span>
            <h3 className="stat-value">₹ {stats.totalDeductions.toLocaleString("en-IN")}</h3>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT GRID */}
      <div className="payroll-grid">
        <div className="main-table-card">
          {/* SEARCH & FILTER BAR */}
          <div className="table-toolbar">
            <div className="search-input-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search employee by name or UID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="filter-group">
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="role-select"
              >
                <option value="All">All Departments</option>
                <option value="Growth">Growth</option>
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
              </select>
            </div>
          </div>

          {/* TABLE SECTION */}
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Base Pay & Allowances</th>
                  <th>Gross CTC</th>
                  <th>Deductions (PF / TDS)</th>
                  <th>Net Payable</th>
                  <th>Status</th>
                  <th style={{ textAlign: "center" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length > 0 ? (
                  filteredData.map((member, index) => {
                    const isEditing = editingId === member.id;

                    return (
                      <tr key={member.id || index}>
                        {/* Member Details */}
                        <td>
                          <div className="member-cell">
                            <div className="avatar-small">
                              {member.name ? member.name.charAt(0).toUpperCase() : "U"}
                            </div>
                            <div>
                              <span className="member-name">{member.name}</span>
                              <span className="member-id">
                                UID: {String(member.id || index + 1).padStart(4, "0")}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Base Pay & Allowances */}
                        <td>
                          {isEditing ? (
                            <div className="edit-cell-stack">
                              <div>
                                <small>Base Pay:</small>
                                <input
                                  type="number"
                                  className="edit-input"
                                  value={tempEditValues.baseSalary}
                                  onChange={(e) => handleBaseChange(e.target.value)}
                                />
                              </div>
                              <div>
                                <small>Allowances:</small>
                                <input
                                  type="number"
                                  className="edit-input"
                                  value={tempEditValues.allowances}
                                  onChange={(e) =>
                                    setTempEditValues({ ...tempEditValues, allowances: e.target.value })
                                  }
                                />
                              </div>
                            </div>
                          ) : (
                            <div>
                              <div>Base: ₹ {member.baseSalary?.toLocaleString("en-IN")}</div>
                              <small style={{ color: "#64748b" }}>
                                Extra: ₹ {member.allowances?.toLocaleString("en-IN")}
                              </small>
                            </div>
                          )}
                        </td>

                        {/* Gross CTC */}
                        <td>
                          {isEditing ? (
                            <div>
                              <small>Gross CTC:</small>
                              <input
                                type="number"
                                className="edit-input bold-input"
                                value={tempEditValues.gross}
                                onChange={(e) => handleGrossChange(e.target.value)}
                              />
                            </div>
                          ) : (
                            <strong>₹ {member.gross?.toLocaleString("en-IN")}</strong>
                          )}
                        </td>

                        {/* Deductions (PF% / TDS%) */}
                        <td>
                          {isEditing ? (
                            <div className="edit-cell-stack">
                              <div>
                                <small>PF %:</small>
                                <input
                                  type="number"
                                  className="edit-input mini-input"
                                  value={tempEditValues.pfPercent}
                                  onChange={(e) =>
                                    setTempEditValues({ ...tempEditValues, pfPercent: e.target.value })
                                  }
                                />
                              </div>
                              <div>
                                <small>Tax %:</small>
                                <input
                                  type="number"
                                  className="edit-input mini-input"
                                  value={tempEditValues.taxPercent}
                                  onChange={(e) =>
                                    setTempEditValues({ ...tempEditValues, taxPercent: e.target.value })
                                  }
                                />
                              </div>
                            </div>
                          ) : (
                            <div>
                              <span className="deduction-text">
                                - ₹ {member.totalDeductions?.toLocaleString("en-IN")}
                              </span>
                              <div>
                                <small style={{ color: "#94a3b8" }}>
                                  ({member.pfPercent}% PF, {member.taxPercent}% Tax)
                                </small>
                              </div>
                            </div>
                          )}
                        </td>

                        {/* Net Payable */}
                        <td>
                          <strong className="net-paid">
                            ₹ {member.netPaid?.toLocaleString("en-IN")}
                          </strong>
                        </td>

                        {/* Status */}
                        <td>
                          <span className={`status-badge ${member.status}`}>
                            {member.status}
                          </span>
                        </td>

                        {/* Action Buttons */}
                        <td style={{ textAlign: "center" }}>
                          <div className="actions-flex">
                            {isEditing ? (
                              <>
                                <button
                                  className="secondary-btn icon-only-btn btn-success"
                                  title="Save Changes"
                                  onClick={() => handleSaveEdit(member.id)}
                                >
                                  <Check size={14} />
                                </button>
                                <button
                                  className="secondary-btn icon-only-btn btn-danger"
                                  title="Cancel"
                                  onClick={handleCancelEdit}
                                >
                                  <RotateCcw size={14} />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  className="secondary-btn icon-only-btn action-btn"
                                  title="Edit Salary & Gross CTC"
                                  onClick={() => startEditing(member)}
                                >
                                  <Edit3 size={15} />
                                </button>
                                <button
                                  className="secondary-btn icon-only-btn action-btn"
                                  title="View Payslip"
                                  onClick={() => setSelectedPayslip(member)}
                                >
                                  <FileText size={15} />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="7" className="no-data-cell">
                      No matching employee payroll records found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ASIDE SUMMARY CARD */}
        <aside className="payroll-summary-aside">
          <div className="summary-card">
            <div className="card-header">
              <Banknote size={18} className="card-icon" />
              <h4>Next Scheduled Run</h4>
            </div>
            <div className="card-body">
              <span className="amount">₹ {stats.totalPayout.toLocaleString("en-IN")}</span>
              <span className="date">31 Aug 2026</span>
              <div className="cycle-badge">Auto-Debit Enabled</div>
            </div>
          </div>

          <div className="summary-card compliance-card">
            <h4>Tax & Compliance</h4>
            <ul>
              <li><span>PF Submission:</span> <strong className="green-txt">Compliant</strong></li>
              <li><span>TDS Deduction:</span> <strong className="green-txt">Filed</strong></li>
              <li><span>Form 16 Generation:</span> <strong>Automated</strong></li>
            </ul>
          </div>
        </aside>
      </div>

      {/* PAYSLIP MODAL POPUP */}
      {selectedPayslip && (
        <div className="modal-overlay" onClick={() => setSelectedPayslip(null)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="brand-badge">LaunchOS HR</div>
              <button className="close-btn" onClick={() => setSelectedPayslip(null)}>
                <X size={18} />
              </button>
            </div>

            <div className="payslip-content">
              <div className="payslip-top">
                <h2>PAYSLIP RECEIPT</h2>
                <div className="payslip-month">August 2026</div>
              </div>

              <div className="employee-info-grid">
                <div>
                  <span className="label">Employee Name</span>
                  <strong>{selectedPayslip.name}</strong>
                </div>
                <div>
                  <span className="label">Department / Role</span>
                  <strong>{selectedPayslip.role}</strong>
                </div>
                <div>
                  <span className="label">Employee ID</span>
                  <strong>UID-{String(selectedPayslip.id).padStart(4, "0")}</strong>
                </div>
                <div>
                  <span className="label">Email Address</span>
                  <strong>{selectedPayslip.email || "N/A"}</strong>
                </div>
              </div>

              <div className="breakdown-table">
                <div className="breakdown-col">
                  <h4>Earnings</h4>
                  <div className="breakdown-row">
                    <span>Base Salary</span>
                    <span>₹ {selectedPayslip.baseSalary?.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="breakdown-row">
                    <span>HRA (40%)</span>
                    <span>₹ {selectedPayslip.hra?.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="breakdown-row">
                    <span>Allowances</span>
                    <span>₹ {selectedPayslip.allowances?.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="breakdown-row total">
                    <span>Gross Salary</span>
                    <span>₹ {selectedPayslip.gross?.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <div className="breakdown-col">
                  <h4>Deductions</h4>
                  <div className="breakdown-row">
                    <span>PF ({selectedPayslip.pfPercent}%)</span>
                    <span>₹ {selectedPayslip.pfDeduction?.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="breakdown-row">
                    <span>TDS ({selectedPayslip.taxPercent}%)</span>
                    <span>₹ {selectedPayslip.taxDeduction?.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="breakdown-row total">
                    <span>Total Deductions</span>
                    <span>₹ {selectedPayslip.totalDeductions?.toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>

              <div className="net-payable-box">
                <span>NET AMOUNT TRANSFERRING</span>
                <h3>₹ {selectedPayslip.netPaid?.toLocaleString("en-IN")}</h3>
              </div>
            </div>

            <div className="modal-footer">
              <button className="secondary-btn" onClick={() => window.print()}>
                <Printer size={16} /> Print Payslip
              </button>
              <button className="primary-btn" onClick={() => setSelectedPayslip(null)}>
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}