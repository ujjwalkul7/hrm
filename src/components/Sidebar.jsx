// import { NavLink } from "react-router-dom";

// import {
//   LayoutDashboard,
//   Calendar,
//   CheckSquare,
//   Users,
//   Briefcase,
//   FileText,
//   Rocket // 🌟 Added a clean icon for branding
// } from "lucide-react";

// export default function Sidebar() {
//   const linkClass = ({ isActive }) =>
//     isActive ? "item active" : "item";

//   return (
//     <div className="sidebar">
//       {/* 🌟 Pure, Clean Tech Branding (No more ugly black box!) */}
//       <div className="sidebar-brand">
//         <div className="logo-area">
//           <Rocket size={18} className="brand-icon" />
//           <span className="logo">LaunchOS</span>
//         </div>
//         <div className="sub">Acme Startup · 12 members</div>
//       </div>

//       <div className="section">
//         <div className="title">WORKSPACE</div>

//         <NavLink to="/dashboard" className={linkClass}>
//           <div className="row">
//             <LayoutDashboard size={16} />
//             <span>Dashboard</span>
//           </div>
//         </NavLink>

//         <NavLink to="/huddle" className={linkClass}>
//           <div className="row">
//             <Calendar size={16} />
//             <span>Daily huddle</span>
//           </div>
//         </NavLink>

//         <NavLink to="/tasks" className={linkClass}>
//           <div className="row">
//             <CheckSquare size={16} />
//             <span>Tasks</span>
//           </div>
//         </NavLink>
//       </div>

//       <div className="section">
//         <div className="title">PEOPLE</div>

//         <NavLink to="/team" className={linkClass}>
//           <div className="row">
//             <Users size={16} />
//             <span>Team & roles</span>
//           </div>
//         </NavLink>

//         <NavLink to="/hiring" className={linkClass}>
//           <div className="row">
//             <Briefcase size={16} />
//             <span>Hiring pipeline</span>
//           </div>
//         </NavLink>
//       </div>

//       <div className="section">
//         <div className="title">DOCUMENTS</div>

//         <NavLink to="/templates" className={linkClass}>
//           <div className="row">
//             <FileText size={16} />
//             <span>Templates</span>
//           </div>
//         </NavLink>
//       </div>
//     </div>
//   );
// }



// import { NavLink, useNavigate } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import {
//   LayoutDashboard,
//   Calendar,
//   CheckSquare,
//   Users,
//   Briefcase,
//   FileText,
//   Rocket,
//   LogOut
// } from "lucide-react";

// export default function Sidebar() {
//   const { currentUser, logoutUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const linkClass = ({ isActive }) => isActive ? "item active" : "item";

//   const handleLogout = () => {
//     logoutUser();
//     navigate("/");
//   };

//   return (
//     <div className="sidebar" style={{ display: 'flex', flexDirection: 'column', height: '100vh', justifyContent: 'space-between' }}>
//       <div>
//         {/* Branding Area */}
//         <div className="sidebar-brand">
//           <div className="logo-area">
//             <Rocket size={18} className="brand-icon" />
//             <span className="logo">LaunchOS</span>
//           </div>
//           <div className="sub">Acme Startup · 12 members</div>
//         </div>

//         {/* WORKSPACE SECTION */}
//         <div className="section">
//           <div className="title">WORKSPACE</div>
//           <NavLink to="/dashboard" className={linkClass}>
//             <div className="row">
//               <LayoutDashboard size={16} />
//               <span>Dashboard</span>
//             </div>
//           </NavLink>
//           <NavLink to="/huddle" className={linkClass}>
//             <div className="row">
//               <Calendar size={16} />
//               <span>Daily huddle</span>
//             </div>
//           </NavLink>
//           <NavLink to="/tasks" className={linkClass}>
//             <div className="row">
//               <CheckSquare size={16} />
//               <span>Tasks</span>
//             </div>
//           </NavLink>
//         </div>

//         {/* PEOPLE SECTION */}
//         <div className="section">
//           <div className="title">PEOPLE</div>
//           <NavLink to="/team" className={linkClass}>
//             <div className="row">
//               <Users size={16} />
//               <span>Team & roles</span>
//             </div>
//           </NavLink>
//           <NavLink to="/hiring" className={linkClass}>
//             <div className="row">
//               <Briefcase size={16} />
//               <span>Hiring pipeline</span>
//             </div>
//           </NavLink>
//         </div>

//         {/* DOCUMENTS SECTION */}
//         <div className="section">
//           <div className="title">DOCUMENTS</div>
//           <NavLink to="/templates" className={linkClass}>
//             <div className="row">
//               <FileText size={16} />
//               <span>Templates</span>
//             </div>
//           </NavLink>
//         </div>
//       </div>

