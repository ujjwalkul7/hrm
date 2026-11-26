// import React, { createContext, useState, useEffect } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [currentUser, setCurrentUser] = useState(() => {
//     const savedUser = localStorage.getItem("launchos_current_user");
//     return savedUser ? JSON.parse(savedUser) : null;
//   });

//   // 📝 REGISTER LOGIC
//   const registerUser = (name, email, password) => {
//     const users = JSON.parse(localStorage.getItem("launchos_users") || "[]");
    
//     if (users.some((u) => u.email === email)) {
//       alert("Email already registered! Try logging in.");
//       return false;
//     }

//     const newUser = { id: Date.now(), name, email, password };
//     localStorage.setItem("launchos_users", JSON.stringify([...users, newUser]));
//     alert("Registration successful! You can now log in.");
//     return true;
//   };

//   // 🔓 LOGIN LOGIC
//   const loginUser = (email, password) => {
//     const users = JSON.parse(localStorage.getItem("launchos_users") || "[]");
//     const foundUser = users.find((u) => u.email === email && u.password === password);

//     if (foundUser) {
//       localStorage.setItem("launchos_current_user", JSON.stringify(foundUser));
//       setCurrentUser(foundUser);
//       return true;
//     } else {
//       alert("Invalid email or password!");
//       return false;
//     }
//   };

//   // 🔒 LOGOUT LOGIC
//   const logoutUser = () => {
//     localStorage.removeItem("launchos_current_user");
//     setCurrentUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ currentUser, loginUser, registerUser, logoutUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };



// import React, { createContext, useState, useEffect } from "react";
// import axios from "axios";

// export const AuthContext = createContext();

// const API_URL = "http://localhost:5000/api";

// export const AuthProvider = ({ children }) => {
//   const [currentUser, setCurrentUser] = useState(() => {
//     const savedUser = localStorage.getItem("launchos_current_user");
//     return savedUser ? JSON.parse(savedUser) : null;
//   });

//   // 📝 REAL BACKEND REGISTER API CALL
//   const registerUser = async (name, email, password) => {
//     try {
//       const response = await axios.post(`${API_URL}/register`, { name, email, password });
//       alert(response.data.message || "Registration Successful!");
//       return true;
//     } catch (error) {
//       alert(error.response?.data?.message || "Registration failed! User might already exist.");
//       return false;
//     }
//   };

//   // 🔓 REAL BACKEND LOGIN API CALL
//   const loginUser = async (email, password) => {
//     try {
//       const response = await axios.post(`${API_URL}/login`, { email, password });
//       const userData = response.data;
      
//       localStorage.setItem("launchos_current_user", JSON.stringify(userData));
//       setCurrentUser(userData);
//       return true;
//     } catch (error) {
//       alert(error.response?.data?.message || "Login failed! Please check credentials.");
//       return false;
//     }
//   };

//   // 🔒 LOGOUT SESSION CLEAR
//   const logoutUser = () => {
//     localStorage.removeItem("launchos_current_user");
//     setCurrentUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ currentUser, loginUser, registerUser, logoutUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };




import React, { createContext, useState, useCallback } from 'react';
import axios from 'axios';
import { API_URL } from "../config";

// 1️⃣ Named Export explicitly defined
export const AuthContext = createContext(null);

// 2️⃣ Named Export for Provider
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    }
  });

  // 🛠️ ADDED: Register Functionality
  const registerUser = async (name, email, password) => {
    try {
      const response = await axios.post(`${API_URL}/register`, { 
        name, 
        email, 
        password 
      });
      
      if (response.data) {
        // Registration success handles perfectly
        return true;
      }
    } catch (error) {
      console.error("Registration Error:", error.response?.data?.message || error.message);
      alert(error.response?.data?.message || "Registration failed. Try again.");
      return false;
    }
  };

  // 🔐 portal: 'admin' (company admin / superadmin) or 'staff'
  const loginUser = async (email, password, portal = 'admin') => {
    try {
      const response = await axios.post(`${API_URL}/login/${portal}`, { email, password });

      if (response.data) {
        const userData = response.data;
        setCurrentUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        return userData;
      }
    } catch (error) {
      console.error("Login Error:", error.response?.data?.message || error.message);
      alert(error.response?.data?.message || "Invalid Email or Password");
      return null;
    }
  };

  const logoutUser = () => {
    // 📅 Staff logging out = clock-out time for today's attendance
    if (currentUser?.role === 'staff' && currentUser?.token) {
      axios
        .post(`${API_URL}/attendance/check-out`, {}, {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        })
        .catch(() => {});
    }
    setCurrentUser(null);
    localStorage.removeItem('user');
  };

  // Merge changes (e.g. after a password change) into the saved session
  const updateCurrentUser = (changes) => {
    const updated = { ...currentUser, ...changes };
    setCurrentUser(updated);
    localStorage.setItem('user', JSON.stringify(updated));
  };

  // Attach to API calls that need the logged-in user's token
  const token = currentUser?.token;
  const authHeaders = useCallback(() => ({
    headers: { Authorization: `Bearer ${token}` }
  }), [token]);

  return (
    // 🔑 Injecting registerUser inside context value bundle wrapper
    <AuthContext.Provider value={{ currentUser, registerUser, loginUser, logoutUser, authHeaders, updateCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
};