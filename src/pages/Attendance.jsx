


// import React, { useState } from "react";
// import { useTeam } from "../context/TeamContext";
// import "../styles/attendance.css";
// import {
//   Search,
//   Calendar as CalendarIcon,
//   CheckCircle2,
//   XCircle,
//   Clock,
//   AlertTriangle,
//   Download,
//   Users,
//   ChevronLeft,
//   ChevronRight,
//   UserCheck,
//   UserPlus
// } from "lucide-react";

// export default function Attendance() {
//   const { teamMembers } = useTeam();
//   const [searchTerm, setSearchTerm] = useState("");

//   // Real-time Current Date (Today's Date in YYYY-MM-DD format)
//   const getTodayDateStr = () => new Date().toISOString().split("T")[0];

//   const [selectedDate, setSelectedDate] = useState(getTodayDateStr);

//   // Date-wise attendance records storage (Key: "YYYY-MM-DD")
//   const [attendanceStore, setAttendanceStore] = useState(() => {
//     const today = getTodayDateStr();
    
//     // Initializing Today's Mock State
//     const initialTodayRecords = {};
//     teamMembers?.forEach((m, idx) => {
//       // Small variation so stats look dynamic
//       const isAbsent = idx === 2;
//       const isHalfDay = idx === 4;

//       initialTodayRecords[m.id] = {
//         status: isAbsent ? "ABSENT" : isHalfDay ? "HALF_DAY" : "PRESENT",
//         clockIn: isAbsent ? "--:-- --" : "09:00 AM",
//         clockOut: isAbsent ? "--:-- --" : isHalfDay ? "01:30 PM" : "06:00 PM",
//         hours: isAbsent ? "0.0 hrs" : isHalfDay ? "4.5 hrs" : "9.0 hrs",
//         location: isAbsent ? "N/A" : "Office"
//       };
//     });

//     return {
//       [today]: initialTodayRecords
//     };
//   });

//   // Get current active date's attendance object (or default to empty)
//   const currentDayRecords = attendanceStore[selectedDate] || {};

//   // Handle Date Navigation (-1 day / +1 day)
//   const handleDateChange = (days) => {
//     const curr = new Date(selectedDate);
//     curr.setDate(curr.getDate() + days);
//     const newDateStr = curr.toISOString().split("T")[0];
    
//     // Auto-initialize new date with default present records if not already present
//     if (!attendanceStore[newDateStr]) {
//       const defaultRecords = {};
//       teamMembers?.forEach((m) => {
//         defaultRecords[m.id] = {
//           status: "PRESENT",
//           clockIn: "09:00 AM",
//           clockOut: "06:00 PM",
//           hours: "9.0 hrs",
//           location: "Office"
//         };
//       });
//       setAttendanceStore((prev) => ({
//         ...prev,
//         [newDateStr]: defaultRecords
//       }));
//     }

//     setSelectedDate(newDateStr);
//   };

//   // Toggle Member Status for CURRENT SELECTED DATE
//   const updateMemberStatus = (memberId, newStatus) => {
//     let clockIn = "--:-- --";
//     let clockOut = "--:-- --";
//     let hours = "0.0 hrs";
//     let location = "N/A";

//     if (newStatus === "PRESENT") {
//       clockIn = "09:00 AM";
//       clockOut = "06:00 PM";
//       hours = "9.0 hrs";
//       location = "Office";
//     } else if (newStatus === "HALF_DAY") {
//       clockIn = "09:00 AM";
//       clockOut = "01:30 PM";
//       hours = "4.5 hrs";
//       location = "Office";
//     } else if (newStatus === "LEAVE") {
//       location = "Approved Leave";
//     }

//     setAttendanceStore((prev) => ({
//       ...prev,
//       [selectedDate]: {
//         ...prev[selectedDate],
//         [memberId]: {
//           status: newStatus,
//           clockIn,
//           clockOut,
//           hours,
//           location
//         }
//       }
//     }));
//   };

//   // Quick Action: Mark All Present for Current Date
//   const markAllPresent = () => {
//     const updatedDayRecords = { ...currentDayRecords };
//     filteredMembers?.forEach((m) => {
//       updatedDayRecords[m.id] = {
//         status: "PRESENT",
//         clockIn: "09:00 AM",
//         clockOut: "06:00 PM",
//         hours: "9.0 hrs",
//         location: "Office"
//       };
//     });

//     setAttendanceStore((prev) => ({
//       ...prev,
//       [selectedDate]: updatedDayRecords
//     }));
//   };

//   const filteredMembers = teamMembers?.filter((member) =>
//     member.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   // Dynamic Real-time Calculations for selected date
//   const totalCount = filteredMembers?.length || 0;
//   const presentCount = filteredMembers?.filter(
//     (m) => (currentDayRecords[m.id]?.status || "PRESENT") === "PRESENT"
//   ).length || 0;

//   const absentCount = filteredMembers?.filter(
//     (m) => currentDayRecords[m.id]?.status === "ABSENT"
//   ).length || 0;

//   const leaveOrHalfDayCount = filteredMembers?.filter(
//     (m) =>
//       currentDayRecords[m.id]?.status === "LEAVE" ||
//       currentDayRecords[m.id]?.status === "HALF_DAY"
//   ).length || 0;

//   const attendancePercentage = totalCount
//     ? Math.round((presentCount / totalCount) * 100)
//     : 0;

//   return (
//     <div className="page-wrapper attendance-page">
//       {/* Page Header */}
//       <header className="page-header">
//         <div className="header-lhs">
//           <h1>Enterprise Attendance & Workforce Log</h1>
//           <p>Real-time employee activity, working hours, and leave logs.</p>
//         </div>
//         <div className="header-actions">
//           <button className="secondary-btn">
//             <Download size={16} /> Export Logs (.CSV)
//           </button>
//           <button className="primary-btn">
//             <UserPlus size={16} /> Add Manual Entry
//           </button>
//         </div>
//       </header>

//       {/* DYNAMIC METRICS BOARD (Changes live with Date) */}
//       <div className="metrics-dashboard-grid">
//         <div className="metric-card">
//           <div className="metric-icon purple">
//             <Users size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">Total Workforce</span>
//             <span className="metric-value">{totalCount}</span>
//           </div>
//         </div>

//         <div className="metric-card">
//           <div className="metric-icon green">
//             <CheckCircle2 size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">Present Rate</span>
//             <span className="metric-value">
//               {presentCount} <small>({attendancePercentage}%)</small>
//             </span>
//           </div>
//         </div>

//         <div className="metric-card">
//           <div className="metric-icon red">
//             <XCircle size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">Absentees</span>
//             <span className="metric-value">{absentCount}</span>
//           </div>
//         </div>

//         <div className="metric-card">
//           <div className="metric-icon amber">
//             <AlertTriangle size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">On Leave / Half-Day</span>
//             <span className="metric-value">{leaveOrHalfDayCount}</span>
//           </div>
//         </div>
//       </div>