//       {/* 👤 Live User Console Profile & Logout Block */}
//       {currentUser && (
//         <div className="sidebar-footer" style={{ padding: '16px', borderTop: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#f8fafc' }}>
//           <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', marginRight: '8px' }}>
//             <span style={{ fontSize: '13px', fontWeight: '6px', color: '#1e293b', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{currentUser.name}</span>
//             <span style={{ fontSize: '11px', color: '#64748b', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{currentUser.email}</span>
//           </div>
//           <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '4px' }} title="Logout Account">
//             <LogOut size={16} />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }






// import { NavLink, useNavigate } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import "../styles/sidebar.css"
// import {
//   LayoutDashboard,
//   Calendar,
//   CheckSquare,
//   Users,
//   Briefcase,
//   FileText,
//   Rocket,
//   LogOut
// } from "lucide-react";

// export default function Sidebar() {
//   const { currentUser, logoutUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const linkClass = ({ isActive }) => (isActive ? "item active" : "item");

//   const handleLogout = () => {
//     logoutUser();
//     navigate("/");
//   };

//   return (
//     <aside className="sidebar">
//       {/* Top Navigation Block */}
//       <div className="sidebar-top">
//         <div className="sidebar-brand">
//           <div className="logo-area">
//             <Rocket size={18} className="brand-icon" />
//             <span className="logo">LaunchOS</span>
//           </div>
//           <div className="sub">Acme Startup · 12 members</div>
//         </div>

//         {/* WORKSPACE SECTION */}
//         <div className="section">
//           <div className="title">WORKSPACE</div>
//           <NavLink to="/dashboard" className={linkClass}>
//             <div className="row">
//               <LayoutDashboard size={16} />
//               <span>Dashboard</span>
//             </div>
//           </NavLink>
//           <NavLink to="/huddle" className={linkClass}>
//             <div className="row">
//               <Calendar size={16} />
//               <span>Daily huddle</span>
//             </div>
//           </NavLink>
//           <NavLink to="/tasks" className={linkClass}>
//             <div className="row">
//               <CheckSquare size={16} />
//               <span>Tasks</span>
//             </div>
//           </NavLink>
//         </div>

//         {/* PEOPLE SECTION */}
//         <div className="section">
//           <div className="title">PEOPLE</div>
//           <NavLink to="/team" className={linkClass}>
//             <div className="row">
//               <Users size={16} />
//               <span>Team & roles</span>
//             </div>
//           </NavLink>
//           <NavLink to="/hiring" className={linkClass}>
//             <div className="row">
//               <Briefcase size={16} />
//               <span>Hiring pipeline</span>
//             </div>
//           </NavLink>
//         </div>

//         {/* DOCUMENTS SECTION */}
//         <div className="section">
//           <div className="title">DOCUMENTS</div>
//           <NavLink to="/templates" className={linkClass}>
//             <div className="row">
//               <FileText size={16} />
//               <span>Templates</span>
//             </div>
//           </NavLink>
//         </div>
//       </div>

//       {/* 👤 User Profile Footer */}
//       {currentUser && (
//         <div className="sidebar-footer">
//           <div className="user-details">
//             <span className="user-name">{currentUser.name || "Adit Gupta"}</span>
//             <span className="user-email">{currentUser.email || "aditguptaad@gmail.com"}</span>
//           </div>
//           <button
//             onClick={handleLogout}
//             className="logout-btn"
//             title="Logout Account"
//           >
//             <LogOut size={16} />
//           </button>
//         </div>
//       )}
//     </aside>
//   );
// }






// import { NavLink, useNavigate } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import "../styles/sidebar.css";
// import {
//   LayoutDashboard,
//   Calendar,
//   CheckSquare,
//   Users,
//   Briefcase,
//   FileText,
//   Rocket,
//   LogOut,
//   Clock,       // 👈 Attendance ke liye icon
//   CreditCard   // 👈 Payroll ke liye icon
// } from "lucide-react";

// export default function Sidebar() {
//   const { currentUser, logoutUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const linkClass = ({ isActive }) => (isActive ? "item active" : "item");

//   const handleLogout = () => {
//     logoutUser();
//     navigate("/");
//   };

//   return (
//     <aside className="sidebar">
//       {/* Top Navigation Block */}
//       <div className="sidebar-top">
//         <div className="sidebar-brand">
//           <div className="logo-area">
//             <Rocket size={18} className="brand-icon" />
//             <span className="logo">LaunchOS</span>
//           </div>
//           <div className="sub">Acme Startup · 12 members</div>
//         </div>

