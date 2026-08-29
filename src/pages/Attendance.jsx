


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







import React, { useState } from "react";
import { useTeam } from "../context/TeamContext";
import "../styles/attendance.css";
import * as XLSX from "xlsx";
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
  UserCheck,
  UserPlus
} from "lucide-react";

export default function Attendance() {
  const { teamMembers } = useTeam();
  const [searchTerm, setSearchTerm] = useState("");

  const getTodayDateStr = () => new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState(getTodayDateStr);

  const [attendanceStore, setAttendanceStore] = useState(() => {
    const today = getTodayDateStr();
    const initialTodayRecords = {};
    teamMembers?.forEach((m, idx) => {
      const isAbsent = idx === 2;
      const isHalfDay = idx === 4;

      initialTodayRecords[m.id] = {
        status: isAbsent ? "ABSENT" : isHalfDay ? "HALF_DAY" : "PRESENT",
        clockIn: isAbsent ? "--:-- --" : "09:00 AM",
        clockOut: isAbsent ? "--:-- --" : isHalfDay ? "01:30 PM" : "06:00 PM",
        hours: isAbsent ? "0.0 hrs" : isHalfDay ? "4.5 hrs" : "9.0 hrs",
        location: isAbsent ? "N/A" : "Office"
      };
    });

    return {
      [today]: initialTodayRecords
    };
  });

  const currentDayRecords = attendanceStore[selectedDate] || {};

  const handleDateChange = (days) => {
    const curr = new Date(selectedDate);
    curr.setDate(curr.getDate() + days);
    const newDateStr = curr.toISOString().split("T")[0];

    if (!attendanceStore[newDateStr]) {
      const defaultRecords = {};
      teamMembers?.forEach((m) => {
        defaultRecords[m.id] = {
          status: "PRESENT",
          clockIn: "09:00 AM",
          clockOut: "06:00 PM",
          hours: "9.0 hrs",
          location: "Office"
        };
      });
      setAttendanceStore((prev) => ({
        ...prev,
        [newDateStr]: defaultRecords
      }));
    }

    setSelectedDate(newDateStr);
  };

  const updateMemberStatus = (memberId, newStatus) => {
    let clockIn = "--:-- --";
    let clockOut = "--:-- --";
    let hours = "0.0 hrs";
    let location = "N/A";

    if (newStatus === "PRESENT") {
      clockIn = "09:00 AM";
      clockOut = "06:00 PM";
      hours = "9.0 hrs";
      location = "Office";
    } else if (newStatus === "HALF_DAY") {
      clockIn = "09:00 AM";
      clockOut = "01:30 PM";
      hours = "4.5 hrs";
      location = "Office";
    } else if (newStatus === "LEAVE") {
      location = "Approved Leave";
    }

    setAttendanceStore((prev) => ({
      ...prev,
      [selectedDate]: {
        ...prev[selectedDate],
        [memberId]: {
          status: newStatus,
          clockIn,
          clockOut,
          hours,
          location
        }
      }
    }));
  };

  const markAllPresent = () => {
    const updatedDayRecords = { ...currentDayRecords };
    filteredMembers?.forEach((m) => {
      updatedDayRecords[m.id] = {
        status: "PRESENT",
        clockIn: "09:00 AM",
        clockOut: "06:00 PM",
        hours: "9.0 hrs",
        location: "Office"
      };
    });

    setAttendanceStore((prev) => ({
      ...prev,
      [selectedDate]: updatedDayRecords
    }));
  };

  const filteredMembers = teamMembers?.filter((member) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalCount = filteredMembers?.length || 0;
  const presentCount = filteredMembers?.filter(
    (m) => (currentDayRecords[m.id]?.status || "PRESENT") === "PRESENT"
  ).length || 0;

  const absentCount = filteredMembers?.filter(
    (m) => currentDayRecords[m.id]?.status === "ABSENT"
  ).length || 0;

  const leaveOrHalfDayCount = filteredMembers?.filter(
    (m) =>
      currentDayRecords[m.id]?.status === "LEAVE" ||
      currentDayRecords[m.id]?.status === "HALF_DAY"
  ).length || 0;

  const attendancePercentage = totalCount
    ? Math.round((presentCount / totalCount) * 100)
    : 0;

  // =========================================================================
  // 🎯 MULTI-SHEET EXCEL EXPORT (MATCHING SCREENSHOT LAYOUT EXACTLY)
  // =========================================================================
  const exportMultiSheetExcel = () => {
    if (!teamMembers || teamMembers.length === 0) {
      alert("No attendance records found!");
      return;
    }

    const workbook = XLSX.utils.book_new();

    // -----------------------------------------------------------------------
    // SHEET 1: "Intern Details" (Matching Screenshot 1)
    // -----------------------------------------------------------------------
    const detailsRows = teamMembers.map((member, idx) => ({
      "S. No.": idx + 1,
      "Name": member.name,
      "Position": member.role || "Team Member",
      "Tenure (Months)": member.tenure || 2,
      "Starting Date": member.startDate || "01/01/2026",
      "Ending Date": member.endDate || "01/03/2026",
      "Reporting To": member.reportingTo || "Manager",
      "Status": member.activeStatus || "Active"
    }));

    const sheetDetails = XLSX.utils.json_to_sheet(detailsRows);
    sheetDetails["!cols"] = [
      { wch: 8 },  // S. No.
      { wch: 22 }, // Name
      { wch: 25 }, // Position
      { wch: 16 }, // Tenure (Months)
      { wch: 15 }, // Starting Date
      { wch: 15 }, // Ending Date
      { wch: 15 }, // Reporting To
      { wch: 12 }  // Status
    ];
    XLSX.utils.book_append_sheet(workbook, sheetDetails, "Intern Details");

    // -----------------------------------------------------------------------
    // SHEET 2: "Attendance" (Continuous log with repeated rows - Screenshots 2 & 3)
    // -----------------------------------------------------------------------
    const recordedDates = Object.keys(attendanceStore);
    const attendanceLogRows = [];

    recordedDates.forEach((dateStr) => {
      const dayStore = attendanceStore[dateStr] || {};
      teamMembers.forEach((member) => {
        const record = dayStore[member.id] || {
          status: "PRESENT"
        };

        attendanceLogRows.push({
          "Date": dateStr,
          "Intern ID": String(member.id),
          "Intern Name": member.name,
          "Position": member.role || "Team Member",
          "Status": record.status
        });
      });
    });

    const sheetAttendance = XLSX.utils.json_to_sheet(attendanceLogRows);
    sheetAttendance["!cols"] = [
      { wch: 14 }, // Date
      { wch: 12 }, // Intern ID
      { wch: 22 }, // Intern Name
      { wch: 25 }, // Position
      { wch: 12 }  // Status
    ];

    // Autofilter dropdown header ENABLE
    if (attendanceLogRows.length > 0) {
      const range = XLSX.utils.decode_range(sheetAttendance["!ref"]);
      sheetAttendance["!autofilter"] = { ref: XLSX.utils.encode_range(range) };
    }

    XLSX.utils.book_append_sheet(workbook, sheetAttendance, "Attendance");

    // -----------------------------------------------------------------------
    // SHEET 3: "Summary" (Aggregate counts & percentages - Screenshot 4)
    // -----------------------------------------------------------------------
    const totalRecordedDays = recordedDates.length || 1;

    const summaryRows = teamMembers.map((member) => {
      let presentCount = 0;
      let absentCount = 0;
      let leaveCount = 0;

      recordedDates.forEach((dateStr) => {
        const status = attendanceStore[dateStr]?.[member.id]?.status || "PRESENT";
        if (status === "PRESENT") presentCount++;
        else if (status === "ABSENT") absentCount++;
        else if (status === "LEAVE" || status === "HALF_DAY") leaveCount++;
      });

      const presentPct = Number(((presentCount / totalRecordedDays) * 100).toFixed(2));
      const absentPct = Number(((absentCount / totalRecordedDays) * 100).toFixed(2));
      const leavePct = Number(((leaveCount / totalRecordedDays) * 100).toFixed(2));

      return {
        "Intern ID": String(member.id),
        "Intern Name": member.name,
        "Present": presentCount,
        "Absent": absentCount,
        "Leave": leaveCount,
        "Percentage": presentPct,
        "Absent Percentage": absentPct,
        "Leave Percentage": leavePct
      };
    });

    const sheetSummary = XLSX.utils.json_to_sheet(summaryRows);
    sheetSummary["!cols"] = [
      { wch: 12 }, // Intern ID
      { wch: 22 }, // Intern Name
      { wch: 10 }, // Present
      { wch: 10 }, // Absent
      { wch: 10 }, // Leave
      { wch: 14 }, // Percentage
      { wch: 18 }, // Absent Percentage
      { wch: 18 }  // Leave Percentage
    ];

    XLSX.utils.book_append_sheet(workbook, sheetSummary, "Summary");

    // Write & Download complete workbook
    XLSX.writeFile(workbook, "Records_and_Attendance.xlsx");
  };

  return (
    <div className="page-wrapper attendance-page">
      <header className="page-header">
        <div className="header-lhs">
          <h1>Enterprise Attendance & Workforce Log</h1>
          <p>Real-time employee activity, working hours, and leave logs.</p>
        </div>
        <div className="header-actions">
          <button className="secondary-btn" onClick={exportMultiSheetExcel}>
            <Download size={16} /> Export Excel Report (.XLSX)
          </button>
          <button className="primary-btn">
            <UserPlus size={16} /> Add Manual Entry
          </button>
        </div>
      </header>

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
            <span className="metric-label">Absentees</span>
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

      <div className="attendance-main-card">
        <div className="card-toolbar">
          <div className="date-navigator">
            <button className="icon-btn" onClick={() => handleDateChange(-1)}>
              <ChevronLeft size={18} />
            </button>
            <div className="date-picker-box">
              <CalendarIcon size={16} className="calendar-icon" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  const newDateStr = e.target.value;
                  if (newDateStr) {
                    if (!attendanceStore[newDateStr]) {
                      const defaultRecords = {};
                      teamMembers?.forEach((m) => {
                        defaultRecords[m.id] = {
                          status: "PRESENT",
                          clockIn: "09:00 AM",
                          clockOut: "06:00 PM",
                          hours: "9.0 hrs",
                          location: "Office"
                        };
                      });
                      setAttendanceStore((prev) => ({
                        ...prev,
                        [newDateStr]: defaultRecords
                      }));
                    }
                    setSelectedDate(newDateStr);
                  }
                }}
              />
            </div>
            <button className="icon-btn" onClick={() => handleDateChange(1)}>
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
            <button className="action-pill-btn" onClick={markAllPresent}>
              <UserCheck size={16} /> Mark All Present
            </button>
          </div>
        </div>

        <div className="members-scroll-area">
          {filteredMembers?.length === 0 && (
            <div className="no-results" style={{ padding: "30px", textAlign: "center", color: "#64748b" }}>
              <p>No team members matching filter criteria.</p>
            </div>
          )}

          {filteredMembers?.map((member) => {
            const record = currentDayRecords[member.id] || {
              status: "PRESENT",
              clockIn: "09:00 AM",
              clockOut: "06:00 PM",
              hours: "9.0 hrs",
              location: "Office"
            };

            return (
              <div key={member.id} className="member-log-item">
                <div className="member-info">
                  <div className="avatar-small">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="name-box">
                    <span className="member-name">{member.name}</span>
                    <span className="member-role">{member.role}</span>
                  </div>
                </div>

                <div className="status-selector-group">
                  <button
                    className={`status-btn present ${
                      record.status === "PRESENT" ? "active" : ""
                    }`}
                    onClick={() => updateMemberStatus(member.id, "PRESENT")}
                  >
                    Present
                  </button>
                  <button
                    className={`status-btn absent ${
                      record.status === "ABSENT" ? "active" : ""
                    }`}
                    onClick={() => updateMemberStatus(member.id, "ABSENT")}
                  >
                    Absent
                  </button>
                  <button
                    className={`status-btn halfday ${
                      record.status === "HALF_DAY" ? "active" : ""
                    }`}
                    onClick={() => updateMemberStatus(member.id, "HALF_DAY")}
                  >
                    Half Day
                  </button>
                  <button
                    className={`status-btn leave ${
                      record.status === "LEAVE" ? "active" : ""
                    }`}
                    onClick={() => updateMemberStatus(member.id, "LEAVE")}
                  >
                    Leave
                  </button>
                </div>

                <div className="log-times">
                  <div className="log-time-block">
                    <Clock size={14} />
                    <div>
                      <span className="label">IN</span>
                      <span className="value">{record.clockIn}</span>
                    </div>
                  </div>
                  <span className="time-separator">:</span>
                  <div className="log-time-block">
                    <Clock size={14} />
                    <div>
                      <span className="label">OUT</span>
                      <span className="value">{record.clockOut}</span>
                    </div>
                  </div>
                </div>

                <div className="location-hours-box">
                  <span className="hours-badge">{record.hours}</span>
                  <span className="geofence-tag">{record.location}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}