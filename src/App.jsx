



// import { BrowserRouter, Routes, Route, Outlet, Navigate } from "react-router-dom";
// import { useContext } from "react";
// import Sidebar from "./components/Sidebar";
// import Navbar from "./components/Navbar"; 

// import Landing from "./pages/Landing";
// import Dashboard from "./pages/Dashboard";
// import Huddle from "./pages/Huddle";
// import Tasks from "./pages/Tasks";
// import Team from "./pages/Team";
// import Hiring from "./pages/Hiring";
// import Templates from "./pages/Templates";
// import About from "./components/About";
// import Contact from "./components/Contact"; 
// import Services from "./components/Services";

// // Authentication & Core Data Providers
// import { TeamProvider } from "./context/TeamContext";
// import { AuthProvider, AuthContext } from "./context/AuthContext";

// // New Auth Component Pages
// import Login from "./pages/Login";
// import Register from "./pages/Register";

// /* ─── 🛡️ PROTECTED ROUTE INTERCEPTOR WRAPPER ─── */
// const ProtectedRoute = () => {
//   const { currentUser } = useContext(AuthContext);
  
//   if (!currentUser) {
//     return <Navigate to="/login" replace />;
//   }
//   return <Outlet />;
// };

// /* ─── LANDING LAYOUT (WITH NAVBAR) ─── */
// const LandingLayout = () => {
//   return (
//     <>
//       <Navbar />
//       <div style={{ paddingTop: "100px", minHeight: "100vh", boxSizing: "border-box" }}>
//         <Outlet />
//       </div>
//     </>
//   );
// };

// /* ─── ⚡ DYNAMIC APP/DASHBOARD LAYOUT (SIDEBAR FILTER) ─── */
// const AppLayout = () => {
//   const { currentUser } = useContext(AuthContext);

//   // 👑 Magic Logic: Agar Superadmin hai, toh Sidebar nahi dikhega, full-width content aayega
//   if (currentUser?.role === 'superadmin') {
//     return (
//       <div className="layout" style={{ display: "block", width: "100vw", minHeight: "100vh" }}>
//         <div className="main" style={{ width: "100%", padding: "0" }}>
//           <Outlet /> 
//         </div>
//       </div>
//     );
//   }

//   // 👥 Normal Users/Company Admins ko standard Sidebar ke sath dikhega
//   return (
//     <div className="layout">
//       <Sidebar />
//       <div className="main">
//         <Outlet /> 
//       </div>
//     </div>
//   );
// };

// export default function App() {
//   return (
//     <AuthProvider>
//       <TeamProvider>
//         <BrowserRouter>
//           <Routes>

//             {/* ✅ Public Layout Gateways */}
//             <Route element={<LandingLayout />}>
//               <Route path="/" element={<Landing />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/services" element={<Services />} />
//               <Route path="/contact" element={<Contact />} /> 
//               <Route path="/login" element={<Login />} />
//               <Route path="/register" element={<Register />} />
//             </Route>

//             {/* 🔒 Secured Dashboard Vector Pipeline */}
//             <Route element={<ProtectedRoute />}>
//               <Route element={<AppLayout />}>
//                 <Route path="/dashboard" element={<Dashboard />} />
//                 <Route path="/huddle" element={<Huddle />} />
//                 <Route path="/tasks" element={<Tasks />} />
//                 <Route path="/team" element={<Team />} />
//                 <Route path="/hiring" element={<Hiring />} />
//                 <Route path="/templates" element={<Templates />} />
//                 <Route path="/templates/:routeCategory/:routeVariant" element={<Templates />} />
//               </Route>
//             </Route>

//             {/* Catch-All Route: Redirect to home safety net */}
//             <Route path="*" element={<Navigate to="/" replace />} />

//           </Routes>
//         </BrowserRouter>
//       </TeamProvider>
//     </AuthProvider>
//   );
// }




// import { BrowserRouter, Routes, Route, Outlet, Navigate } from "react-router-dom";
// import { useContext } from "react";
// import Sidebar from "./components/Sidebar";
// import Navbar from "./components/Navbar"; 

// import Landing from "./pages/Landing";
// import Dashboard from "./pages/Dashboard";
// import Huddle from "./pages/Huddle";
// import Tasks from "./pages/Tasks";
// import Team from "./pages/Team";
// import Hiring from "./pages/Hiring";
// import Templates from "./pages/Templates";
// import About from "./components/About";
// import Contact from "./components/Contact"; 
// import Services from "./components/Services";
// import Pricing from "./pages/Pricing"; 
// import ScrollToTop from "./components/scrollToTop";

