// import React, { useState, useEffect } from "react";
// import "../styles/tasks.css";

// const Tasks = () => {
//   // Default Base Team Members Matrix (Fallback if Team.jsx hasn't initialized storage yet)
//   const defaultInitialTeam = [
//     { id: "tm1", name: "Vikram Bhatia", initial: "VB", role: "CEO & Co-founder" },
//     { id: "tm2", name: "Shruti Singh", initial: "SS", role: "Web Developer" },
//     { id: "tm3", name: "Neha Singh", initial: "NS", role: "CEO & Founder" },
//     { id: "tm4", name: "Adit Sharma", initial: "AS", role: "AI Engineer" },
//     { id: "tm5", name: "Jagat Pratap", initial: "JP", role: "AI Engineer" },
//   ];

//   // 👥 Dynamic Local Storage Connection for Team Members
//   const [teamMembers, setTeamMembers] = useState(() => {
//     try {
//       const savedTeam = localStorage.getItem("launchos_team");
//       return savedTeam ? JSON.parse(savedTeam) : defaultInitialTeam;
//     } catch (e) {
//       return defaultInitialTeam;
//     }
//   });

//   // Default Initial Tasks Dataset
//   const defaultInitialTasks = [
//     { id: 1, text: "Set up Supabase schema", tag: "Dev", status: "In Progress", assigneeId: "tm4", done: false, dueToday: true },
//     { id: 2, text: "Write offer letter for Karan Joshi", tag: "HR", status: "Pending", assigneeId: "tm3", done: false, dueToday: true },
//     { id: 3, text: "Finalize investor pitch deck", tag: "Founders", status: "Review Pending", assigneeId: "tm1", done: false, dueToday: false },
//     { id: 4, text: "Set up email drip campaign", tag: "Growth", status: "In Progress", assigneeId: "tm2", done: false, dueToday: false },
//     { id: 5, text: "Build task assignment flow", tag: "Dev", status: "Done", assigneeId: "tm2", done: true, dueToday: false },
//     { id: 6, text: "Send completion cert to Sneha", tag: "HR", status: "Done", assigneeId: "tm3", done: true, dueToday: false },
//     { id: 7, text: "Onboard Arjun to Notion workspace", tag: "HR", status: "Done", assigneeId: "tm5", done: true, dueToday: false },
//   ];

//   // Core State initialized directly from LocalStorage
//   const [tasks, setTasks] = useState(() => {
//     try {
//       const savedTasks = localStorage.getItem("launchos_tasks");
//       return savedTasks ? JSON.parse(savedTasks) : defaultInitialTasks;
//     } catch (e) {
//       return defaultInitialTasks;
//     }
//   });

//   // Input states for form context
//   const [newTaskText, setNewTaskText] = useState("");
//   const [newTaskTag, setNewTaskTag] = useState("Dev");
//   const [selectedAssignee, setSelectedAssignee] = useState("");

//   // 📡 Real-time background sync hook for Team and Tasks changes
//   useEffect(() => {
//     const handleStorageChange = () => {
//       // 1. Update team members list live if modified in Team.jsx
//       const savedTeam = localStorage.getItem("launchos_team");
//       if (savedTeam) setTeamMembers(JSON.parse(savedTeam));

//       // 2. Update tasks live if modified globally
//       const savedTasks = localStorage.getItem("launchos_tasks");
//       if (savedTasks) setTasks(JSON.parse(savedTasks));
//     };

//     // Listen to changes from other tabs or hooks
//     window.addEventListener("storage", handleStorageChange);
    
//     // Internal cross-tab poll interval for instant single page application update
//     const livePoll = setInterval(handleStorageChange, 1000);

//     return () => {
//       window.removeEventListener("storage", handleStorageChange);
//       clearInterval(livePoll);
//     };
//   }, []);

//   // Save changes locally whenever local task manipulation takes place
//   useEffect(() => {
//     localStorage.setItem("launchos_tasks", JSON.stringify(tasks));
//   }, [tasks]);

