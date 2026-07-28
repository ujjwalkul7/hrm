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





import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/login.css';

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    const success = await loginUser(email, password);
    setLoading(false);

    if (success) {
      if (onLoginSuccess) onLoginSuccess();
      navigate('/dashboard'); 
    }
  };

  return (
    <div className="login-box animate-fade-in">
      <h2>Welcome Back</h2>
      <p className="subtitle">Enter your credentials to access your console</p>
      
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
      
      <p className="auth-footer">
        Don't have an account? <span onClick={() => navigate('/register')}>Create one</span>
      </p>
    </div>
  );
};

export default Login;