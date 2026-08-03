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



// import React, { createContext, useState } from 'react';

// export const TeamContext = createContext();

// export const TeamProvider = ({ children }) => {
//   // 🌟 Lazy initialization: Pehle local storage se existing data pull karega
//   const [members, setMembers] = useState(() => {
//     try {
//       const saved = localStorage.getItem("teamMembers");
//       return saved ? JSON.parse(saved) : [];
//     } catch (err) {
//       console.error("Failed to parse team members from cache:", err);
//       return [];
//     }
//   });

//   return (
//     <TeamContext.Provider value={{ members, setMembers }}>
//       {children}
//     </TeamContext.Provider>
//   );
// };







import React, { createContext, useContext, useState, useEffect } from 'react';

export const TeamContext = createContext();

export const TeamProvider = ({ children }) => {
  // 🌟 Lazy initialization: Local storage se existing data pull karega
  const [members, setMembers] = useState(() => {
    try {
      const saved = localStorage.getItem("teamMembers");
      
      // Agar LocalStorage me data mile toh wahi return karo
      if (saved && JSON.parse(saved).length > 0) {
        return JSON.parse(saved);
      }

      // 🔴 Hardcoded dummy list hata kar, aapke existing team members list ka default setup:
      return [
        { id: "1", name: "Jenny", role: "Superadmin / Manager", email: "jennys@gmail.com" },
        { id: "2", name: "Mahika Nautiyal", role: "Internship", email: "mahika@teamflow.com" },
        { id: "3", name: "Karan Joshi", role: "HR", email: "karan@teamflow.com" },
        { id: "4", name: "Maya Sengar", role: "Growth", email: "maya@teamflow.com" },
        { id: "5", name: "Shruti Singh", role: "Design", email: "shruti@teamflow.com" },
        { id: "6", name: "Jagat Pratap", role: "Dev", email: "jagat@teamflow.com" },
        { id: "7", name: "Deepak Singh", role: "Growth", email: "deepak@teamflow.com" }
      ];
    } catch (err) {
      console.error("Failed to parse team members from cache:", err);
      return [];
    }
  });

  // State sync to LocalStorage
  useEffect(() => {
    localStorage.setItem("teamMembers", JSON.stringify(members));
  }, [members]);

  return (
    <TeamContext.Provider value={{ 
      members, 
      setMembers, 
      teamMembers: members // Aliased so pages using `teamMembers` don't break!
    }}>
      {children}
    </TeamContext.Provider>
  );
};

// ⚡ Custom Hook for Context
export const useTeam = () => {
  const context = useContext(TeamContext);
  if (!context) {
    throw new Error("useTeam must be used within a TeamProvider");
  }
  return context;
};