//   // Handler to drop update states from the inline workflow picker
//   const handleStatusChange = (taskId, newStatus) => {
//     const updatedTasks = tasks.map((task) => {
//       if (task.id === taskId) {
//         return { 
//           ...task, 
//           status: newStatus,
//           done: newStatus === "Done"
//         };
//       }
//       return task;
//     });
//     setTasks(updatedTasks);
//   };

//   // Submit Handler for Task Injection
//   const handleCreateTask = (e) => {
//     e.preventDefault();
//     if (!newTaskText.trim() || !selectedAssignee) {
//       alert("Please fill workflow details and pin a team member!");
//       return;
//     }

//     const newTask = {
//       id: Date.now(),
//       text: newTaskText,
//       tag: newTaskTag,
//       status: "Pending", 
//       assigneeId: selectedAssignee,
//       done: false, 
//       dueToday: true 
//     };

//     const updated = [newTask, ...tasks];
//     setTasks(updated);

//     // Resetting Inputs
//     setNewTaskText("");
//     setSelectedAssignee("");
//   };

//   // Live filter arrays based on the string value of task status
//   const activeTasks = tasks.filter((t) => (t.status || "Pending") !== "Done");
//   const completedTasks = tasks.filter((t) => (t.status || "Pending") === "Done");

//   // Dynamic initialization for initials if missing from team list object data structure
//   const getAssignee = (id) => {
//     const found = teamMembers.find((m) => m.id === id || m._id === id);
//     if (found) {
//       return {
//         name: found.name,
//         initial: found.initial || found.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
//       };
//     }
//     return { name: "Unassigned", initial: "?" };
//   };

//   return (
//     <div className="tasks-page-v3">
      
//       {/* 1. MASTER TELEMETRY ROW HEADER */}
//       <div className="tasks-header-v3">
//         <div>
//           <h1>Task Hub Workspace</h1>
//           <p className="tasks-sub-text">Dispatch strategic requirements and intercept execution velocities live.</p>
//         </div>
//         <div className="task-telemetry-badge">
//           <span className="telemetry-pill active">Active Workflows: {activeTasks.length}</span>
//           <span className="telemetry-pill done">Archived: {completedTasks.length}</span>
//         </div>
//       </div>

//       {/* 2. PREMIUM COMPACT TASK INJECTION MATRIX */}
//       <form className="task-creator-form" onSubmit={handleCreateTask}>
//         <div className="form-input-group">
//           <input
//             type="text"
//             placeholder="Type task description here... (e.g., Setup secure OAuth proxy middleware)"
//             value={newTaskText}
//             onChange={(e) => setNewTaskText(e.target.value)}
//           />
//         </div>
        
//         <div className="form-controls-group">
//           <select
//             value={selectedAssignee}
//             onChange={(e) => setSelectedAssignee(e.target.value)}
//             className="form-select-assignee"
//           >
//             <option value="">Pin Assignee Member...</option>
//             {teamMembers.map((member) => {
//               const id = member.id || member._id;
//               const initial = member.initial || member.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
//               return (
//                 <option key={id} value={id}>
//                   {member.name} ({initial})
//                 </option>
//               );
//             })}
//           </select>

//           <select
//             value={newTaskTag}
//             onChange={(e) => setNewTaskTag(e.target.value)}
//             className="form-select-tag"
//           >
//             <option value="Dev">Dev Vector</option>
//             <option value="HR">HR Desk</option>
//             <option value="Founders">Founders Hub</option>
//             <option value="Growth">Growth Loop</option>
//           </select>

//           <button type="submit" className="btn-submit-task">
//             + Dispatch Core Task
//           </button>
//         </div>
//       </form>

//       {/* ==========================================================================
//          3. WORKFLOW TRACK LAYOUT LISTS
//          ========================================================================== */}
      