//       {/* Control Card & Table */}
//       <div className="attendance-main-card">
//         <div className="card-toolbar">
//           <div className="date-navigator">
//             <button className="icon-btn" onClick={() => handleDateChange(-1)}>
//               <ChevronLeft size={18} />
//             </button>
//             <div className="date-picker-box">
//               <CalendarIcon size={16} className="calendar-icon" />
//               <input
//                 type="date"
//                 value={selectedDate}
//                 onChange={(e) => {
//                   const newDateStr = e.target.value;
//                   if (newDateStr) {
//                     if (!attendanceStore[newDateStr]) {
//                       const defaultRecords = {};
//                       teamMembers?.forEach((m) => {
//                         defaultRecords[m.id] = {
//                           status: "PRESENT",
//                           clockIn: "09:00 AM",
//                           clockOut: "06:00 PM",
//                           hours: "9.0 hrs",
//                           location: "Office"
//                         };
//                       });
//                       setAttendanceStore((prev) => ({
//                         ...prev,
//                         [newDateStr]: defaultRecords
//                       }));
//                     }
//                     setSelectedDate(newDateStr);
//                   }
//                 }}
//               />
//             </div>
//             <button className="icon-btn" onClick={() => handleDateChange(1)}>
//               <ChevronRight size={18} />
//             </button>
//           </div>

//           <div className="toolbar-right">
//             <div className="search-bar-wrapper">
//               <Search size={16} className="search-icon" />
//               <input
//                 type="text"
//                 placeholder="Search team member..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//             <button className="action-pill-btn" onClick={markAllPresent}>
//               <UserCheck size={16} /> Mark All Present
//             </button>
//           </div>
//         </div>

//         {/* Member Logs List */}
//         <div className="members-scroll-area">
//           {filteredMembers?.length === 0 && (
//             <div className="no-results" style={{ padding: "30px", textAlign: "center", color: "#64748b" }}>
//               <p>No team members matching filter criteria.</p>
//             </div>
//           )}

//           {filteredMembers?.map((member) => {
//             const record = currentDayRecords[member.id] || {
//               status: "PRESENT",
//               clockIn: "09:00 AM",
//               clockOut: "06:00 PM",
//               hours: "9.0 hrs",
//               location: "Office"
//             };

//             return (
//               <div key={member.id} className="member-log-item">
//                 <div className="member-info">
//                   <div className="avatar-small">
//                     {member.name.charAt(0).toUpperCase()}
//                   </div>
//                   <div className="name-box">
//                     <span className="member-name">{member.name}</span>
//                     <span className="member-role">{member.role}</span>
//                   </div>
//                 </div>

//                 <div className="status-selector-group">
//                   <button
//                     className={`status-btn present ${
//                       record.status === "PRESENT" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "PRESENT")}
//                   >
//                     Present
//                   </button>
//                   <button
//                     className={`status-btn absent ${
//                       record.status === "ABSENT" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "ABSENT")}
//                   >
//                     Absent
//                   </button>
//                   <button
//                     className={`status-btn halfday ${
//                       record.status === "HALF_DAY" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "HALF_DAY")}
//                   >
//                     Half Day
//                   </button>
//                   <button
//                     className={`status-btn leave ${
//                       record.status === "LEAVE" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "LEAVE")}
//                   >
//                     Leave
//                   </button>
//                 </div>

//                 <div className="log-times">
//                   <div className="log-time-block">
//                     <Clock size={14} />
//                     <div>
//                       <span className="label">IN</span>
//                       <span className="value">{record.clockIn}</span>
//                     </div>
//                   </div>
//                   <span className="time-separator">:</span>
//                   <div className="log-time-block">
//                     <Clock size={14} />
//                     <div>
//                       <span className="label">OUT</span>
//                       <span className="value">{record.clockOut}</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="location-hours-box">
//                   <span className="hours-badge">{record.hours}</span>
//                   <span className="geofence-tag">{record.location}</span>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }






// import React, { useState } from "react";
// import { useTeam } from "../context/TeamContext";
// import "../styles/attendance.css";
// import * as XLSX from "xlsx";
// import {
//   Search,
//   Calendar as CalendarIcon,
//   CheckCircle2,
//   XCircle,
//   Clock,
//   AlertTriangle,
//   Download,
//   Users,
//   ChevronLeft,
//   ChevronRight,
//   UserCheck,
//   UserPlus
// } from "lucide-react";

// export default function Attendance() {
//   const { teamMembers } = useTeam();
//   const [searchTerm, setSearchTerm] = useState("");

//   const getTodayDateStr = () => new Date().toISOString().split("T")[0];
//   const [selectedDate, setSelectedDate] = useState(getTodayDateStr);

//   const [attendanceStore, setAttendanceStore] = useState(() => {
//     const today = getTodayDateStr();
//     const initialTodayRecords = {};
//     teamMembers?.forEach((m, idx) => {
//       const isAbsent = idx === 2;
//       const isHalfDay = idx === 4;

//       initialTodayRecords[m.id] = {
//         status: isAbsent ? "ABSENT" : isHalfDay ? "HALF_DAY" : "PRESENT",
//         clockIn: isAbsent ? "--:-- --" : "09:00 AM",
//         clockOut: isAbsent ? "--:-- --" : isHalfDay ? "01:30 PM" : "06:00 PM",
//         hours: isAbsent ? "0.0 hrs" : isHalfDay ? "4.5 hrs" : "9.0 hrs",
//         location: isAbsent ? "N/A" : "Office"
//       };
//     });

//     return {
//       [today]: initialTodayRecords
//     };
//   });

//   const currentDayRecords = attendanceStore[selectedDate] || {};

//   const handleDateChange = (days) => {
//     const curr = new Date(selectedDate);
//     curr.setDate(curr.getDate() + days);
//     const newDateStr = curr.toISOString().split("T")[0];
    
//     if (!attendanceStore[newDateStr]) {
//       const defaultRecords = {};
//       teamMembers?.forEach((m) => {
//         defaultRecords[m.id] = {
//           status: "PRESENT",
//           clockIn: "09:00 AM",
//           clockOut: "06:00 PM",
//           hours: "9.0 hrs",
//           location: "Office"
//         };
//       });
//       setAttendanceStore((prev) => ({
//         ...prev,
//         [newDateStr]: defaultRecords
//       }));
//     }

//     setSelectedDate(newDateStr);
//   };

//   const updateMemberStatus = (memberId, newStatus) => {
//     let clockIn = "--:-- --";
//     let clockOut = "--:-- --";
//     let hours = "0.0 hrs";
//     let location = "N/A";

//     if (newStatus === "PRESENT") {
//       clockIn = "09:00 AM";
//       clockOut = "06:00 PM";
//       hours = "9.0 hrs";
//       location = "Office";
//     } else if (newStatus === "HALF_DAY") {
//       clockIn = "09:00 AM";
//       clockOut = "01:30 PM";
//       hours = "4.5 hrs";
//       location = "Office";
//     } else if (newStatus === "LEAVE") {
//       location = "Approved Leave";
//     }

//     setAttendanceStore((prev) => ({
//       ...prev,
//       [selectedDate]: {
//         ...prev[selectedDate],
//         [memberId]: {
//           status: newStatus,
//           clockIn,
//           clockOut,
//           hours,
//           location
//         }
//       }
//     }));
//   };