//         {/* WORKSPACE SECTION */}
//         <div className="section">
//           <div className="title">WORKSPACE</div>
//           <NavLink to="/dashboard" className={linkClass}>
//             <div className="row">
//               <LayoutDashboard size={16} />
//               <span>Dashboard</span>
//             </div>
//           </NavLink>
//           <NavLink to="/huddle" className={linkClass}>
//             <div className="row">
//               <Calendar size={16} />
//               <span>Daily huddle</span>
//             </div>
//           </NavLink>
//           <NavLink to="/tasks" className={linkClass}>
//             <div className="row">
//               <CheckSquare size={16} />
//               <span>Tasks</span>
//             </div>
//           </NavLink>
//         </div>

//         {/* PEOPLE SECTION */}
//         <div className="section">
//           <div className="title">PEOPLE</div>
//           <NavLink to="/team" className={linkClass}>
//             <div className="row">
//               <Users size={16} />
//               <span>Team & roles</span>
//             </div>
//           </NavLink>
          
//           {/* ➕ NEW ATTENDANCE TAB */}
//           <NavLink to="/attendance" className={linkClass}>
//             <div className="row">
//               <Clock size={16} />
//               <span>Attendance</span>
//             </div>
//           </NavLink>

//           {/* ➕ NEW PAYROLL TAB */}
//           <NavLink to="/payroll" className={linkClass}>
//             <div className="row">
//               <CreditCard size={16} />
//               <span>Payroll</span>
//             </div>
//           </NavLink>

//           <NavLink to="/hiring" className={linkClass}>
//             <div className="row">
//               <Briefcase size={16} />
//               <span>Hiring pipeline</span>
//             </div>
//           </NavLink>
//         </div>

//         {/* DOCUMENTS SECTION */}
//         <div className="section">
//           <div className="title">DOCUMENTS</div>
//           <NavLink to="/templates" className={linkClass}>
//             <div className="row">
//               <FileText size={16} />
//               <span>Templates</span>
//             </div>
//           </NavLink>
//         </div>
//       </div>

//       {/* 👤 User Profile Footer */}
//       {currentUser && (
//         <div className="sidebar-footer">
//           <div className="user-details">
//             <span className="user-name">{currentUser.name || "Adit Gupta"}</span>
//             <span className="user-email">{currentUser.email || "aditguptaad@gmail.com"}</span>
//           </div>
//           <button
//             onClick={handleLogout}
//             className="logout-btn"
//             title="Logout Account"
//           >
//             <LogOut size={16} />
//           </button>
//         </div>
//       )}
//     </aside>
//   );
// }













import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "../styles/sidebar.css";
import "../styles/staff-portal.css";
import { API_URL } from "../config";
import {
  LayoutDashboard,
  Calendar,
  CheckSquare,
  Users,
  Briefcase,
  FileText,
  Rocket,
  LogOut,
  Clock,       // Attendance icon
  CreditCard,  // Payroll icon
  Palmtree,    // Leave icon
  UserRound,   // Profile icon
  Mic          // Interviews icon
} from "lucide-react";

const NOTIFICATIONS_REFRESH_MS = 60 * 1000;

// Red count next to a link; hidden when zero
const Badge = ({ count }) => (count > 0 ? <span className="nav-badge">{count}</span> : null);