//       {/* SECTION: ACTIVE OPERATIONS */}
//       <div className="task-section">
//         <div className="section-title-wrap">
//           <div className="status-indicator-dot processing"></div>
//           <h3>Active Operational Tasks</h3>
//           <span className="section-count-chip active">{activeTasks.length}</span>
//         </div>

//         <div className="task-list-container">
//           {activeTasks.map((task) => {
//             const member = getAssignee(task.assigneeId);
//             const currentTag = task.tag || "Dev";
//             const currentStatus = task.status || "Pending";

//             return (
//               <div className="task-item-card" key={task.id}>
                
//                 <div className="task-left-block">
//                   <div className="task-text-container">
//                     <span className="task-main-text">{task.text}</span>
//                     <span className={`tag-v3 ${currentTag.toLowerCase()}`}>{currentTag}</span>
//                   </div>
//                 </div>

//                 <div className="task-right-block">
                  
//                   <div className="status-picker-wrapper">
//                     <label className="picker-micro-label">Status Update:</label>
//                     <select
//                       value={currentStatus}
//                       onChange={(e) => handleStatusChange(task.id, e.target.value)}
//                       className={`form-select-status-bar ${currentStatus.toLowerCase().replace(/\s+/g, '-')}`}
//                     >
//                       <option value="Pending">⏳ Pending</option>
//                       <option value="In Progress">⚡ In Progress</option>
//                       <option value="Review Pending">🔍 Review Pending</option>
//                       <option value="Done">✓ Mark As Done</option>
//                     </select>
//                   </div>

//                   <div className="assignee-capsule" title={`Resource locked: ${member.name}`}>
//                     <div className="assignee-avatar-micro">{member.initial}</div>
//                     <span className="assignee-name-micro">{(member.name || "").split(' ')[0]}</span>
//                   </div>
                  
//                 </div>

//               </div>
//             );
//           })}
//           {activeTasks.length === 0 && <p className="empty-state-text">No active dependencies. System stable. 💎</p>}
//         </div>
//       </div>

//       {/* SECTION: COMPLETED ARCHIVE */}
//       <div className="task-section">
//         <div className="section-title-wrap">
//           <div className="status-indicator-dot closed"></div>
//           <h3>Closed Metrics Today</h3>
//           <span className="section-count-chip done">{completedTasks.length}</span>
//         </div>

//         <div className="task-list-container">
//           {completedTasks.map((task) => {
//             const member = getAssignee(task.assigneeId);
//             const currentTag = task.tag || "Dev";

//             return (
//               <div className="task-item-card completed-state" key={task.id}>
                
//                 <div className="task-left-block">
//                   <div className="task-text-container">
//                     <span className="task-main-text">{task.text}</span>
//                     <span className="tag-v3 completed-tag">{currentTag}</span>
//                   </div>
//                 </div>

//                 <div className="task-right-block">
                  
//                   <div className="status-picker-wrapper archive-locked">
//                     <select
//                       value="Done"
//                       onChange={(e) => handleStatusChange(task.id, e.target.value)}
//                       className="form-select-status-bar done"
//                     >
//                       <option value="Pending">⏳ Pending</option>
//                       <option value="In Progress">⚡ In Progress</option>
//                       <option value="Review Pending">🔍 Review Pending</option>
//                       <option value="Done">✓ Completed</option>
//                     </select>
//                   </div>

//                   <div className="assignee-capsule completed-dim">
//                     <div className="assignee-avatar-micro">{member.initial}</div>
//                     <span className="assignee-name-micro">{(member.name || "").split(' ')[0]}</span>
//                   </div>

//                 </div>

//               </div>
//             );
//           })}
//           {completedTasks.length === 0 && <p className="empty-state-text">No closed loops archived in this session.</p>}
//         </div>
//       </div>

//     </div>
//   );
// };

// export default Tasks;






// import React, { useState, useEffect } from "react";
// import "../styles/tasks.css";