//   const markAllPresent = () => {
//     const updatedDayRecords = { ...currentDayRecords };
//     filteredMembers?.forEach((m) => {
//       updatedDayRecords[m.id] = {
//         status: "PRESENT",
//         clockIn: "09:00 AM",
//         clockOut: "06:00 PM",
//         hours: "9.0 hrs",
//         location: "Office"
//       };
//     });

//     setAttendanceStore((prev) => ({
//       ...prev,
//       [selectedDate]: updatedDayRecords
//     }));
//   };

//   const filteredMembers = teamMembers?.filter((member) =>
//     member.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const totalCount = filteredMembers?.length || 0;
//   const presentCount = filteredMembers?.filter(
//     (m) => (currentDayRecords[m.id]?.status || "PRESENT") === "PRESENT"
//   ).length || 0;

//   const absentCount = filteredMembers?.filter(
//     (m) => currentDayRecords[m.id]?.status === "ABSENT"
//   ).length || 0;

//   const leaveOrHalfDayCount = filteredMembers?.filter(
//     (m) =>
//       currentDayRecords[m.id]?.status === "LEAVE" ||
//       currentDayRecords[m.id]?.status === "HALF_DAY"
//   ).length || 0;

//   const attendancePercentage = totalCount
//     ? Math.round((presentCount / totalCount) * 100)
//     : 0;

//   // ==========================================
//   // 🚀 MATRIX EXCEL EXPORT (1 Row per Employee + Date Columns with Dropdown Filters)
//   // ==========================================
//   const exportMasterExcel = () => {
//     if (!teamMembers || teamMembers.length === 0) {
//       alert("No attendance records found!");
//       return;
//     }

//     // Saari unique dates sorted order me nikaalein
//     const allDates = Object.keys(attendanceStore).sort();

//     // Matrix Row Construction
//     const excelRows = teamMembers.map((member) => {
//       // Base info for employee
//       const rowObject = {
//         "Employee ID": String(member.id),
//         "Name": member.name,
//         "Role": member.role
//       };

//       // Din-wa-din Columns Add karo (e.g. "2026-08-04", "2026-08-05")
//       allDates.forEach((dateKey) => {
//         const record = attendanceStore[dateKey]?.[member.id];
//         rowObject[dateKey] = record ? record.status : "N/A";
//       });

//       return rowObject;
//     });

//     // Create Worksheet
//     const worksheet = XLSX.utils.json_to_sheet(excelRows);

//     // Auto Column Widths Config
//     const columnWidths = [
//       { wch: 18 }, // ID
//       { wch: 22 }, // Name
//       { wch: 18 }  // Role
//     ];
//     // Dynamics date column widths
//     allDates.forEach(() => columnWidths.push({ wch: 15 }));
//     worksheet["!cols"] = columnWidths;

//     // AUTOMATIC DROPDOWN FILTER ENABLER FOR ALL COLUMNS
//     const range = XLSX.utils.decode_range(worksheet["!ref"]);
//     worksheet["!autofilter"] = { ref: XLSX.utils.encode_range(range) };

//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Datewise Attendance");

//     // File Download
//     XLSX.writeFile(workbook, `Attendance_Matrix_Report.xlsx`);
//   };

//   return (
//     <div className="page-wrapper attendance-page">
//       <header className="page-header">
//         <div className="header-lhs">
//           <h1>Enterprise Attendance & Workforce Log</h1>
//           <p>Real-time employee activity, working hours, and leave logs.</p>
//         </div>
//         <div className="header-actions">
//           <button className="secondary-btn" onClick={exportMasterExcel}>
//             <Download size={16} /> Export Datewise Excel (.XLSX)
//           </button>
//           <button className="primary-btn">
//             <UserPlus size={16} /> Add Manual Entry
//           </button>
//         </div>
//       </header>

//       <div className="metrics-dashboard-grid">
//         <div className="metric-card">
//           <div className="metric-icon purple">
//             <Users size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">Total Workforce</span>
//             <span className="metric-value">{totalCount}</span>
//           </div>
//         </div>

//         <div className="metric-card">
//           <div className="metric-icon green">
//             <CheckCircle2 size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">Present Rate</span>
//             <span className="metric-value">
//               {presentCount} <small>({attendancePercentage}%)</small>
//             </span>
//           </div>
//         </div>

//         <div className="metric-card">
//           <div className="metric-icon red">
//             <XCircle size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">Absentees</span>
//             <span className="metric-value">{absentCount}</span>
//           </div>
//         </div>

//         <div className="metric-card">
//           <div className="metric-icon amber">
//             <AlertTriangle size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">On Leave / Half-Day</span>
//             <span className="metric-value">{leaveOrHalfDayCount}</span>
//           </div>
//         </div>
//       </div>

//       <div className="attendance-main-card">
//         <div className="card-toolbar">
//           <div className="date-navigator">
//             <button className="icon-btn" onClick={() => handleDateChange(-1)}>
//               <ChevronLeft size={18} />
//             </button>
//             <div className="date-picker-box">
//               <CalendarIcon size={16} className="calendar-icon" />
//               <input
//                 type="date"
//                 value={selectedDate}
//                 onChange={(e) => {
//                   const newDateStr = e.target.value;
//                   if (newDateStr) {
//                     if (!attendanceStore[newDateStr]) {
//                       const defaultRecords = {};
//                       teamMembers?.forEach((m) => {
//                         defaultRecords[m.id] = {
//                           status: "PRESENT",
//                           clockIn: "09:00 AM",
//                           clockOut: "06:00 PM",
//                           hours: "9.0 hrs",
//                           location: "Office"
//                         };
//                       });
//                       setAttendanceStore((prev) => ({
//                         ...prev,
//                         [newDateStr]: defaultRecords
//                       }));
//                     }
//                     setSelectedDate(newDateStr);
//                   }
//                 }}
//               />
//             </div>
//             <button className="icon-btn" onClick={() => handleDateChange(1)}>
//               <ChevronRight size={18} />
//             </button>
//           </div>

//           <div className="toolbar-right">
//             <div className="search-bar-wrapper">
//               <Search size={16} className="search-icon" />
//               <input
//                 type="text"
//                 placeholder="Search team member..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//             <button className="action-pill-btn" onClick={markAllPresent}>
//               <UserCheck size={16} /> Mark All Present
//             </button>
//           </div>
//         </div>

//         <div className="members-scroll-area">
//           {filteredMembers?.length === 0 && (
//             <div className="no-results" style={{ padding: "30px", textAlign: "center", color: "#64748b" }}>
//               <p>No team members matching filter criteria.</p>
//             </div>
//           )}

//           {filteredMembers?.map((member) => {
//             const record = currentDayRecords[member.id] || {
//               status: "PRESENT",
//               clockIn: "09:00 AM",
//               clockOut: "06:00 PM",
//               hours: "9.0 hrs",
//               location: "Office"
//             };

