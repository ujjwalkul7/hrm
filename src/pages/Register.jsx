// import React, { useState, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";

// export default function Register({ switchToLogin }) {
//   const { registerUser } = useContext(AuthContext);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (registerUser(name, email, password)) {
//       switchToLogin();
//     }
//   };

//   return (
//     <div className="card" style={{ maxWidth: "400px", margin: "100px auto", padding: "30px" }}>
//       <h2>Create Account</h2>
//       <p style={{ color: "#64748b", marginBottom: "20px" }}>Register your instance credentials.</p>
      
//       <form onSubmit={handleSubmit}>
//         <input 
//           type="text" placeholder="Full Name" className="input" required
//           value={name} onChange={(e) => setName(e.target.value)}
//           style={{ width: "100%", padding: "12px", marginBottom: "16px", boxSizing: "border-box" }}
//         />
//         <input 
//           type="email" placeholder="Email Address" className="input" required
//           value={email} onChange={(e) => setEmail(e.target.value)}
//           style={{ width: "100%", padding: "12px", marginBottom: "16px", boxSizing: "border-box" }}
//         />
//         <input 
//           type="password" placeholder="Create Password" className="input" required
//           value={password} onChange={(e) => setPassword(e.target.value)}
//           style={{ width: "100%", padding: "12px", marginBottom: "20px", boxSizing: "border-box" }}
//         />
//         <button type="submit" className="btn primary" style={{ width: "100%", padding: "12px" }}>
//           Register Engine
//         </button>
//       </form>
      
//       <p style={{ marginTop: "20px", fontSize: "14px", textAlign: "center" }}>
//         Already have an account? <span onClick={switchToLogin} style={{ color: "#4f46e5", cursor: "pointer", fontWeight: "bold" }}>Log in here</span>
//       </p>
//     </div>
//   );
// }





// import React, { useState, useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';
// import '../styles/login.css';

// const Register = ({ switchToLogin }) => {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   const { registerUser } = useContext(AuthContext);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!name || !email || !password) {
//       alert("Please fill all fields");
//       return;
//     }

//     setLoading(true);
//     const success = await registerUser(name, email, password);
//     setLoading(false);

//     if (success) {
//       switchToLogin(); // Register hote hi smoothly shift to login window
//     }
//   };

//   return (
//     <div className="login-box animate-fade-in">
//       <h2>Create Account</h2>
//       <p className="subtitle">Get started with your operational workspace setup</p>
      
//       <form onSubmit={handleSubmit}>
//         <div className="input-group">
//           <label>Full Name</label>
//           <input 
//             type="text" 
//             placeholder="John Doe" 
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             disabled={loading}
//             required 
//           />
//         </div>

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
//           {loading ? "Registering System..." : "Sign Up"}
//         </button>
//       </form>
      
//       <p className="auth-footer">
//         Already have an account? <span onClick={switchToLogin}>Sign In</span>
//       </p>
//     </div>
//   );
// };

// export default Register;




// import React, { useState, useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';
// import { useNavigate } from 'react-router-dom';
// import '../styles/login.css';

// const Register = () => {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   const { registerUser } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!name || !email || !password) {
//       alert("Please fill all fields");
//       return;
//     }

//     setLoading(true);
//     const success = await registerUser(name, email, password);
//     setLoading(false);

//     if (success) {
//       navigate('/login'); 
//     }
//   };

//   return (
//     <div className="login-box animate-fade-in">
//       <h2>Create Account</h2>
//       <p className="subtitle">Get started with your operational workspace setup</p>
      
//       <form onSubmit={handleSubmit}>
//         <div className="input-group">
//           <label>Full Name</label>
//           <input 
//             type="text" 
//             placeholder="John Doe" 
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             disabled={loading}
//             required 
//           />
//         </div>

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
//           {loading ? "Registering System..." : "Sign Up"}
//         </button>
//       </form>
      
//       <p className="auth-footer">
//         Already have an account? <span onClick={() => navigate('/login')}>Sign In</span>
//       </p>
//     </div>
//   );
// };

// export default Register;















import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/login.css';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const { registerUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    const success = await registerUser(name, email, password);
    setLoading(false);

    if (success) {
      // 🎯 Direct new users to select a plan/payment upon registration
      navigate('/pricing'); 
    }
  };

  return (
    <div className="login-box animate-fade-in">
      <h2>Create Account</h2>
      <p className="subtitle">Get started with your operational workspace setup</p>
      
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Full Name</label>
          <input 
            type="text" 
            placeholder="John Doe" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            required 
          />
        </div>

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
          {loading ? "Registering System..." : "Sign Up"}
        </button>
      </form>
      
      <p className="auth-footer">
        Already have an account? <span onClick={() => navigate('/login')}>Sign In</span>
      </p>
    </div>
  );
};

export default Register;