// const Tasks = () => {
//   // 👥 Dynamic connection listening to the shared 'teamMembers' data pipeline
//   const [teamMembers, setTeamMembers] = useState(() => {
//     try {
//       const savedTeam = localStorage.getItem("teamMembers");
//       return savedTeam ? JSON.parse(savedTeam) : [];
//     } catch (e) {
//       return [];
//     }
//   });

//   // Default Initial Tasks Dataset
//   const defaultInitialTasks = [
//     { id: 1, text: "Set up Supabase schema", tag: "Dev", status: "In Progress", assigneeId: "tm4", done: false, dueToday: true },
//     { id: 2, text: "Write offer letter for Karan Joshi", tag: "HR", status: "Pending", assigneeId: "tm3", done: false, dueToday: true },
//     { id: 3, text: "Finalize investor pitch deck", tag: "Founders", status: "Review Pending", assigneeId: "tm1", done: false, dueToday: false },
//     { id: 4, text: "Set up email drip campaign", tag: "Growth", status: "In Progress", assigneeId: "tm2", done: false, dueToday: false },
//     { id: 5, text: "Build task assignment flow", tag: "Dev", status: "Done", assigneeId: "tm2", done: true, dueToday: false },
//     { id: 6, text: "Send completion cert to Sneha", tag: "HR", status: "Done", assigneeId: "tm3", done: true, dueToday: false },
//     { id: 7, text: "Onboard Arjun to Notion workspace", tag: "HR", status: "Done", assigneeId: "tm5", done: true, dueToday: false },
//   ];

//   // Core State initialized from LocalStorage
//   const [tasks, setTasks] = useState(() => {
//     try {
//       const savedTasks = localStorage.getItem("launchos_tasks");
//       return savedTasks ? JSON.parse(savedTasks) : defaultInitialTasks;
//     } catch (e) {
//       return defaultInitialTasks;
//     }
//   });

//   const [newTaskText, setNewTaskText] = useState("");
//   const [newTaskTag, setNewTaskTag] = useState("Dev");
//   const [selectedAssignee, setSelectedAssignee] = useState("");

//   // 📡 Real-time background telemetry pipeline to watch for member shifts live
//   useEffect(() => {
//     const handleStorageChange = () => {
//       const savedTeam = localStorage.getItem("teamMembers");
//       if (savedTeam) setTeamMembers(JSON.parse(savedTeam));

//       const savedTasks = localStorage.getItem("launchos_tasks");
//       if (savedTasks) setTasks(JSON.parse(savedTasks));
//     };

//     window.addEventListener("storage", handleStorageChange);
//     const livePoll = setInterval(handleStorageChange, 1000); // 1s active update trigger

//     return () => {
//       window.removeEventListener("storage", handleStorageChange);
//       clearInterval(livePoll);
//     };
//   }, []);

//   // Sync tasks arrays instantly
//   useEffect(() => {
//     localStorage.setItem("launchos_tasks", JSON.stringify(tasks));
//   }, [tasks]);

//   const handleStatusChange = (taskId, newStatus) => {
//     const updatedTasks = tasks.map((task) => {
//       if (task.id === taskId) {
//         return { 
//           ...task, 
//           status: newStatus,
//           done: newStatus === "Done"
//         };
//       }
//       return task;
//     });
//     setTasks(updatedTasks);
//   };

//   // 🎯 NEW: Delete Task Functionality
//   const handleDeleteTask = (taskId) => {
//     const confirmDelete = window.confirm("Are you sure you want to delete this task?");
//     if (confirmDelete) {
//       const filteredTasks = tasks.filter((task) => task.id !== taskId);
//       setTasks(filteredTasks);
//     }
//   };

//   const handleCreateTask = (e) => {
//     e.preventDefault();
//     if (!newTaskText.trim() || !selectedAssignee) {
//       alert("Please fill workflow details and pin a team member!");
//       return;
//     }

//     const newTask = {
//       id: Date.now(),
//       text: newTaskText,
//       tag: newTaskTag,
//       status: "Pending", 
//       assigneeId: selectedAssignee,
//       done: false, 
//       dueToday: true 
//     };