//             return (
//               <div key={member.id} className="member-log-item">
//                 <div className="member-info">
//                   <div className="avatar-small">
//                     {member.name.charAt(0).toUpperCase()}
//                   </div>
//                   <div className="name-box">
//                     <span className="member-name">{member.name}</span>
//                     <span className="member-role">{member.role}</span>
//                   </div>
//                 </div>

//                 <div className="status-selector-group">
//                   <button
//                     className={`status-btn present ${
//                       record.status === "PRESENT" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "PRESENT")}
//                   >
//                     Present
//                   </button>
//                   <button
//                     className={`status-btn absent ${
//                       record.status === "ABSENT" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "ABSENT")}
//                   >
//                     Absent
//                   </button>
//                   <button
//                     className={`status-btn halfday ${
//                       record.status === "HALF_DAY" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "HALF_DAY")}
//                   >
//                     Half Day
//                   </button>
//                   <button
//                     className={`status-btn leave ${
//                       record.status === "LEAVE" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "LEAVE")}
//                   >
//                     Leave
//                   </button>
//                 </div>

//                 <div className="log-times">
//                   <div className="log-time-block">
//                     <Clock size={14} />
//                     <div>
//                       <span className="label">IN</span>
//                       <span className="value">{record.clockIn}</span>
//                     </div>
//                   </div>
//                   <span className="time-separator">:</span>
//                   <div className="log-time-block">
//                     <Clock size={14} />
//                     <div>
//                       <span className="label">OUT</span>
//                       <span className="value">{record.clockOut}</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="location-hours-box">
//                   <span className="hours-badge">{record.hours}</span>
//                   <span className="geofence-tag">{record.location}</span>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }














// import React, { useState } from "react";
// import { useTeam } from "../context/TeamContext";
// import "../styles/attendance.css";
// import * as XLSX from "xlsx";
// import {
//   Search,
//   Calendar as CalendarIcon,
//   CheckCircle2,
//   XCircle,
//   Clock,
//   AlertTriangle,
//   Download,
//   Users,
//   ChevronLeft,
//   ChevronRight,
//   UserCheck,
//   UserPlus
// } from "lucide-react";

// export default function Attendance() {
//   const { teamMembers } = useTeam();
//   const [searchTerm, setSearchTerm] = useState("");

//   const getTodayDateStr = () => new Date().toISOString().split("T")[0];
//   const [selectedDate, setSelectedDate] = useState(getTodayDateStr);

//   const [attendanceStore, setAttendanceStore] = useState(() => {
//     const today = getTodayDateStr();
//     const initialTodayRecords = {};
//     teamMembers?.forEach((m, idx) => {
//       const isAbsent = idx === 2;
//       const isHalfDay = idx === 4;

//       initialTodayRecords[m.id] = {
//         status: isAbsent ? "ABSENT" : isHalfDay ? "HALF_DAY" : "PRESENT",
//         clockIn: isAbsent ? "--:-- --" : "09:00 AM",
//         clockOut: isAbsent ? "--:-- --" : isHalfDay ? "01:30 PM" : "06:00 PM",
//         hours: isAbsent ? "0.0 hrs" : isHalfDay ? "4.5 hrs" : "9.0 hrs",
//         location: isAbsent ? "N/A" : "Office"
//       };
//     });

//     return {
//       [today]: initialTodayRecords
//     };
//   });

//   const currentDayRecords = attendanceStore[selectedDate] || {};

//   const handleDateChange = (days) => {
//     const curr = new Date(selectedDate);
//     curr.setDate(curr.getDate() + days);
//     const newDateStr = curr.toISOString().split("T")[0];
    
//     if (!attendanceStore[newDateStr]) {
//       const defaultRecords = {};
//       teamMembers?.forEach((m) => {
//         defaultRecords[m.id] = {
//           status: "PRESENT",
//           clockIn: "09:00 AM",
//           clockOut: "06:00 PM",
//           hours: "9.0 hrs",
//           location: "Office"
//         };
//       });
//       setAttendanceStore((prev) => ({
//         ...prev,
//         [newDateStr]: defaultRecords
//       }));
//     }

//     setSelectedDate(newDateStr);
//   };

//   const updateMemberStatus = (memberId, newStatus) => {
//     let clockIn = "--:-- --";
//     let clockOut = "--:-- --";
//     let hours = "0.0 hrs";
//     let location = "N/A";

//     if (newStatus === "PRESENT") {
//       clockIn = "09:00 AM";
//       clockOut = "06:00 PM";
//       hours = "9.0 hrs";
//       location = "Office";
//     } else if (newStatus === "HALF_DAY") {
//       clockIn = "09:00 AM";
//       clockOut = "01:30 PM";
//       hours = "4.5 hrs";
//       location = "Office";
//     } else if (newStatus === "LEAVE") {
//       location = "Approved Leave";
//     }

//     setAttendanceStore((prev) => ({
//       ...prev,
//       [selectedDate]: {
//         ...prev[selectedDate],
//         [memberId]: {
//           status: newStatus,
//           clockIn,
//           clockOut,
//           hours,
//           location
//         }
//       }
//     }));
//   };

//   const markAllPresent = () => {
//     const updatedDayRecords = { ...currentDayRecords };
//     filteredMembers?.forEach((m) => {
//       updatedDayRecords[m.id] = {
//         status: "PRESENT",
//         clockIn: "09:00 AM",
//         clockOut: "06:00 PM",
//         hours: "9.0 hrs",
//         location: "Office"
//       };
//     });

//     setAttendanceStore((prev) => ({
//       ...prev,
//       [selectedDate]: updatedDayRecords
//     }));
//   };

//   const filteredMembers = teamMembers?.filter((member) =>
//     member.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const totalCount = filteredMembers?.length || 0;
//   const presentCount = filteredMembers?.filter(
//     (m) => (currentDayRecords[m.id]?.status || "PRESENT") === "PRESENT"
//   ).length || 0;

//   const absentCount = filteredMembers?.filter(
//     (m) => currentDayRecords[m.id]?.status === "ABSENT"
//   ).length || 0;

//   const leaveOrHalfDayCount = filteredMembers?.filter(
//     (m) =>
//       currentDayRecords[m.id]?.status === "LEAVE" ||
//       currentDayRecords[m.id]?.status === "HALF_DAY"
//   ).length || 0;

//   const attendancePercentage = totalCount
//     ? Math.round((presentCount / totalCount) * 100)
//     : 0;

//   // ==========================================
//   // 🎯 SINGLE SELECTED DATE EXCEL EXPORT (FIXED)
//   // ==========================================
//   const exportSingleDateExcel = () => {
//     if (!teamMembers || teamMembers.length === 0) {
//       alert("No attendance records found!");
//       return;
//     }

//     // Selected Date ka record nikaalo
//     const dateRecords = attendanceStore[selectedDate] || {};

//     // Single Date Record Construction
//     const excelRows = teamMembers.map((member) => {
//       const record = dateRecords[member.id] || {
//         status: "PRESENT",
//         clockIn: "09:00 AM",
//         clockOut: "06:00 PM",
//         hours: "9.0 hrs",
//         location: "Office"
//       };

