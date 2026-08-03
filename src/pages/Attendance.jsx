// import React, { useState } from "react";
// import { useTeam } from "../context/TeamContext";
// import "../styles/attendance.css";
// import { ArrowLeftRight, Clock, MapPin, Search } from "lucide-react";

// export default function Attendance() {
//   const { teamMembers } = useTeam();
//   const [searchTerm, setSearchTerm] = useState("");

//   const filteredMembers = teamMembers?.filter((member) =>
//     member.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="page-wrapper attendance-page">
//       <header className="page-header">
//         <div className="header-lhs">
//           <h1>Attendance Management</h1>
//           <p>Real-time clock-in/out logs and geofencing.</p>
//         </div>
//         <div className="header-actions">
//           <button className="primary-btn">
//             <MapPin size={18} /> Geofence Settings
//           </button>
//         </div>
//       </header>

//       <div className="attendance-grid">
//         <div className="attendance-main-card">
//           <div className="card-header">
//             <h3>Today's Summary</h3>
//             <div className="search-bar-wrapper">
//               <Search size={18} className="search-icon" />
//               <input
//                 type="text"
//                 placeholder="Search team..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//             </div>
//           </div>
//           <div className="members-scroll-area">
//             {filteredMembers?.length === 0 && (
//               <p className="no-results">No team members found.</p>
//             )}
//             {filteredMembers?.map((member) => (
//               <div key={member.id} className="member-log-item">
//                 <div className="member-info">
//                   <div className="avatar-small">
//                     {member.name.charAt(0).toUpperCase()}
//                   </div>
//                   <div>
//                     <span className="member-name">{member.name}</span>
//                     <span className="member-role">{member.role}</span>
//                   </div>
//                 </div>
//                 <div className="log-times">
//                   <div className="log-time-block">
//                     <Clock size={16} />
//                     <div>
//                       <span className="label">Clock In</span>
//                       <span className="value">09:02 AM</span>
//                     </div>
//                   </div>
//                   <ArrowLeftRight size={16} className="divider-icon" />
//                   <div className="log-time-block">
//                     <Clock size={16} />
//                     <div>
//                       <span className="label">Clock Out</span>
//                       <span className="value Pending">--:-- --</span>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="status-badge On-Time">On-Time</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }









// import React, { useState } from "react";
// import { useTeam } from "../context/TeamContext";
// import "../styles/attendance.css";
// import {
//   MapPin,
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
//   UserCheck
// } from "lucide-react";