export default function Sidebar() {
  const { currentUser, logoutUser, authHeaders } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const isStaff = ["staff", "member"].includes(currentUser?.role);

  // 🔔 Counts for badges: admin (hiring results, leave requests, password resets), staff (interviews)
  const [counts, setCounts] = useState({});

  useEffect(() => {
    if (!currentUser?.token) return;
    const load = () =>
      axios
        .get(`${API_URL}/notifications`, authHeaders())
        .then((res) => setCounts(res.data))
        .catch(() => {});

    load();
    const interval = setInterval(load, NOTIFICATIONS_REFRESH_MS);
    return () => clearInterval(interval);
    // Also refresh whenever the page changes (e.g. after reviewing results)
  }, [currentUser?.token, authHeaders, location.pathname]);

  // 🔒 Logout Confirmation State
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const linkClass = ({ isActive }) => (isActive ? "item active" : "item");

  const handleLogoutConfirm = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <aside className="sidebar">
      {/* Top Navigation Block */}
      <div className="sidebar-top">
        <div className="sidebar-brand">
          <div className="logo-area">
            <Rocket size={18} className="brand-icon" />
            <span className="logo">LaunchOS</span>
          </div>
          <div className="sub">
            {currentUser?.organizationName || "Acme Startup"}
            {isStaff && currentUser?.department ? ` · ${currentUser.department}` : ""}
          </div>
        </div>

        {isStaff ? (
          /* 👥 STAFF PORTAL SECTION */
          <div className="section">
            <div className="title">MY WORKSPACE</div>
            <NavLink to="/employee" className={linkClass}>
              <div className="row">
                <LayoutDashboard size={16} />
                <span>My dashboard</span>
              </div>
            </NavLink>
            <NavLink to="/tasks" className={linkClass}>
              <div className="row">
                <CheckSquare size={16} />
                <span>My tasks</span>
              </div>
            </NavLink>
            <NavLink to="/interviews" className={linkClass}>
              <div className="row">
                <Mic size={16} />
                <span>My interviews</span>
                <Badge count={counts.interviews} />
              </div>
            </NavLink>
            <NavLink to="/huddle" className={linkClass}>
              <div className="row">
                <Calendar size={16} />
                <span>Daily huddle</span>
              </div>
            </NavLink>
            <NavLink to="/my-attendance" className={linkClass}>
              <div className="row">
                <Clock size={16} />
                <span>My attendance</span>
              </div>
            </NavLink>
            <NavLink to="/leave" className={linkClass}>
              <div className="row">
                <Palmtree size={16} />
                <span>Leave requests</span>
              </div>
            </NavLink>
            <NavLink to="/payslips" className={linkClass}>
              <div className="row">
                <CreditCard size={16} />
                <span>Payslips</span>
              </div>
            </NavLink>
            <NavLink to="/profile" className={linkClass}>
              <div className="row">
                <UserRound size={16} />
                <span>My profile</span>
              </div>
            </NavLink>
          </div>
        ) : (
        <>
        {/* WORKSPACE SECTION */}
        <div className="section">
          <div className="title">WORKSPACE</div>
          <NavLink to="/dashboard" className={linkClass}>
            <div className="row">
              <LayoutDashboard size={16} />
              <span>Dashboard</span>
            </div>
          </NavLink>
          <NavLink to="/huddle" className={linkClass}>
            <div className="row">
              <Calendar size={16} />
              <span>Daily huddle</span>
            </div>
          </NavLink>
          <NavLink to="/tasks" className={linkClass}>
            <div className="row">
              <CheckSquare size={16} />
              <span>Tasks</span>
            </div>
          </NavLink>
        </div>

        {/* PEOPLE SECTION */}
        <div className="section">
          <div className="title">PEOPLE</div>
          <NavLink to="/team" className={linkClass}>
            <div className="row">
              <Users size={16} />
              <span>Team & roles</span>
              <Badge count={counts.passwordResets} />
            </div>
          </NavLink>

          <NavLink to="/attendance" className={linkClass}>
            <div className="row">
              <Clock size={16} />
              <span>Attendance</span>
              <Badge count={counts.pendingLeaves} />
            </div>
          </NavLink>

          <NavLink to="/payroll" className={linkClass}>
            <div className="row">
              <CreditCard size={16} />
              <span>Payroll</span>
            </div>
          </NavLink>

          <NavLink to="/hiring" className={linkClass}>
            <div className="row">
              <Briefcase size={16} />
              <span>Hiring pipeline</span>
              <Badge count={counts.hiringResults} />
            </div>
          </NavLink>
        </div>

        {/* DOCUMENTS SECTION */}
        <div className="section">
          <div className="title">DOCUMENTS</div>
          <NavLink to="/templates" className={linkClass}>
            <div className="row">
              <FileText size={16} />
              <span>Templates</span>
            </div>
          </NavLink>
        </div>
        </>
        )}
      </div>

      {/* 👤 User Profile Footer */}
      {currentUser && (
        <div className="sidebar-footer">
          {!showLogoutConfirm ? (
            <>
              <div className="user-details">
                <span className="user-name">{currentUser.name || "Adit Gupta"}</span>
                <span className="user-email">{currentUser.email || "aditguptaad@gmail.com"}</span>
              </div>
              <button
                onClick={() => setShowLogoutConfirm(true)}
                className="logout-btn"
                title="Logout Account"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <div className="logout-confirm-box" style={{ width: "100%", display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontSize: "12px", fontWeight: "600", color: "#374151" }}>Do you want to logout?</span>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  onClick={handleLogoutConfirm}
                  style={{
                    flex: 1,
                    padding: "4px 8px",
                    backgroundColor: "#ef4444",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontWeight: "600"
                  }}
                >
                  Yes
                </button>
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  style={{
                    flex: 1,
                    padding: "4px 8px",
                    backgroundColor: "#e5e7eb",
                    color: "#374151",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontWeight: "600"
                  }}
                >
                  No
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  );
}