//     const updated = [newTask, ...tasks];
//     setTasks(updated);

//     setNewTaskText("");
//     setSelectedAssignee("");
//   };

//   const activeTasks = tasks.filter((t) => (t.status || "Pending") !== "Done");
//   const completedTasks = tasks.filter((t) => (t.status || "Pending") === "Done");

//   const getAssignee = (id) => {
//     const found = teamMembers.find((m) => String(m.id) === String(id));
//     if (found) {
//       return {
//         name: found.name,
//         initial: found.initial || found.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
//       };
//     }
//     return { name: "Unassigned", initial: "?" };
//   };

//   return (
//     <div className="tasks-page-v3">
//       {/* MASTER TELEMETRY ROW HEADER */}
//       <div className="tasks-header-v3">
//         <div>
//           <h1>Task Hub Workspace</h1>
//           <p className="tasks-sub-text">Dispatch strategic requirements and intercept execution velocities live.</p>
//         </div>
//         <div className="task-telemetry-badge">
//           <span className="telemetry-pill active">Active Workflows: {activeTasks.length}</span>
//           <span className="telemetry-pill done">Archived: {completedTasks.length}</span>
//         </div>
//       </div>

//       {/* PREMIUM COMPACT TASK INJECTION MATRIX */}
//       <form className="task-creator-form" onSubmit={handleCreateTask}>
//         <div className="form-input-group">
//           <input
//             type="text"
//             placeholder="Type task description here... (e.g., Setup secure OAuth proxy middleware)"
//             value={newTaskText}
//             onChange={(e) => setNewTaskText(e.target.value)}
//           />
//         </div>
        
//         <div className="form-controls-group">
//           <select
//             value={selectedAssignee}
//             onChange={(e) => setSelectedAssignee(e.target.value)}
//             className="form-select-assignee"
//           >
//             <option value="">Pin Assignee Member...</option>
//             {teamMembers.map((member) => {
//               const id = member.id;
//               const initial = member.initial || member.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
//               return (
//                 <option key={id} value={id}>
//                   {member.name} ({initial})
//                 </option>
//               );
//             })}
//           </select>

//           <select
//             value={newTaskTag}
//             onChange={(e) => setNewTaskTag(e.target.value)}
//             className="form-select-tag"
//           >
//             <option value="Dev">Dev Vector</option>
//             <option value="HR">HR Desk</option>
//             <option value="Founders">Founders Hub</option>
//             <option value="Growth">Growth Loop</option>
//           </select>

//           <button type="submit" className="btn-submit-task">
//             + Dispatch Core Task
//           </button>
//         </div>
//       </form>

//       {/* WORKFLOW TRACK LAYOUT LISTS */}
//       <div className="task-section">
//         <div className="section-title-wrap">
//           <div className="status-indicator-dot processing"></div>
//           <h3>Active Operational Tasks</h3>
//           <span className="section-count-chip active">{activeTasks.length}</span>
//         </div>

//         <div className="task-list-container">
//           {activeTasks.map((task) => {
//             const member = getAssignee(task.assigneeId);
//             const currentTag = task.tag || "Dev";
//             const currentStatus = task.status || "Pending";

//             return (
//               <div className="task-item-card" key={task.id}>
//                 <div className="task-left-block">
//                   <div className="task-text-container">
//                     <span className="task-main-text">{task.text}</span>
//                     <span className={`tag-v3 ${currentTag.toLowerCase()}`}>{currentTag}</span>
//                   </div>
//                 </div>

//                 <div className="task-right-block">
//                   <div className="status-picker-wrapper">
//                     <label className="picker-micro-label">Status Update:</label>
//                     <select
//                       value={currentStatus}
//                       onChange={(e) => handleStatusChange(task.id, e.target.value)}
//                       className={`form-select-status-bar ${currentStatus.toLowerCase().replace(/\s+/g, '-')}`}
//                     >
//                       <option value="Pending">⏳ Pending</option>
//                       <option value="In Progress">⚡ In Progress</option>
//                       <option value="Review Pending">🔍 Review Pending</option>
//                       <option value="Done">✓ Mark As Done</option>
//                     </select>
//                   </div>