// // Authentication & Core Data Providers
// import { TeamProvider } from "./context/TeamContext";
// import { AuthProvider, AuthContext } from "./context/AuthContext";

// // New Auth Component Pages
// import Login from "./pages/Login";
// import Register from "./pages/Register";

// /* ─── 🛡️ PROTECTED ROUTE INTERCEPTOR WRAPPER ─── */
// const ProtectedRoute = () => {
//   const { currentUser } = useContext(AuthContext);
  
//   if (!currentUser) {
//     return <Navigate to="/login" replace />;
//   }
//   return <Outlet />;
// };

// /* ─── LANDING LAYOUT (WITH NAVBAR) ─── */
// const LandingLayout = () => {
//   return (
//     <>
//       <Navbar />
//       <div style={{ paddingTop: "100px", minHeight: "100vh", boxSizing: "border-box" }}>
//         <Outlet />
//       </div>
//     </>
//   );
// };

// /* ─── ⚡ DYNAMIC APP/DASHBOARD LAYOUT (SIDEBAR FILTER) ─── */
// const AppLayout = () => {
//   const { currentUser } = useContext(AuthContext);

//   // 👑 Magic Logic: Agar Superadmin hai, toh Sidebar nahi dikhega, full-width content aayega
//   if (currentUser?.role === 'superadmin') {
//     return (
//       <div className="layout" style={{ display: "block", width: "100vw", minHeight: "100vh" }}>
//         <div className="main" style={{ width: "100%", padding: "0" }}>
//           <Outlet /> 
//         </div>
//       </div>
//     );
//   }

//   // 👥 Normal Users/Company Admins ko standard Sidebar ke sath dikhega
//   return (
//     <div className="layout">
//       <Sidebar />
//       <div className="main">
//         <Outlet /> 
//       </div>
//     </div>
//   );
// };

// export default function App() {
//   return (
//     <AuthProvider>
//       <TeamProvider>
//         <BrowserRouter>
//           <Routes>

//             {/* ✅ Public Layout Gateways */}
//             <Route element={<LandingLayout />}>
//               <Route path="/" element={<Landing />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/services" element={<Services />} />
//               <Route path="/pricing" element={<Pricing />} /> {/* 👈 Added /pricing route */}
//               <Route path="/contact" element={<Contact />} /> 
//               <Route path="/login" element={<Login />} />
//               <Route path="/register" element={<Register />} />
//             </Route>

//             {/* 🔒 Secured Dashboard Vector Pipeline */}
//             <Route element={<ProtectedRoute />}>
//               <Route element={<AppLayout />}>
//                 <Route path="/dashboard" element={<Dashboard />} />
//                 <Route path="/huddle" element={<Huddle />} />
//                 <Route path="/tasks" element={<Tasks />} />
//                 <Route path="/team" element={<Team />} />
//                 <Route path="/hiring" element={<Hiring />} />
//                 <Route path="/templates" element={<Templates />} />
//                 <Route path="/templates/:routeCategory/:routeVariant" element={<Templates />} />
//               </Route>
//             </Route>

//             {/* Catch-All Route: Redirect to home safety net */}
//             <Route path="*" element={<Navigate to="/" replace />} />

//           </Routes>
//         </BrowserRouter>
//       </TeamProvider>
//     </AuthProvider>
//   );
// }





import { BrowserRouter, Routes, Route, Outlet, Navigate, useLocation } from "react-router-dom";
import { useContext, useEffect } from "react";
import axios from "axios";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar"; 

import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Huddle from "./pages/Huddle";
import Tasks from "./pages/Tasks";
import Team from "./pages/Team";
import Hiring from "./pages/Hiring";
import Templates from "./pages/Templates";
import About from "./components/About";
import Contact from "./components/Contact"; 
import Services from "./components/Services";
import Pricing from "./pages/Pricing";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ChangePassword from "./pages/ChangePassword";
import Attendance from "./pages/Attendance";
import Payroll from "./pages/Payroll";
import MyAttendance from "./pages/MyAttendance";
import LeaveRequests from "./pages/LeaveRequests";
import Payslips from "./pages/Payslips";
import Profile from "./pages/Profile";
import MyInterviews from "./pages/MyInterviews";
import ScrollToTop from "./components/scrollToTop";

// Authentication & Core Data Providers
import { TeamProvider } from "./context/TeamContext";
import { AuthProvider, AuthContext } from "./context/AuthContext";