//       return {
//         "Employee ID": String(member.id),
//         "Name": member.name,
//         "Role": member.role,
//         "Date": selectedDate,
//         "Status": record.status,
//         "Clock In": record.clockIn,
//         "Clock Out": record.clockOut,
//         "Total Hours": record.hours,
//         "Location": record.location
//       };
//     });

//     // Create Worksheet
//     const worksheet = XLSX.utils.json_to_sheet(excelRows);

//     // Auto Column Widths Config
//     worksheet["!cols"] = [
//       { wch: 15 }, // ID
//       { wch: 22 }, // Name
//       { wch: 20 }, // Role
//       { wch: 15 }, // Date
//       { wch: 12 }, // Status
//       { wch: 12 }, // Clock In
//       { wch: 12 }, // Clock Out
//       { wch: 12 }, // Total Hours
//       { wch: 18 }  // Location
//     ];

//     // AUTOMATIC DROPDOWN FILTER ENABLER
//     const range = XLSX.utils.decode_range(worksheet["!ref"]);
//     worksheet["!autofilter"] = { ref: XLSX.utils.encode_range(range) };

//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, "Attendance Report");

//     // Dynamic File Name according to Selected Date
//     XLSX.writeFile(workbook, `Attendance_Report_${selectedDate}.xlsx`);
//   };

//   return (
//     <div className="page-wrapper attendance-page">
//       <header className="page-header">
//         <div className="header-lhs">
//           <h1>Enterprise Attendance & Workforce Log</h1>
//           <p>Real-time employee activity, working hours, and leave logs.</p>
//         </div>
//         <div className="header-actions">
//           <button className="secondary-btn" onClick={exportSingleDateExcel}>
//             <Download size={16} /> Export Selected Date Excel (.XLSX)
//           </button>
//           <button className="primary-btn">
//             <UserPlus size={16} /> Add Manual Entry
//           </button>
//         </div>
//       </header>

//       <div className="metrics-dashboard-grid">
//         <div className="metric-card">
//           <div className="metric-icon purple">
//             <Users size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">Total Workforce</span>
//             <span className="metric-value">{totalCount}</span>
//           </div>
//         </div>

//         <div className="metric-card">
//           <div className="metric-icon green">
//             <CheckCircle2 size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">Present Rate</span>
//             <span className="metric-value">
//               {presentCount} <small>({attendancePercentage}%)</small>
//             </span>
//           </div>
//         </div>

//         <div className="metric-card">
//           <div className="metric-icon red">
//             <XCircle size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">Absentees</span>
//             <span className="metric-value">{absentCount}</span>
//           </div>
//         </div>

//         <div className="metric-card">
//           <div className="metric-icon amber">
//             <AlertTriangle size={20} />
//           </div>
//           <div className="metric-data">
//             <span className="metric-label">On Leave / Half-Day</span>
//             <span className="metric-value">{leaveOrHalfDayCount}</span>
//           </div>
//         </div>
//       </div>

//       <div className="attendance-main-card">
//         <div className="card-toolbar">
//           <div className="date-navigator">
//             <button className="icon-btn" onClick={() => handleDateChange(-1)}>
//               <ChevronLeft size={18} />
//             </button>
//             <div className="date-picker-box">
//               <CalendarIcon size={16} className="calendar-icon" />
//               <input
//                 type="date"
//                 value={selectedDate}
//                 onChange={(e) => {
//                   const newDateStr = e.target.value;
//                   if (newDateStr) {
//                     if (!attendanceStore[newDateStr]) {
//                       const defaultRecords = {};
//                       teamMembers?.forEach((m) => {
//                         defaultRecords[m.id] = {
//                           status: "PRESENT",
//                           clockIn: "09:00 AM",
//                           clockOut: "06:00 PM",
//                           hours: "9.0 hrs",
//                           location: "Office"
//                         };
//                       });
//                       setAttendanceStore((prev) => ({
//                         ...prev,
//                         [newDateStr]: defaultRecords
//                       }));
//                     }
//                     setSelectedDate(newDateStr);
//                   }
//                 }}
//               />
//             </div>
//             <button className="icon-btn" onClick={() => handleDateChange(1)}>
//               <ChevronRight size={18} />
//             </button>
//           </div>

//           <div className="toolbar-right">
//             <div className="search-bar-wrapper">
//               <Search size={16} className="search-icon" />
//               <input
//                 type="text"
//                 placeholder="Search team member..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//             <button className="action-pill-btn" onClick={markAllPresent}>
//               <UserCheck size={16} /> Mark All Present
//             </button>
//           </div>
//         </div>

//         <div className="members-scroll-area">
//           {filteredMembers?.length === 0 && (
//             <div className="no-results" style={{ padding: "30px", textAlign: "center", color: "#64748b" }}>
//               <p>No team members matching filter criteria.</p>
//             </div>
//           )}

//           {filteredMembers?.map((member) => {
//             const record = currentDayRecords[member.id] || {
//               status: "PRESENT",
//               clockIn: "09:00 AM",
//               clockOut: "06:00 PM",
//               hours: "9.0 hrs",
//               location: "Office"
//             };

//             return (
//               <div key={member.id} className="member-log-item">
//                 <div className="member-info">
//                   <div className="avatar-small">
//                     {member.name.charAt(0).toUpperCase()}
//                   </div>
//                   <div className="name-box">
//                     <span className="member-name">{member.name}</span>
//                     <span className="member-role">{member.role}</span>
//                   </div>
//                 </div>

//                 <div className="status-selector-group">
//                   <button
//                     className={`status-btn present ${
//                       record.status === "PRESENT" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "PRESENT")}
//                   >
//                     Present
//                   </button>
//                   <button
//                     className={`status-btn absent ${
//                       record.status === "ABSENT" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "ABSENT")}
//                   >
//                     Absent
//                   </button>
//                   <button
//                     className={`status-btn halfday ${
//                       record.status === "HALF_DAY" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "HALF_DAY")}
//                   >
//                     Half Day
//                   </button>
//                   <button
//                     className={`status-btn leave ${
//                       record.status === "LEAVE" ? "active" : ""
//                     }`}
//                     onClick={() => updateMemberStatus(member.id, "LEAVE")}
//                   >
//                     Leave
//                   </button>
//                 </div>

//                 <div className="log-times">
//                   <div className="log-time-block">
//                     <Clock size={14} />
//                     <div>
//                       <span className="label">IN</span>
//                       <span className="value">{record.clockIn}</span>
//                     </div>
//                   </div>
//                   <span className="time-separator">:</span>
//                   <div className="log-time-block">
//                     <Clock size={14} />
//                     <div>
//                       <span className="label">OUT</span>
//                       <span className="value">{record.clockOut}</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="location-hours-box">
//                   <span className="hours-badge">{record.hours}</span>
//                   <span className="geofence-tag">{record.location}</span>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }







import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import AttendanceHistory from "../components/AttendanceHistory";
import "../styles/attendance.css";
import * as XLSX from "xlsx";
import { API_URL } from "../config";
import {
  Search,
  Calendar as CalendarIcon,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Download,
  Users,
  ChevronLeft,
  ChevronRight,
  UserCheck
} from "lucide-react";