// export default function Attendance() {
//   const { teamMembers } = useTeam();
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedDate, setSelectedDate] = useState(
//     new Date().toISOString().split("T")[0]
//   );

//   // Initialize state with default mock attendance statuses
//   const [attendanceRecords, setAttendanceRecords] = useState(() => {
//     const initial = {};
//     teamMembers?.forEach((m) => {
//       initial[m.id] = {
//         status: "PRESENT", // PRESENT, ABSENT, HALF_DAY, LEAVE
//         clockIn: "09:00 AM",
//         clockOut: "06:00 PM",
//         hours: "9.0 hrs",
//         location: "Office (In-Geofence)"
//       };
//     });
//     return initial;
//   });

//   // Handle Date Navigation
//   const handleDateChange = (days) => {
//     const curr = new Date(selectedDate);
//     curr.setDate(curr.getDate() + days);
//     setSelectedDate(curr.toISOString().split("T")[0]);
//   };

//   // Toggle Attendance Status for individual member
//   const updateMemberStatus = (memberId, newStatus) => {
//     setAttendanceRecords((prev) => {
//       let clockIn = "--:-- --";
//       let clockOut = "--:-- --";
//       let hours = "0.0 hrs";
//       let location = "N/A";

//       if (newStatus === "PRESENT") {
//         clockIn = "09:00 AM";
//         clockOut = "06:00 PM";
//         hours = "9.0 hrs";
//         location = "Office (In-Geofence)";
//       } else if (newStatus === "HALF_DAY") {
//         clockIn = "09:00 AM";
//         clockOut = "01:30 PM";
//         hours = "4.5 hrs";
//         location = "Office (In-Geofence)";
//       } else if (newStatus === "LEAVE") {
//         location = "Approved Leave";
//       }

//       return {
//         ...prev,
//         [memberId]: {
//           status: newStatus,
//           clockIn,
//           clockOut,
//           hours,
//           location
//         }
//       };
//     });
//   };

//   // Bulk Quick Actions
//   const markAllPresent = () => {
//     const updated = { ...attendanceRecords };
//     filteredMembers?.forEach((m) => {
//       updated[m.id] = {
//         status: "PRESENT",
//         clockIn: "09:00 AM",
//         clockOut: "06:00 PM",
//         hours: "9.0 hrs",
//         location: "Office (In-Geofence)"
//       };
//     });
//     setAttendanceRecords(updated);
//   };

//   const filteredMembers = teamMembers?.filter((member) =>
//     member.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   // Calculate Metrics
//   const totalCount = filteredMembers?.length || 0;
//   const presentCount = filteredMembers?.filter(
//     (m) => attendanceRecords[m.id]?.status === "PRESENT"
//   ).length || 0;
//   const absentCount = filteredMembers?.filter(
//     (m) => attendanceRecords[m.id]?.status === "ABSENT"
//   ).length || 0;
//   const leaveCount = filteredMembers?.filter(
//     (m) => attendanceRecords[m.id]?.status === "LEAVE"
//   ).length || 0;

//   const attendancePercentage = totalCount
//     ? Math.round((presentCount / totalCount) * 100)
//     : 0;

//   return (
//     <div className="page-wrapper attendance-page">
//       {/* Header Section */}
//       <header className="page-header">
//         <div className="header-lhs">
//           <h1>Enterprise Attendance & Workforce Log</h1>
//           <p>Real-time geofence tracking, automated hours, and leave logs.</p>
//         </div>
//         <div className="header-actions">
//           <button className="secondary-btn">
//             <Download size={16} /> Export Logs (.CSV)
//           </button>
//           <button className="primary-btn">
//             <MapPin size={16} /> Geofence Rule Engine
//           </button>
//         </div>
//       </header>

//       {/* Corporate Summary Metrics Bar */}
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
//             <span className="metric-value">{leaveCount}</span>
//           </div>
//         </div>
//       </div>

//       {/* Main Table & Controls Card */}
//       <div className="attendance-main-card">
//         {/* Date Selector & Search Control Bar */}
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
//                 onChange={(e) => setSelectedDate(e.target.value)}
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

//         {/* Member Log Rows */}
//         <div className="members-scroll-area">
//           {filteredMembers?.length === 0 && (
//             <div className="no-results">
//               <p>No team members matching filter criteria.</p>
//             </div>
//           )}

//           {filteredMembers?.map((member) => {
//             const record = attendanceRecords[member.id] || {
//               status: "ABSENT",
//               clockIn: "--:-- --",
//               clockOut: "--:-- --",
//               hours: "0.0 hrs",
//               location: "N/A"
//             };

//             return (
//               <div key={member.id} className="member-log-item">
//                 {/* Employee Details */}
//                 <div className="member-info">
//                   <div className="avatar-small">
//                     {member.name.charAt(0).toUpperCase()}
//                   </div>
//                   <div className="name-box">
//                     <span className="member-name">{member.name}</span>
//                     <span className="member-role">{member.role}</span>
//                   </div>
//                 </div>

//                 {/* Interactive Status Switcher */}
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

//                 {/* Clock Timings Block */}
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

//                 {/* Geofence & Total Hours */}
//                 <div className="location-hours-box">
//                   <span className="hours-badge">{record.hours}</span>
//                   <span className="geofence-tag">
//                     <MapPin size={11} /> {record.location}
//                   </span>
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
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  // Initialize state with default mock attendance statuses
  const [attendanceRecords, setAttendanceRecords] = useState(() => {
    const initial = {};
    teamMembers?.forEach((m) => {
      initial[m.id] = {
        status: "PRESENT", // PRESENT, ABSENT, HALF_DAY, LEAVE
        clockIn: "09:00 AM",
        clockOut: "06:00 PM",
        hours: "9.0 hrs",
        location: "Office"
      };
    });
    return initial;
  });

  // Handle Date Navigation
  const handleDateChange = (days) => {
    const curr = new Date(selectedDate);
    curr.setDate(curr.getDate() + days);
    setSelectedDate(curr.toISOString().split("T")[0]);
  };

  // Toggle Attendance Status for individual member
  const updateMemberStatus = (memberId, newStatus) => {
    setAttendanceRecords((prev) => {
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

      return {
        ...prev,
        [memberId]: {
          status: newStatus,
          clockIn,
          clockOut,
          hours,
          location
        }
      };
    });
  };

  // Bulk Quick Actions
  const markAllPresent = () => {
    const updated = { ...attendanceRecords };
    filteredMembers?.forEach((m) => {
      updated[m.id] = {
        status: "PRESENT",
        clockIn: "09:00 AM",
        clockOut: "06:00 PM",
        hours: "9.0 hrs",
        location: "Office"
      };
    });
    setAttendanceRecords(updated);
  };

  const filteredMembers = teamMembers?.filter((member) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate Metrics
  const totalCount = filteredMembers?.length || 0;
  const presentCount = filteredMembers?.filter(
    (m) => attendanceRecords[m.id]?.status === "PRESENT"
  ).length || 0;
  const absentCount = filteredMembers?.filter(
    (m) => attendanceRecords[m.id]?.status === "ABSENT"
  ).length || 0;
  const leaveCount = filteredMembers?.filter(
    (m) => attendanceRecords[m.id]?.status === "LEAVE"
  ).length || 0;

  const attendancePercentage = totalCount
    ? Math.round((presentCount / totalCount) * 100)
    : 0;

  return (
    <div className="page-wrapper attendance-page">
      {/* Header Section */}
      <header className="page-header">
        <div className="header-lhs">
          <h1>Enterprise Attendance & Workforce Log</h1>
          <p>Real-time employee activity, working hours, and leave logs.</p>
        </div>
        <div className="header-actions">
         
          <button className="primary-btn">
            <UserPlus size={16} /> Add Manual Entry
          </button>
        </div>
      </header>

      {/* Corporate Summary Metrics Bar */}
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
            <span className="metric-value">{leaveCount}</span>
          </div>
        </div>
      </div>

      {/* Main Table & Controls Card */}
      <div className="attendance-main-card">
        {/* Date Selector & Search Control Bar */}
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
                onChange={(e) => setSelectedDate(e.target.value)}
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

        {/* Member Log Rows */}
        <div className="members-scroll-area">
          {filteredMembers?.length === 0 && (
            <div className="no-results">
              <p>No team members matching filter criteria.</p>
            </div>
          )}

          {filteredMembers?.map((member) => {
            const record = attendanceRecords[member.id] || {
              status: "ABSENT",
              clockIn: "--:-- --",
              clockOut: "--:-- --",
              hours: "0.0 hrs",
              location: "N/A"
            };

            return (
              <div key={member.id} className="member-log-item">
                {/* Employee Details */}
                <div className="member-info">
                  <div className="avatar-small">
                    {member.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="name-box">
                    <span className="member-name">{member.name}</span>
                    <span className="member-role">{member.role}</span>
                  </div>
                </div>

                {/* Interactive Status Switcher */}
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

                {/* Clock Timings Block */}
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

                {/* Working Hours Badge */}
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