//                   <div className="assignee-capsule" title={`Resource locked: ${member.name}`}>
//                     <div className="assignee-avatar-micro">{member.initial}</div>
//                     <span className="assignee-name-micro">{(member.name || "").split(' ')[0]}</span>
//                   </div>

//                   {/* Trash button for active tasks */}
//                   <button 
//                     type="button"
//                     className="btn-delete-task" 
//                     onClick={() => handleDeleteTask(task.id)}
//                     style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", marginLeft: "12px", padding: "4px", fontSize: "15px" }}
//                     title="Delete Task"
//                   >
//                     🗑️
//                   </button>
//                 </div>
//               </div>
//             );
//           })}
//           {activeTasks.length === 0 && <p className="empty-state-text">No active dependencies. System stable. 💎</p>}
//         </div>
//       </div>

//       {/* SECTION: COMPLETED ARCHIVE */}
//       <div className="task-section">
//         <div className="section-title-wrap">
//           <div className="status-indicator-dot closed"></div>
//           <h3>Closed Metrics Today</h3>
//           <span className="section-count-chip done">{completedTasks.length}</span>
//         </div>

//         <div className="task-list-container">
//           {completedTasks.map((task) => {
//             const member = getAssignee(task.assigneeId);
//             const currentTag = task.tag || "Dev";

//             return (
//               <div className="task-item-card completed-state" key={task.id}>
//                 <div className="task-left-block">
//                   <div className="task-text-container">
//                     <span className="task-main-text">{task.text}</span>
//                     <span className="tag-v3 completed-tag">{currentTag}</span>
//                   </div>
//                 </div>

//                 <div className="task-right-block">
//                   <div className="status-picker-wrapper archive-locked">
//                     <select
//                       value="Done"
//                       onChange={(e) => handleStatusChange(task.id, e.target.value)}
//                       className="form-select-status-bar done"
//                     >
//                       <option value="Pending">⏳ Pending</option>
//                       <option value="In Progress">⚡ In Progress</option>
//                       <option value="Review Pending">🔍 Review Pending</option>
//                       <option value="Done">✓ Completed</option>
//                     </select>
//                   </div>

//                   <div className="assignee-capsule completed-dim">
//                     <div className="assignee-avatar-micro">{member.initial}</div>
//                     <span className="assignee-name-micro">{(member.name || "").split(' ')[0]}</span>
//                   </div>

//                   {/* Trash button for completed tasks */}
//                   <button 
//                     type="button"
//                     className="btn-delete-task" 
//                     onClick={() => handleDeleteTask(task.id)}
//                     style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", marginLeft: "12px", padding: "4px", fontSize: "15px" }}
//                     title="Delete Task"
//                   >
//                     🗑️
//                   </button>
//                 </div>
//               </div>
//             );
//           })}
//           {completedTasks.length === 0 && <p className="empty-state-text">No closed loops archived in this session.</p>}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Tasks;





import React, { useState, useEffect } from "react";
import "../styles/tasks.css";