// YYYY-MM-DD in the browser's local time (toISOString would give the UTC day)
const toDateStr = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const shiftDate = (dateStr, days) => {
  const [y, m, d] = dateStr.split("-").map(Number);
  return toDateStr(new Date(y, m - 1, d + days));
};

// 0 = Sunday … 6 = Saturday
const weekdayOf = (dateStr) => {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).getDay();
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const formatTime = (value) =>
  value ? new Date(value).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "--:-- --";

const STATUS_LABELS = {
  PRESENT: "Present",
  ABSENT: "Absent",
  HALF_DAY: "Half Day",
  LEAVE: "Leave"
};

export default function Attendance() {
  const { authHeaders } = useContext(AuthContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [teamMembers, setTeamMembers] = useState([]);
  const [selectedDate, setSelectedDate] = useState(() => toDateStr(new Date()));
  const [today, setToday] = useState(() => toDateStr(new Date()));
  // userId -> attendance record for the selected date
  const [dayRecords, setDayRecords] = useState({});
  const [error, setError] = useState("");
  // Member whose month-by-month history popup is open
  const [historyMember, setHistoryMember] = useState(null);

  // 👥 Real staff of this company
  useEffect(() => {
    axios
      .get(`${API_URL}/admin/staff`, authHeaders())
      .then((res) => setTeamMembers(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load team members"));
  }, [authHeaders]);

  // 📅 Records for the selected day (staff are marked present when they sign in)
  const [reloadKey, setReloadKey] = useState(0);
  // Weekday numbers that are off (0 = Sunday … 6 = Saturday)
  const [weeklyOffDays, setWeeklyOffDays] = useState([0, 6]);
  const [offDaysMessage, setOffDaysMessage] = useState(null);
  useEffect(() => {
    axios
      .get(`${API_URL}/admin/attendance`, { ...authHeaders(), params: { date: selectedDate } })
      .then((res) => {
        setToday(res.data.today);
        setWeeklyOffDays(res.data.weeklyOffDays);
        setDayRecords(Object.fromEntries(res.data.records.map((r) => [String(r.userId), r])));
      })
      .catch((err) => setError(err.response?.data?.message || "Failed to load attendance"));
  }, [authHeaders, selectedDate, reloadKey]);

  // 🌴 Leave requests waiting for a decision
  const [pendingLeaves, setPendingLeaves] = useState([]);
  useEffect(() => {
    axios
      .get(`${API_URL}/admin/leaves`, { ...authHeaders(), params: { status: "Pending" } })
      .then((res) => setPendingLeaves(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load leave requests"));
  }, [authHeaders]);

  const reviewLeave = async (leave, status) => {
    try {
      await axios.patch(`${API_URL}/admin/leaves/${leave.id}`, { status }, authHeaders());
      setPendingLeaves((prev) => prev.filter((l) => l.id !== leave.id));
      // Approved days become LEAVE in attendance; refresh if the shown day is one of them
      if (status === "Approved" && selectedDate >= leave.from && selectedDate <= leave.to) {
        setReloadKey((k) => k + 1);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update leave request");
    }
  };

  // 🌴 Yearly allowance per leave type (empty = unlimited)
  const [leavePolicy, setLeavePolicy] = useState(null);
  const [policyDraft, setPolicyDraft] = useState(null);
  const [policyMessage, setPolicyMessage] = useState(null);

  useEffect(() => {
    axios
      .get(`${API_URL}/admin/leave-policy`, authHeaders())
      .then((res) => setLeavePolicy(res.data))
      .catch(() => setLeavePolicy(null));
  }, [authHeaders]);

  const startEditPolicy = () => {
    setPolicyDraft(Object.fromEntries(Object.entries(leavePolicy).map(([type, days]) => [type, days ?? ""])));
    setPolicyMessage(null);
  };

  const savePolicy = async () => {
    try {
      const res = await axios.put(`${API_URL}/admin/leave-policy`, policyDraft, authHeaders());
      setLeavePolicy(res.data);
      setPolicyDraft(null);
      setPolicyMessage({ type: "success", text: "Leave policy saved." });
    } catch (err) {
      setPolicyMessage({ type: "error", text: err.response?.data?.message || "Failed to save leave policy" });
    }
  };

  const formatLeaveDate = (dateStr) => {
    const [y, m, d] = dateStr.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  const isFutureDate = selectedDate > today;
  const isToday = selectedDate === today;
  const isOffDate = (dateStr) => weeklyOffDays.includes(weekdayOf(dateStr));
  const isWeeklyOff = isOffDate(selectedDate);

  const toggleOffDay = async (day) => {
    const next = weeklyOffDays.includes(day) ? weeklyOffDays.filter((d) => d !== day) : [...weeklyOffDays, day];
    try {
      const res = await axios.put(`${API_URL}/admin/work-week`, { weeklyOffDays: next }, authHeaders());
      setWeeklyOffDays(res.data.weeklyOffDays);
      setOffDaysMessage({ type: "success", text: "Weekly off days saved." });
    } catch (err) {
      setOffDaysMessage({ type: "error", text: err.response?.data?.message || "Failed to save weekly off days" });
    }
  };

  const updateMemberStatus = async (memberId, newStatus) => {
    try {
      const res = await axios.put(
        `${API_URL}/admin/attendance/${memberId}/${selectedDate}`,
        { status: newStatus },
        authHeaders()
      );
      setDayRecords((prev) => ({ ...prev, [String(memberId)]: res.data }));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update attendance");
    }
  };

  const filteredMembers = teamMembers.filter((member) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const markAllPresent = () => {
    filteredMembers
      .filter((m) => dayRecords[String(m.id)]?.status !== "PRESENT")
      .forEach((m) => updateMemberStatus(m.id, "PRESENT"));
  };

  const statusOf = (member) => dayRecords[String(member.id)]?.status || null;

  const totalCount = filteredMembers.length;
  const presentCount = filteredMembers.filter((m) => statusOf(m) === "PRESENT").length;
  // No record for a past day or today = didn't sign in (weekly off days don't count)
  const absentCount = isFutureDate || isWeeklyOff
    ? 0
    : filteredMembers.filter((m) => statusOf(m) === "ABSENT" || statusOf(m) === null).length;
  const leaveOrHalfDayCount = filteredMembers.filter(
    (m) => statusOf(m) === "LEAVE" || statusOf(m) === "HALF_DAY"
  ).length;

  const attendancePercentage = totalCount ? Math.round((presentCount / totalCount) * 100) : 0;

  // Ends at Logout, or else the last time the member had the app open
  const getHours = (record) => {
    if (!record?.clockIn) return "0.0 hrs";
    const end = record.clockOut || record.lastSeenAt;
    if (!end) return isToday ? "In progress" : "No clock-out";
    const hours = Math.max(0, (new Date(end) - new Date(record.clockIn)) / 3600000);
    return `${hours.toFixed(1)} hrs${!record.clockOut && isToday ? " so far" : ""}`;
  };

  // Shown under OUT when the member never pressed Logout
  const getOutLabel = (record) => {
    if (record?.clockOut) return formatTime(record.clockOut);
    if (record?.clockIn && record?.lastSeenAt) return `${formatTime(record.lastSeenAt)}*`;
    return "--:-- --";
  };

  const getSourceLabel = (record) => {
    if (!record) {
      if (isWeeklyOff) return "Weekly off";
      return isFutureDate ? "Upcoming" : isToday ? "Not signed in yet" : "Did not sign in";
    }
    return record.source === "admin" ? "Set by admin" : "Auto (sign-in)";
  };

  // =========================================================================
  // 🎯 MULTI-SHEET EXCEL EXPORT: the selected date's month, up to today
  // =========================================================================
  const exportMultiSheetExcel = async () => {
    if (teamMembers.length === 0) {
      alert("No attendance records found!");
      return;
    }

    const monthStart = `${selectedDate.slice(0, 8)}01`;
    const [y, m] = selectedDate.split("-").map(Number);
    const monthEnd = toDateStr(new Date(y, m, 0));
    const rangeEnd = monthEnd < today ? monthEnd : today;

    if (monthStart > rangeEnd) {
      alert("This month hasn't started yet.");
      return;
    }

    let records;
    try {
      const res = await axios.get(`${API_URL}/admin/attendance`, {
        ...authHeaders(),
        params: { from: monthStart, to: rangeEnd }
      });
      records = res.data.records;
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load attendance for export");
      return;
    }

    const recordFor = {};
    records.forEach((r) => {
      recordFor[`${r.userId}_${r.date}`] = r;
    });

    const recordedDates = [];
    for (let d = monthStart; d <= rangeEnd; d = shiftDate(d, 1)) recordedDates.push(d);

    const workbook = XLSX.utils.book_new();

    // SHEET 1: "Employee Details"
    const detailsRows = teamMembers.map((member, idx) => ({
      "S. No.": idx + 1,
      "Name": member.name,
      "Position": member.jobTitle || "Team Member",
      "Department": member.department || "",
      "Email": member.email,
      "Joined Date": member.joinedDate || "",
      "Status": member.status || "Active"
    }));

    const sheetDetails = XLSX.utils.json_to_sheet(detailsRows);
    sheetDetails["!cols"] = [{ wch: 8 }, { wch: 22 }, { wch: 22 }, { wch: 14 }, { wch: 28 }, { wch: 14 }, { wch: 12 }];
    XLSX.utils.book_append_sheet(workbook, sheetDetails, "Employee Details");

    // SHEET 2: "Attendance" (one row per member per day)
    const attendanceLogRows = [];
    recordedDates.forEach((dateStr) => {
      teamMembers.forEach((member) => {
        const record = recordFor[`${member.id}_${dateStr}`];
        attendanceLogRows.push({
          "Date": dateStr,
          "Employee Name": member.name,
          "Department": member.department || "",
          "Status": record ? STATUS_LABELS[record.status] : isOffDate(dateStr) ? "Weekly off" : "Absent",
          "Clock In": record?.clockIn ? formatTime(record.clockIn) : "",
          "Clock Out": record?.clockOut ? formatTime(record.clockOut) : ""
        });
      });
    });

    const sheetAttendance = XLSX.utils.json_to_sheet(attendanceLogRows);
    sheetAttendance["!cols"] = [{ wch: 14 }, { wch: 22 }, { wch: 14 }, { wch: 12 }, { wch: 12 }, { wch: 12 }];
    if (attendanceLogRows.length > 0) {
      const range = XLSX.utils.decode_range(sheetAttendance["!ref"]);
      sheetAttendance["!autofilter"] = { ref: XLSX.utils.encode_range(range) };
    }
    XLSX.utils.book_append_sheet(workbook, sheetAttendance, "Attendance");

    // SHEET 3: "Summary" (percentages over working days; weekly off days left out)
    const workingDates = recordedDates.filter((dateStr) => !isOffDate(dateStr));
    const totalDays = workingDates.length || 1;
    const summaryRows = teamMembers.map((member) => {
      let present = 0;
      let absent = 0;
      let leave = 0;

      workingDates.forEach((dateStr) => {
        const status = recordFor[`${member.id}_${dateStr}`]?.status || "ABSENT";
        if (status === "PRESENT") present++;
        else if (status === "ABSENT") absent++;
        else leave++;
      });

      return {
        "Employee Name": member.name,
        "Department": member.department || "",
        "Present": present,
        "Absent": absent,
        "Leave / Half Day": leave,
        "Present %": Number(((present / totalDays) * 100).toFixed(2)),
        "Absent %": Number(((absent / totalDays) * 100).toFixed(2))
      };
    });

    const sheetSummary = XLSX.utils.json_to_sheet(summaryRows);
    sheetSummary["!cols"] = [{ wch: 22 }, { wch: 14 }, { wch: 10 }, { wch: 10 }, { wch: 16 }, { wch: 12 }, { wch: 12 }];
    XLSX.utils.book_append_sheet(workbook, sheetSummary, "Summary");

    XLSX.writeFile(workbook, `Attendance_${selectedDate.slice(0, 7)}.xlsx`);
  };

  return (
    <div className="page-wrapper attendance-page">
      <header className="page-header">
        <div className="header-lhs">
          <h1>Enterprise Attendance & Workforce Log</h1>
          <p>
            Staff are marked present automatically when they sign in each day. OUT times marked * mean the
            member didn't log out, so the last time they had the app open is used. Click a name for their history.
          </p>
        </div>
        <div className="header-actions">
          <button className="secondary-btn" onClick={exportMultiSheetExcel}>
            <Download size={16} /> Export Month (.XLSX)
          </button>
        </div>
      </header>

      {error && (
        <p style={{ margin: "0 0 16px", padding: "10px 12px", background: "#fef2f2", color: "#b91c1c", borderRadius: "8px", fontSize: "13px" }}>
          {error}
        </p>
      )}

      <div className="metrics-dashboard-grid">
        <div className="metric-card">
          <div className="metric-icon purple">
            <Users size={20} />
          </div>
          <div className="metric-data">
            <span className="metric-label">Total Workforce</span>
            <span className="metric-value">{totalCount}</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon green">
            <CheckCircle2 size={20} />
          </div>
          <div className="metric-data">
            <span className="metric-label">Present Rate</span>
            <span className="metric-value">
              {presentCount} <small>({attendancePercentage}%)</small>
            </span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon red">
            <XCircle size={20} />
          </div>
          <div className="metric-data">
            <span className="metric-label">{isToday ? "Absent / Not In Yet" : "Absentees"}</span>
            <span className="metric-value">{absentCount}</span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon amber">
            <AlertTriangle size={20} />
          </div>
          <div className="metric-data">
            <span className="metric-label">On Leave / Half-Day</span>
            <span className="metric-value">{leaveOrHalfDayCount}</span>
          </div>
        </div>
      </div>

      {pendingLeaves.length > 0 && (
        <div className="leave-requests-card">
          <h3>🌴 Leave requests waiting for you · {pendingLeaves.length}</h3>
          {pendingLeaves.map((leave) => (
            <div key={leave.id} className="leave-request-row">
              <div>
                <strong>{leave.memberName}</strong>
                <span className="leave-request-meta">
                  {leave.memberDepartment && `${leave.memberDepartment} · `}
                  {leave.type} leave · {leave.days} day{leave.days > 1 ? "s" : ""} ·{" "}
                  {leave.from === leave.to
                    ? formatLeaveDate(leave.from)
                    : `${formatLeaveDate(leave.from)} → ${formatLeaveDate(leave.to)}`}
                </span>
                {leave.reason && <span className="leave-request-meta">"{leave.reason}"</span>}
                {leave.balance && leave.balance.allowance !== null && (
                  <span className="leave-request-meta leave-balance-note">
                    Balance after approving: {leave.balance.remainingAfter} of {leave.balance.allowance} {leave.type} days
                    left for {leave.balance.year}
                  </span>
                )}
              </div>
              <div className="leave-request-actions">
                <button className="leave-btn approve" onClick={() => reviewLeave(leave, "Approved")}>Approve</button>
                <button className="leave-btn reject" onClick={() => reviewLeave(leave, "Rejected")}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 📅 WEEKLY OFF DAYS */}
      <div className="leave-policy-card">
        <div className="leave-policy-head">
          <h3>📅 Weekly off days</h3>
          <span className="leave-request-meta">
            Off days aren't counted as absent and aren't deducted from leave. Click a day to toggle it.
          </span>
        </div>
        <div className="weekday-toggle-row">
          {WEEKDAYS.map((label, day) => (
            <button
              key={label}
              className={`weekday-toggle ${weeklyOffDays.includes(day) ? "off" : ""}`}
              onClick={() => toggleOffDay(day)}
              title={weeklyOffDays.includes(day) ? "Off day: click to make it a working day" : "Working day: click to make it an off day"}
            >
              {label}
              <small>{weeklyOffDays.includes(day) ? "Off" : "Work"}</small>
            </button>
          ))}
        </div>
        {offDaysMessage && <p className={`leave-policy-message ${offDaysMessage.type}`}>{offDaysMessage.text}</p>}
      </div>

      {/* 🌴 LEAVE POLICY */}
      {leavePolicy && (
        <div className="leave-policy-card">
          <div className="leave-policy-head">
            <h3>🌴 Leave policy · days per year</h3>
            {!policyDraft && (
              <button className="leave-btn edit" onClick={startEditPolicy}>Edit</button>
            )}
          </div>

          <div className="leave-policy-grid">
            {Object.entries(policyDraft || leavePolicy).map(([type, days]) => (
              <div key={type} className="leave-policy-item">
                <span>{type}</span>
                {policyDraft ? (
                  <input
                    type="number"
                    min="0"
                    max="365"
                    placeholder="Unlimited"
                    value={days}
                    onChange={(e) => setPolicyDraft({ ...policyDraft, [type]: e.target.value })}
                  />
                ) : (
                  <strong>{days === null ? "Unlimited" : `${days} days`}</strong>
                )}
              </div>
            ))}
          </div>

          {policyDraft && (
            <div className="leave-policy-actions">
              <span className="leave-request-meta">Leave a box empty for unlimited. Applies to every member, per calendar year.</span>
              <button className="leave-btn reject" onClick={() => setPolicyDraft(null)}>Cancel</button>
              <button className="leave-btn approve" onClick={savePolicy}>Save</button>
            </div>
          )}
          {policyMessage && <p className={`leave-policy-message ${policyMessage.type}`}>{policyMessage.text}</p>}
        </div>
      )}

      <div className="attendance-main-card">
        {isWeeklyOff && (
          <p className="weekly-off-banner">
            📅 {WEEKDAYS[weekdayOf(selectedDate)]} is a weekly off day. Nobody is marked absent; anyone who signed in
            still shows as present.
          </p>
        )}
        <div className="card-toolbar">
          <div className="date-navigator">
            <button className="icon-btn" onClick={() => setSelectedDate(shiftDate(selectedDate, -1))}>
              <ChevronLeft size={18} />
            </button>
            <div className="date-picker-box">
              <CalendarIcon size={16} className="calendar-icon" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  if (e.target.value) setSelectedDate(e.target.value);
                }}
              />
            </div>
            <button className="icon-btn" onClick={() => setSelectedDate(shiftDate(selectedDate, 1))}>
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="toolbar-right">
            <div className="search-bar-wrapper">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search team member..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button className="action-pill-btn" onClick={markAllPresent} disabled={isFutureDate}>
              <UserCheck size={16} /> Mark All Present
            </button>
          </div>
        </div>

        <div className="members-scroll-area">
          {filteredMembers.length === 0 && (
            <div className="no-results" style={{ padding: "30px", textAlign: "center", color: "#64748b" }}>
              <p>
                {teamMembers.length === 0
                  ? "No staff yet. Add members in Team & roles first."
                  : "No team members matching filter criteria."}
              </p>
            </div>
          )}

          {filteredMembers.map((member) => {
            const record = dayRecords[String(member.id)];
            const status = record?.status || null;

            return (
              <div key={member.id} className="member-log-item">
                <div className="member-info">
                  <div className="avatar-small">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="name-box">
                    <button
                      className="member-name member-history-link"
                      onClick={() => setHistoryMember(member)}
                      title="View this member's attendance history"
                    >
                      {member.name}
                    </button>
                    <span className="member-role">
                      {[member.jobTitle, member.department].filter(Boolean).join(" · ")}
                    </span>
                  </div>
                </div>

                <div className="status-selector-group">
                  {Object.entries(STATUS_LABELS).map(([value, label]) => (
                    <button
                      key={value}
                      className={`status-btn ${value === "HALF_DAY" ? "halfday" : value.toLowerCase()} ${
                        status === value ? "active" : ""
                      }`}
                      onClick={() => updateMemberStatus(member.id, value)}
                      disabled={isFutureDate}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="log-times">
                  <div className="log-time-block">
                    <Clock size={14} />
                    <div>
                      <span className="label">IN</span>
                      <span className="value">{formatTime(record?.clockIn)}</span>
                    </div>
                  </div>
                  <span className="time-separator">:</span>
                  <div className="log-time-block">
                    <Clock size={14} />
                    <div>
                      <span className="label">OUT</span>
                      <span
                        className="value"
                        title={record?.clockOut ? "" : "Didn't log out: last time the app was open"}
                      >
                        {getOutLabel(record)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="location-hours-box">
                  <span className="hours-badge">{getHours(record)}</span>
                  <span className="geofence-tag">{getSourceLabel(record)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 📅 ONE MEMBER'S MONTHLY HISTORY */}
      {historyMember && (
        <AttendanceHistory
          endpoint={`/admin/attendance/member/${historyMember.id}`}
          title={historyMember.name}
          subtitle={[historyMember.jobTitle, historyMember.department].filter(Boolean).join(" · ")}
          onClose={() => setHistoryMember(null)}
        />
      )}
    </div>
  );
}