// New Auth Component Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import { API_URL } from "./config";
import "./styles/page-frame.css";
import "./styles/theme.css";

/* ─── 🛡️ PROTECTED ROUTE INTERCEPTOR WRAPPER ─── */
const ProtectedRoute = () => {
  const { currentUser } = useContext(AuthContext);
  const location = useLocation();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  // 🔑 Still on the admin-generated password: must set their own first
  if (currentUser.mustChangePassword && location.pathname !== "/change-password") {
    return <Navigate to="/change-password" replace />;
  }
  return <Outlet />;
};

/* ─── 🔀 ROLE GATE: staff and admins each stay inside their own portal ─── */
const STAFF_ROLES = ["staff", "member"];

const RoleRoute = ({ allow }) => {
  const { currentUser } = useContext(AuthContext);
  const isStaff = STAFF_ROLES.includes(currentUser?.role);

  if (allow === "staff" && !isStaff) return <Navigate to="/dashboard" replace />;
  if (allow === "admin" && isStaff) return <Navigate to="/employee" replace />;
  return <Outlet />;
};

/* ─── LANDING LAYOUT (WITH SCROLL UNLOCK FIX) ─── */
const LandingLayout = () => {
  return (
    <>
      <Navbar />
      <div 
        style={{ 
          paddingTop: "100px", 
          minHeight: "100vh", 
          overflowY: "auto", /* 👈 Fixes scroll freeze on long public pages like Pricing */
          boxSizing: "border-box" 
        }}
      >
        <Outlet />
      </div>
    </>
  );
};

/* ─── ⚡ DYNAMIC APP/DASHBOARD LAYOUT (SIDEBAR FILTER) ─── */
// 📅 While a staff member has the app open, ping every few minutes so their hours
// are known even if they close the tab without logging out
const HEARTBEAT_MS = 5 * 60 * 1000;

const AppLayout = () => {
  const { currentUser, authHeaders } = useContext(AuthContext);
  const isStaff = currentUser?.role === "staff";

  useEffect(() => {
    if (!isStaff) return;
    const ping = () =>
      axios.post(`${API_URL}/attendance/heartbeat`, {}, authHeaders()).catch(() => {});
    const interval = setInterval(ping, HEARTBEAT_MS);
    return () => clearInterval(interval);
  }, [isStaff, authHeaders]);

  if (currentUser?.role === 'superadmin') {
    return (
      <div className="layout" style={{ display: "block", width: "100vw", minHeight: "100vh" }}>
        <div className="main" style={{ width: "100%", padding: "0" }}>
          <Outlet /> 
        </div>
      </div>
    );
  }

  return (
    <div className="layout">
      <Sidebar />
      <div className="main">
        <Outlet /> 
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <TeamProvider>
        <BrowserRouter>
          <ScrollToTop />

          <Routes>
            {/* ✅ Public Layout Gateways */}
            <Route element={<LandingLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/contact" element={<Contact />} /> 
              <Route path="/login" element={<Login key="admin" portal="admin" />} />
              <Route path="/staff-login" element={<Login key="staff" portal="staff" />} />
              <Route path="/register" element={<Register />} />
            </Route>

            {/* 🔒 Secured Dashboard Vector Pipeline */}
            <Route element={<ProtectedRoute />}>
              <Route path="/change-password" element={<ChangePassword />} />

              <Route element={<AppLayout />}>
                {/* ✅ Shared: admins assign tasks / schedule meetings, staff see the ones meant for them */}
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/huddle" element={<Huddle />} />

                {/* 🏢 Company admin portal */}
                <Route element={<RoleRoute allow="admin" />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/team" element={<Team />} />
                  <Route path="/attendance" element={<Attendance />} />
                  <Route path="/payroll" element={<Payroll />} />
                  <Route path="/hiring" element={<Hiring />} />
                  <Route path="/templates" element={<Templates />} />
                  <Route path="/templates/:routeCategory/:routeVariant" element={<Templates />} />
                </Route>

                {/* 👥 Staff portal */}
                <Route element={<RoleRoute allow="staff" />}>
                  <Route path="/employee" element={<EmployeeDashboard />} />
                  <Route path="/my-attendance" element={<MyAttendance />} />
                  <Route path="/leave" element={<LeaveRequests />} />
                  <Route path="/payslips" element={<Payslips />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/interviews" element={<MyInterviews />} />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </TeamProvider>
    </AuthProvider>
  );
}


