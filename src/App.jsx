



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

// /* ─── LANDING LAYOUT (WITH SCROLL UNLOCK FIX) ─── */
// const LandingLayout = () => {
//   return (
//     <>
//       <Navbar />
//       <div 
//         style={{ 
//           paddingTop: "100px", 
//           minHeight: "100vh", 
//           overflowY: "auto", /* 👈 Fixes scroll freeze on long public pages like Pricing */
//           boxSizing: "border-box" 
//         }}
//       >
//         <Outlet />
//       </div>
//     </>
//   );
// };

// /* ─── ⚡ DYNAMIC APP/DASHBOARD LAYOUT (SIDEBAR FILTER) ─── */
// const AppLayout = () => {
//   const { currentUser } = useContext(AuthContext);

//   if (currentUser?.role === 'superadmin') {
//     return (
//       <div className="layout" style={{ display: "block", width: "100vw", minHeight: "100vh" }}>
//         <div className="main" style={{ width: "100%", padding: "0" }}>
//           <Outlet /> 
//         </div>
//       </div>
//     );
//   }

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
//           <ScrollToTop />

//           <Routes>
//             {/* ✅ Public Layout Gateways */}
//             <Route element={<LandingLayout />}>
//               <Route path="/" element={<Landing />} />
//               <Route path="/about" element={<About />} />
//               <Route path="/services" element={<Services />} />
//               <Route path="/pricing" element={<Pricing />} />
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

//             <Route path="*" element={<Navigate to="/" replace />} />
//           </Routes>
//         </BrowserRouter>
//       </TeamProvider>
//     </AuthProvider>
//   );
// }




import { BrowserRouter, Routes, Route, Outlet, Navigate } from "react-router-dom";
import { useContext } from "react";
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
import ScrollToTop from "./components/scrollToTop";

// Authentication & Core Data Providers
import { TeamProvider } from "./context/TeamContext";
import { AuthProvider, AuthContext } from "./context/AuthContext";

// New Auth Component Pages
import Login from "./pages/Login";
import Register from "./pages/Register";

// --- ➕ START NEW IMPORTS HERE ➕ ---
import Payroll from "./pages/Payroll";       // Add this import
import Attendance from "./pages/Attendance"; // Add this import
// --- ➕ END NEW IMPORTS HERE ➕ ---

/* ─── 🛡️ PROTECTED ROUTE INTERCEPTOR WRAPPER ─── */
const ProtectedRoute = () => {
  const { currentUser } = useContext(AuthContext);
  
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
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
const AppLayout = () => {
  const { currentUser } = useContext(AuthContext);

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
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>

            {/* 🔒 Secured Dashboard Vector Pipeline */}
            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/huddle" element={<Huddle />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/team" element={<Team />} />
                <Route path="/hiring" element={<Hiring />} />
                
                {/* --- ➕ START NEW SECURED ROUTES ➕ --- */}
                <Route path="/payroll" element={<Payroll />} />       {/* Add this route */}
                <Route path="/attendance" element={<Attendance />} /> {/* Add this route */}
                {/* --- ➕ END NEW SECURED ROUTES ➕ --- */}

                <Route path="/templates" element={<Templates />} />
                <Route path="/templates/:routeCategory/:routeVariant" element={<Templates />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </TeamProvider>
    </AuthProvider>
  );
}