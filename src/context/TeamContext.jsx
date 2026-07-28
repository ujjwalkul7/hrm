// import { createContext, useState, useEffect } from "react";

// export const TeamContext = createContext();

// export const TeamProvider = ({ children }) => {
//   const [members, setMembers] = useState(() => {
//     const saved = localStorage.getItem("teamMembers");
//     if (saved) return JSON.parse(saved);
    
//     // Initial Fallback / Seed Data if storage is empty
//     return [
//       { id: "tm1", name: "Vikram Bhatia", initial: "VB", role: "CEO & Co-founder", status: "Active" },
//       { id: "tm2", name: "Shruti Singh", initial: "SS", role: "Web Developer", status: "Active" },
//       { id: "tm3", name: "Neha Singh", initial: "NS", role: "CEO & Founder", status: "Active" },
//       { id: "tm4", name: "Adit Sharma", initial: "AS", role: "AI Engineer", status: "Active" },
//       { id: "tm5", name: "Jagat Pratap", initial: "JP", role: "AI Engineer", status: "Active" },
//     ];
//   });

//   useEffect(() => {
//     localStorage.setItem("teamMembers", JSON.stringify(members));
//   }, [members]);

//   return (
//     <TeamContext.Provider value={{ members, setMembers }}>
//       {children}
//     </TeamContext.Provider>
//   );
// };



import React, { createContext, useState } from 'react';

export const TeamContext = createContext();

export const TeamProvider = ({ children }) => {
  // 🌟 Lazy initialization: Pehle local storage se existing data pull karega
  const [members, setMembers] = useState(() => {
    try {
      const saved = localStorage.getItem("teamMembers");
      return saved ? JSON.parse(saved) : [];
    } catch (err) {
      console.error("Failed to parse team members from cache:", err);
      return [];
    }
  });

  return (
    <TeamContext.Provider value={{ members, setMembers }}>
      {children}
    </TeamContext.Provider>
  );
};