// import React, { useState, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

// export default function Login({ switchToRegister, onLoginSuccess }) {
//   const { loginUser } = useContext(AuthContext);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (loginUser(email, password)) {
//       if (onLoginSuccess) onLoginSuccess();
//     }
//   };

//   return (
//     <div className="card" style={{ maxWidth: "400px", margin: "100px auto", padding: "30px" }}>
//       <h2>Welcome Back</h2>
//       <p style={{ color: "#64748b", marginBottom: "20px" }}>Log in to access your Teamflow engine workspace.</p>
      
//       <form onSubmit={handleSubmit}>
//         <input 
//           type="email" placeholder="Email Address" className="input" required
//           value={email} onChange={(e) => setEmail(e.target.value)}
//           style={{ width: "100%", padding: "12px", marginBottom: "16px", boxSizing: "border-box" }}
//         />
//         <input 
//           type="password" placeholder="Password" className="input" required
//           value={password} onChange={(e) => setPassword(e.target.value)}
//           style={{ width: "100%", padding: "12px", marginBottom: "20px", boxSizing: "border-box" }}
//         />
//         <button type="submit" className="btn primary" style={{ width: "100%", padding: "12px" }}>
//           Log In
//         </button>
//       </form>
      
//       <p style={{ marginTop: "20px", fontSize: "14px", textAlign: "center" }}>
//         New here? <span onClick={switchToRegister} style={{ color: "#4f46e5", cursor: "pointer", fontWeight: "bold" }}>Create an account</span>
//       </p>
//     </div>
//   );
// }


// import React, { useState, useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import '../styles/login.css';

// const Login = ({ switchToRegister, onLoginSuccess }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
  
//   const { loginUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!email || !password) {
//       alert("Please fill all fields");
//       return;
//     }

//     setLoading(true);
//     const success = await loginUser(email, password);
//     setLoading(false);

//     if (success) {
//       if (onLoginSuccess) onLoginSuccess();
//       navigate('/dashboard'); // Login hote hi direct dashboard landing lock
//     }
//   };

//   return (
//     <div className="login-box animate-fade-in">
//       <h2>Welcome Back</h2>
//       <p className="subtitle">Enter your credentials to access your console</p>
      
//       <form onSubmit={handleSubmit}>
//         <div className="input-group">
//           <label>Email Address</label>
//           <input 
//             type="email" 
//             placeholder="name@company.com" 
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             disabled={loading}
//             required 
//           />
//         </div>
        
//         <div className="input-group">
//           <label>Password</label>
//           <input 
//             type="password" 
//             placeholder="••••••••" 
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             disabled={loading}
//             required 
//           />
//         </div>
        
//         <button type="submit" className="btn-primary-auth" disabled={loading}>
//           {loading ? "Authenticating..." : "Sign In"}
//         </button>
//       </form>
      
//       <p className="auth-footer">
//         Don't have an account? <span onClick={switchToRegister}>Create one</span>
//       </p>
//     </div>
//   );
// };

// export default Login;





import { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { NavLink, useNavigate } from 'react-router-dom';
import '../styles/login.css';
import { API_URL } from "../config";

// 🔀 Two separate portals: company admins vs. their staff
const PORTAL_COPY = {
  admin: {
    title: "Company Admin Login",
    subtitle: "Manage your company, staff and HR workflows",
  },
  staff: {
    title: "Staff Login",
    subtitle: "Sign in with the login your company admin gave you",
  },
};

const Login = ({ onLoginSuccess, portal = 'admin' }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  // 🔑 Staff "Forgot password" asks their company admin for a new temporary password
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotMessage, setForgotMessage] = useState('');

  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const copy = PORTAL_COPY[portal];

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/forgot-password`, { email });
      setForgotMessage(res.data.message);
    } catch (err) {
      setForgotMessage(err.response?.data?.message || "Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  if (forgotMode) {
    return (
      <div className="login-box animate-fade-in">
        <h2>Forgot password</h2>
        <p className="subtitle">
          Enter your work email. Your company admin will be asked to give you a new temporary password.
        </p>

        {forgotMessage ? (
          <p className="auth-info">{forgotMessage}</p>
        ) : (
          <form onSubmit={handleForgotSubmit}>
            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                autoFocus
                required
              />
            </div>
            <button type="submit" className="btn-primary-auth" disabled={loading}>
              {loading ? "Sending..." : "Ask admin to reset"}
            </button>
          </form>
        )}

        <p className="auth-footer">
          <span onClick={() => { setForgotMode(false); setForgotMessage(''); }}>← Back to sign in</span>
        </p>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    const user = await loginUser(email, password, portal);
    setLoading(false);

    if (user) {
      if (onLoginSuccess) onLoginSuccess();
      if (user.mustChangePassword) navigate('/change-password');
      else navigate(portal === 'staff' ? '/employee' : '/dashboard');
    }
  };

  return (
    <div className="login-box animate-fade-in">
      <div className="portal-switch">
        <NavLink to="/login" className={({ isActive }) => (isActive ? "active" : "")}>Company Admin</NavLink>
        <NavLink to="/staff-login" className={({ isActive }) => (isActive ? "active" : "")}>Staff</NavLink>
      </div>

      <h2>{copy.title}</h2>
      <p className="subtitle">{copy.subtitle}</p>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Email Address</label>
          <input 
            type="email" 
            placeholder="name@company.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            required 
          />
        </div>
        
        <div className="input-group">
          <label>Password</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            required 
          />
        </div>
        
        <button type="submit" className="btn-primary-auth" disabled={loading}>
          {loading ? "Authenticating..." : "Sign In"}
        </button>
      </form>

      {portal === 'staff' && (
        <p className="auth-footer" style={{ marginTop: "12px" }}>
          <span onClick={() => setForgotMode(true)}>Forgot password?</span>
        </p>
      )}

      {portal === 'admin' ? (
        <p className="auth-footer">
          Don't have an account? <span onClick={() => navigate('/register')}>Create one</span>
        </p>
      ) : (
        <p className="auth-footer">
          No login yet? Ask your company admin to create one for you.
        </p>
      )}
    </div>
  );
};

export default Login;













// import React, { useState, useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import '../styles/login.css';

// const Login = ({ onLoginSuccess }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [role, setRole] = useState('admin'); // Default role: 'admin' or 'employee'
//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState('');
  
//   const { loginUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrorMsg('');

//     if (!email || !password) {
//       alert("Please fill all fields");
//       return;
//     }

//     setLoading(true);
//     // loginUser pass both email, password and selected role
//     const user = await loginUser(email, password, role);
//     setLoading(false);

//     if (user) {
//       if (onLoginSuccess) onLoginSuccess();
      
//       // Role ke base par conditional navigation
//       const targetRole = user.role || role;
//       if (targetRole === 'admin') {
//         navigate('/dashboard'); // Superadmin / Admin main Dashboard
//       } else if (targetRole === 'employee') {
//         navigate('/employee-dashboard'); // Employee Dashboard View
//       } else {
//         navigate('/dashboard');
//       }
//     } else {
//       setErrorMsg('Invalid login credentials or selected role mismatch.');
//     }
//   };

//   return (
//     <div className="login-box animate-fade-in">
//       <h2>Welcome Back</h2>
//       <p className="subtitle">Enter your credentials to access your console</p>
      
//       {/* 🔹 ROLE SELECTION TABS */}
//       <div className="role-selector-container" style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
//         <button
//           type="button"
//           className={`btn-role ${role === 'admin' ? 'active' : ''}`}
//           onClick={() => setRole('admin')}
//           style={{
//             flex: 1,
//             padding: '10px',
//             borderRadius: '6px',
//             border: role === 'admin' ? '2px solid #6366f1' : '1px solid #d1d5db',
//             backgroundColor: role === 'admin' ? '#e0e7ff' : '#fff',
//             color: role === 'admin' ? '#4338ca' : '#374151',
//             fontWeight: '600',
//             cursor: 'pointer'
//           }}
//         >
//           👑 Admin / HR
//         </button>
//         <button
//           type="button"
//           className={`btn-role ${role === 'employee' ? 'active' : ''}`}
//           onClick={() => setRole('employee')}
//           style={{
//             flex: 1,
//             padding: '10px',
//             borderRadius: '6px',
//             border: role === 'employee' ? '2px solid #6366f1' : '1px solid #d1d5db',
//             backgroundColor: role === 'employee' ? '#e0e7ff' : '#fff',
//             color: role === 'employee' ? '#4338ca' : '#374151',
//             fontWeight: '600',
//             cursor: 'pointer'
//           }}
//         >
//           👤 Employee
//         </button>
//       </div>

//       {errorMsg && <p style={{ color: '#ef4444', fontSize: '14px', marginBottom: '10px' }}>{errorMsg}</p>}

//       <form onSubmit={handleSubmit}>
//         <div className="input-group">
//           <label>Email Address</label>
//           <input 
//             type="email" 
//             placeholder="name@company.com" 
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             disabled={loading}
//             required 
//           />
//         </div>
        
//         <div className="input-group">
//           <label>Password</label>
//           <input 
//             type="password" 
//             placeholder="••••••••" 
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             disabled={loading}
//             required 
//           />
//         </div>
        
//         <button type="submit" className="btn-primary-auth" disabled={loading}>
//           {loading ? "Authenticating..." : `Sign In as ${role === 'admin' ? 'Admin' : 'Employee'}`}
//         </button>
//       </form>
      
//       <p className="auth-footer">
//         Don't have an account? <span onClick={() => navigate('/register')}>Create one</span>
//       </p>
//     </div>
//   );
// };

// export default Login;















// import React, { useState, useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import '../styles/login.css';

// const Login = ({ onLoginSuccess }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [selectedRole, setSelectedRole] = useState('admin'); 
//   const [loading, setLoading] = useState(false);
//   const [errorMsg, setErrorMsg] = useState('');
  
//   const { loginUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErrorMsg('');

//     if (!email || !password) {
//       setErrorMsg("Please enter both email and password.");
//       return;
//     }

//     setLoading(true);

//     try {
//       // Pass selectedRole to auth function
//       const user = await loginUser(email, password, selectedRole);
//       setLoading(false);

//       if (!user) {
//         setErrorMsg('Invalid login credentials or selected role mismatch.');
//         return;
//       }

//       // Check if logged in user role matches selected portal tab
//       const actualRole = user.role?.toLowerCase();

//       if (selectedRole === 'admin' && actualRole !== 'admin' && actualRole !== 'superadmin') {
//         setErrorMsg('Access Denied: Employee account cannot log in via Admin/HR portal.');
//         return;
//       }

//       if (selectedRole === 'employee' && actualRole !== 'employee') {
//         setErrorMsg('Access Denied: Admin account cannot log in via Employee portal.');
//         return;
//       }

//       if (onLoginSuccess) onLoginSuccess();

//       // Navigate based on verified role
//       if (actualRole === 'superadmin' || actualRole === 'admin') {
//         navigate('/dashboard');
//       } else if (actualRole === 'employee') {
//         navigate('/employee-dashboard');
//       }
//     } catch (err) {
//       setLoading(false);
//       setErrorMsg('Invalid credentials or role mismatch.');
//     }
//   };

//   return (
//     <div className="login-box animate-fade-in">
//       <h2>Welcome Back</h2>
//       <p className="subtitle">Choose your portal type to sign in</p>
      
//       {/* 🔹 ROLE TOGGLE SWITCH */}
//       <div className="role-selector-container" style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
//         <button
//           type="button"
//           className={`btn-role ${selectedRole === 'admin' ? 'active' : ''}`}
//           onClick={() => { setSelectedRole('admin'); setErrorMsg(''); }}
//           style={{
//             flex: 1,
//             padding: '10px',
//             borderRadius: '6px',
//             border: selectedRole === 'admin' ? '2px solid #6366f1' : '1px solid #d1d5db',
//             backgroundColor: selectedRole === 'admin' ? '#e0e7ff' : '#fff',
//             color: selectedRole === 'admin' ? '#4338ca' : '#374151',
//             fontWeight: '600',
//             cursor: 'pointer'
//           }}
//         >
//           👑 Admin / HR
//         </button>
//         <button
//           type="button"
//           className={`btn-role ${selectedRole === 'employee' ? 'active' : ''}`}
//           onClick={() => { setSelectedRole('employee'); setErrorMsg(''); }}
//           style={{
//             flex: 1,
//             padding: '10px',
//             borderRadius: '6px',
//             border: selectedRole === 'employee' ? '2px solid #6366f1' : '1px solid #d1d5db',
//             backgroundColor: selectedRole === 'employee' ? '#e0e7ff' : '#fff',
//             color: selectedRole === 'employee' ? '#4338ca' : '#374151',
//             fontWeight: '600',
//             cursor: 'pointer'
//           }}
//         >
//           👤 Employee
//         </button>
//       </div>

//       {errorMsg && <p style={{ color: '#ef4444', fontSize: '14px', marginBottom: '12px' }}>{errorMsg}</p>}

//       <form onSubmit={handleSubmit}>
//         <div className="input-group">
//           <label>Email Address</label>
//           <input 
//             type="email" 
//             placeholder="name@company.com" 
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             disabled={loading}
//             required 
//           />
//         </div>
        
//         <div className="input-group">
//           <label>Password</label>
//           <input 
//             type="password" 
//             placeholder="••••••••" 
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             disabled={loading}
//             required 
//           />
//         </div>
        
//         <button type="submit" className="btn-primary-auth" disabled={loading}>
//           {loading ? "Authenticating..." : `Sign In as ${selectedRole === 'admin' ? 'Admin / HR' : 'Employee'}`}
//         </button>
//       </form>
      
//       <p className="auth-footer" style={{ marginTop: '15px' }}>
//         Don't have an account? <span onClick={() => navigate('/register')} style={{ cursor: 'pointer', color: '#6366f1', fontWeight: 'bold' }}>Create one</span>
//       </p>
//     </div>
//   );
// };

// export default Login;