const Tasks = () => {
  // 👥 Safe initialization of shared team data pipeline
  const [teamMembers, setTeamMembers] = useState(() => {
    try {
      const savedTeam = localStorage.getItem("teamMembers");
      return savedTeam ? JSON.parse(savedTeam) : [];
    } catch (e) {
      return [];
    }
  });

  // 📝 Core Tasks State initialized from LocalStorage (Pure Clean Empty State Default)
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("launchos_tasks");
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (e) {
      return [];
    }
  });

  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskTag, setNewTaskTag] = useState("Dev");
  const [selectedAssignee, setSelectedAssignee] = useState("");

  // 📡 Optimized Live Telemetry Update Sync Engine
  useEffect(() => {
    const handleStorageChange = () => {
      const savedTeam = localStorage.getItem("teamMembers");
      if (savedTeam) {
        try {
          setTeamMembers(JSON.parse(savedTeam));
        } catch (e) {
          console.error(e);
        }
      }

      const savedTasks = localStorage.getItem("launchos_tasks");
      if (savedTasks) {
        try {
          setTasks(JSON.parse(savedTasks));
        } catch (e) {
          console.error(e);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    const livePoll = setInterval(handleStorageChange, 1000); 

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(livePoll);
    };
  }, []);

  // Sync state mutations cleanly back to localStorage
  useEffect(() => {
    localStorage.setItem("launchos_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleStatusChange = (taskId, newStatus) => {
    const updatedTasks = tasks.map((task) => {
      if (String(task.id) === String(taskId)) {
        return { 
          ...task, 
          status: newStatus,
          done: newStatus === "Done"
        };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  const handleDeleteTask = (taskId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this task?");
    if (confirmDelete) {
      const filteredTasks = tasks.filter((task) => String(task.id) !== String(taskId));
      setTasks(filteredTasks);
    }
  };

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim() || !selectedAssignee) {
      alert("Please fill workflow details and pin a team member!");
      return;
    }

    const newTask = {
      id: Date.now(), // Generate structured Number ID
      text: newTaskText.trim(),
      tag: newTaskTag,
      status: "Pending", 
      assigneeId: String(selectedAssignee), // Keep format clean as explicit String mapping
      done: false, 
      dueToday: true 
    };

    const updated = [newTask, ...tasks];
    setTasks(updated);

    setNewTaskText("");
    setSelectedAssignee("");
  };

  const activeTasks = tasks.filter((t) => (t.status || "Pending") !== "Done");
  const completedTasks = tasks.filter((t) => (t.status || "Pending") === "Done");

  const getAssignee = (id) => {
    const found = teamMembers.find((m) => String(m.id) === String(id));
    if (found) {
      return {
        name: found.name,
        initial: found.initial || found.name.trim().split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
      };
    }
    return { name: "Unassigned", initial: "?" };
  };

  return (
    <div className="tasks-page-v3">
      {/* MASTER TELEMETRY ROW HEADER */}
      <div className="tasks-header-v3">
        <div>
          <h1>Task Hub Workspace</h1>
          <p className="tasks-sub-text">Dispatch strategic requirements and intercept execution velocities live.</p>
        </div>
        <div className="task-telemetry-badge">
          <span className="telemetry-pill active">Active Workflows: {activeTasks.length}</span>
          <span className="telemetry-pill done">Archived: {completedTasks.length}</span>
        </div>
      </div>

      {/* PREMIUM COMPACT TASK INJECTION MATRIX */}
      <form className="task-creator-form" onSubmit={handleCreateTask}>
        <div className="form-input-group">
          <input
            type="text"
            placeholder="Type task description here... (e.g., Setup secure OAuth proxy middleware)"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
          />
        </div>
        
        <div className="form-controls-group">
          <select
            value={selectedAssignee}
            onChange={(e) => setSelectedAssignee(e.target.value)}
            className="form-select-assignee"
          >
            <option value="">Pin Assignee Member...</option>
            {teamMembers && teamMembers.map((member) => {
              if (!member) return null;
              const id = member.id;
              const initial = member.name ? member.name.trim().split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : "??";
              return (
                <option key={id} value={id}>
                  {member.name} ({initial})
                </option>
              );
            })}
          </select>

          <select
            value={newTaskTag}
            onChange={(e) => setNewTaskTag(e.target.value)}
            className="form-select-tag"
          >
            <option value="Dev">Dev Vector</option>
            <option value="HR">HR Desk</option>
            <option value="Founders">Founders Hub</option>
            <option value="Growth">Growth Loop</option>
          </select>

          <button type="submit" className="btn-submit-task">
            + Dispatch Core Task
          </button>
        </div>
      </form>

      {/* WORKFLOW TRACK LAYOUT LISTS */}
      <div className="task-section">
        <div className="section-title-wrap">
          <div className="status-indicator-dot processing"></div>
          <h3>Active Operational Tasks</h3>
          <span className="section-count-chip active">{activeTasks.length}</span>
        </div>

        <div className="task-list-container">
          {activeTasks.map((task) => {
            const member = getAssignee(task.assigneeId);
            const currentTag = task.tag || "Dev";
            const currentStatus = task.status || "Pending";

            return (
              <div className="task-item-card" key={task.id}>
                <div className="task-left-block">
                  <div className="task-text-container">
                    <span className="task-main-text">{task.text}</span>
                    <span className={`tag-v3 ${currentTag.toLowerCase()}`}>{currentTag}</span>
                  </div>
                </div>

                <div className="task-right-block">
                  <div className="status-picker-wrapper">
                    <label className="picker-micro-label">Status Update:</label>
                    <select
                      value={currentStatus}
                      onChange={(e) => handleStatusChange(task.id, e.target.value)}
                      className={`form-select-status-bar ${currentStatus.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <option value="Pending">⏳ Pending</option>
                      <option value="In Progress">⚡ In Progress</option>
                      <option value="Review Pending">🔍 Review Pending</option>
                      <option value="Done">✓ Mark As Done</option>
                    </select>
                  </div>

                  <div className="assignee-capsule" title={`Resource locked: ${member.name}`}>
                    <div className="assignee-avatar-micro">{member.initial}</div>
                    <span className="assignee-name-micro">{(member.name || "").split(' ')[0]}</span>
                  </div>

                  <button 
                    type="button"
                    className="btn-delete-task" 
                    onClick={() => handleDeleteTask(task.id)}
                    style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", marginLeft: "12px", padding: "4px", fontSize: "15px" }}
                    title="Delete Task"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            );
          })}
          {activeTasks.length === 0 && <p className="empty-state-text">No active dependencies. System stable. 💎</p>}
        </div>
      </div>

      {/* SECTION: COMPLETED ARCHIVE */}
      <div className="task-section">
        <div className="section-title-wrap">
          <div className="status-indicator-dot closed"></div>
          <h3>Closed Metrics Today</h3>
          <span className="section-count-chip done">{completedTasks.length}</span>
        </div>

        <div className="task-list-container">
          {completedTasks.map((task) => {
            const member = getAssignee(task.assigneeId);
            const currentTag = task.tag || "Dev";

            return (
              <div className="task-item-card completed-state" key={task.id}>
                <div className="task-left-block">
                  <div className="task-text-container">
                    <span className="task-main-text">{task.text}</span>
                    <span className="tag-v3 completed-tag">{currentTag}</span>
                  </div>
                </div>

                <div className="task-right-block">
                  <div className="status-picker-wrapper archive-locked">
                    <select
                      value="Done"
                      onChange={(e) => handleStatusChange(task.id, e.target.value)}
                      className="form-select-status-bar done"
                    >
                      <option value="Pending">⏳ Pending</option>
                      <option value="In Progress">⚡ In Progress</option>
                      <option value="Review Pending">🔍 Review Pending</option>
                      <option value="Done">✓ Completed</option>
                    </select>
                  </div>

                  <div className="assignee-capsule completed-dim">
                    <div className="assignee-avatar-micro">{member.initial}</div>
                    <span className="assignee-name-micro">{(member.name || "").split(' ')[0]}</span>
                  </div>

                  <button 
                    type="button"
                    className="btn-delete-task" 
                    onClick={() => handleDeleteTask(task.id)}
                    style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", marginLeft: "12px", padding: "4px", fontSize: "15px" }}
                    title="Delete Task"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            );
          })}
          {completedTasks.length === 0 && <p className="empty-state-text">No closed loops archived in this session.</p>}
        </div>
      </div>
    </div>
  );
};

export default Tasks;