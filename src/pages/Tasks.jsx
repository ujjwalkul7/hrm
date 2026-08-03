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





// import React, { useState, useEffect } from "react";
// import "../styles/tasks.css";

// const Tasks = () => {
//   // 👥 Safe initialization of shared team data pipeline
//   const [teamMembers, setTeamMembers] = useState(() => {
//     try {
//       const savedTeam = localStorage.getItem("teamMembers");
//       return savedTeam ? JSON.parse(savedTeam) : [];
//     } catch (e) {
//       return [];
//     }
//   });

//   // 📝 Core Tasks State initialized from LocalStorage (Pure Clean Empty State Default)
//   const [tasks, setTasks] = useState(() => {
//     try {
//       const savedTasks = localStorage.getItem("launchos_tasks");
//       return savedTasks ? JSON.parse(savedTasks) : [];
//     } catch (e) {
//       return [];
//     }
//   });

//   const [newTaskText, setNewTaskText] = useState("");
//   const [newTaskTag, setNewTaskTag] = useState("Dev");
//   const [selectedAssignee, setSelectedAssignee] = useState("");

//   // 📡 Optimized Live Telemetry Update Sync Engine
//   useEffect(() => {
//     const handleStorageChange = () => {
//       const savedTeam = localStorage.getItem("teamMembers");
//       if (savedTeam) {
//         try {
//           setTeamMembers(JSON.parse(savedTeam));
//         } catch (e) {
//           console.error(e);
//         }
//       }

//       const savedTasks = localStorage.getItem("launchos_tasks");
//       if (savedTasks) {
//         try {
//           setTasks(JSON.parse(savedTasks));
//         } catch (e) {
//           console.error(e);
//         }
//       }
//     };

//     window.addEventListener("storage", handleStorageChange);
//     const livePoll = setInterval(handleStorageChange, 1000); 

//     return () => {
//       window.removeEventListener("storage", handleStorageChange);
//       clearInterval(livePoll);
//     };
//   }, []);

//   // Sync state mutations cleanly back to localStorage
//   useEffect(() => {
//     localStorage.setItem("launchos_tasks", JSON.stringify(tasks));
//   }, [tasks]);

//   const handleStatusChange = (taskId, newStatus) => {
//     const updatedTasks = tasks.map((task) => {
//       if (String(task.id) === String(taskId)) {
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

//   const handleDeleteTask = (taskId) => {
//     const confirmDelete = window.confirm("Are you sure you want to delete this task?");
//     if (confirmDelete) {
//       const filteredTasks = tasks.filter((task) => String(task.id) !== String(taskId));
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
//       id: Date.now(), // Generate structured Number ID
//       text: newTaskText.trim(),
//       tag: newTaskTag,
//       status: "Pending", 
//       assigneeId: String(selectedAssignee), // Keep format clean as explicit String mapping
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
//         initial: found.initial || found.name.trim().split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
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
//             {teamMembers && teamMembers.map((member) => {
//               if (!member) return null;
//               const id = member.id;
//               const initial = member.name ? member.name.trim().split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : "??";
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

// Default Startup Team Members (if localStorage is empty)
const DEFAULT_MEMBERS = [
  { id: "1", name: "Ishita B.", initial: "IB" },
  { id: "2", name: "Jagat P.", initial: "JP" },
  { id: "3", name: "Maya S.", initial: "MS" },
  { id: "4", name: "Deepak S.", initial: "DS" },
  { id: "5", name: "Rohit K.", initial: "RK" },
  { id: "6", name: "Rahul M.", initial: "RM" },
  { id: "7", name: "Priya V.", initial: "PV" },
  { id: "8", name: "Tanvi G.", initial: "TG" },
  { id: "9", name: "Sneha A.", initial: "SA" },
  { id: "10", name: "Ananya N.", initial: "AN" },
  { id: "11", name: "Kabir S.", initial: "KS" },
  { id: "12", name: "Aarav D.", initial: "AD" }
];

const Tasks = () => {
  // Load ALL team members safely
  const [teamMembers, setTeamMembers] = useState(() => {
    try {
      const savedTeam = localStorage.getItem("teamMembers");
      if (savedTeam) {
        const parsed = JSON.parse(savedTeam);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_MEMBERS;
  });

  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("launchos_tasks");
      if (savedTasks) {
        const parsed = JSON.parse(savedTasks);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: 1,
        text: "Compile a new set of operative rules",
        tag: "HR DESK",
        status: "Pending",
        assigneeId: "1",
        type: "clipboard"
      },
      {
        id: 2,
        text: "Setup Launch OS Files",
        tag: "DEV VECTOR",
        status: "Pending",
        assigneeId: "2",
        type: "folder"
      },
      {
        id: 3,
        text: "Write an offer letter for Karan Joshi",
        tag: "HR DESK",
        status: "Pending",
        assigneeId: "3",
        type: "edit"
      },
      {
        id: 4,
        text: "Make a new hiring pipeline",
        tag: "GROWTH LOOP",
        status: "Done",
        assigneeId: "4",
        type: "chart"
      }
    ];
  });

  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskTag, setNewTaskTag] = useState("DEV VECTOR");
  const [selectedAssignee, setSelectedAssignee] = useState("");

  useEffect(() => {
    const handleStorageChange = () => {
      try {
        const savedTeam = localStorage.getItem("teamMembers");
        if (savedTeam) {
          const parsed = JSON.parse(savedTeam);
          if (Array.isArray(parsed) && parsed.length > 0) setTeamMembers(parsed);
        }

        const savedTasks = localStorage.getItem("launchos_tasks");
        if (savedTasks) setTasks(JSON.parse(savedTasks));
      } catch (e) {
        console.error(e);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    const interval = setInterval(handleStorageChange, 1000);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem("launchos_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleStatusChange = (taskId, newStatus) => {
    setTasks(
      tasks.map((task) =>
        String(task.id) === String(taskId)
          ? { ...task, status: newStatus, done: newStatus === "Done" }
          : task
      )
    );
  };

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) {
      alert("Please enter a task description!");
      return;
    }

    let iconType = "folder";
    if (newTaskTag === "HR DESK") iconType = "clipboard";
    else if (newTaskTag === "PRODUCTION") iconType = "edit";
    else if (newTaskTag === "GROWTH LOOP") iconType = "chart";

    const newTask = {
      id: Date.now(),
      text: newTaskText.trim(),
      tag: newTaskTag,
      status: "Pending",
      assigneeId: String(selectedAssignee || teamMembers[0]?.id || "1"),
      type: iconType
    };

    setTasks([newTask, ...tasks]);
    setNewTaskText("");
  };

  const activeTasks = tasks.filter((t) => t.status !== "Done");
  const completedTasks = tasks.filter((t) => t.status === "Done");

  const getAssignee = (id) => {
    const found = teamMembers.find((m) => String(m?.id) === String(id));
    if (found && found.name) {
      const parts = found.name.trim().split(" ");
      const initial =
        found.initial ||
        (parts.length > 1
          ? (parts[0][0] + parts[1][0]).toUpperCase()
          : parts[0].slice(0, 2).toUpperCase());
      return { name: parts[0], initial };
    }
    return { name: "Ishita", initial: "IB" };
  };

  const renderTaskIcon = (type, isDone) => {
    if (isDone) {
      return (
        <div className="task-icon-box green">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
        </div>
      );
    }
    switch (type) {
      case "clipboard":
        return (
          <div className="task-icon-box pink">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
            </svg>
          </div>
        );
      case "edit":
        return (
          <div className="task-icon-box orange">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </div>
        );
      default:
        return (
          <div className="task-icon-box blue">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            </svg>
          </div>
        );
    }
  };

  const getTagStyleClass = (tag) => {
    const cleaned = (tag || "").toUpperCase();
    if (cleaned.includes("HR")) return "hr";
    if (cleaned.includes("PRODUCTION")) return "production";
    if (cleaned.includes("DEV")) return "dev";
    if (cleaned.includes("GROWTH")) return "growth";
    return "dev";
  };

  return (
    <div className="tasks-container">
      {/* HEADER SECTION */}
      <div className="tasks-header">
        <div className="header-title">
          <h1>
            Task Hub Workspace <span className="sparkle">✦</span>
          </h1>
          <p>Dispatch strategic requirements and intercept execution velocities live.</p>
        </div>

        <div className="header-stats">
          <div className="stat-card">
            <div className="stat-icon purple">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-label">ACTIVE WORKFLOWS</span>
              <span className="stat-value">{activeTasks.length}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <div className="stat-info">
              <span className="stat-label">ARCHIVED</span>
              <span className="stat-value">{completedTasks.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* INPUT / CREATOR BANNER */}
      <form className="task-creator-banner" onSubmit={handleCreateTask}>
        <div className="banner-input-wrap">
          <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Type task description here... (e.g., Setup secure OAuth proxy middleware)"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
          />
        </div>

        <div className="banner-actions">
          {/* ASSIGNEE SELECT WITH ALL MEMBERS */}
          <div className="select-pill">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <select
              value={selectedAssignee}
              onChange={(e) => setSelectedAssignee(e.target.value)}
            >
              <option value="">Pin Assignee Member...</option>
              {teamMembers.map((member) => (
                <option key={member.id} value={member.id}>
                  {member.name}
                </option>
              ))}
            </select>
            <span className="arrow">›</span>
          </div>

          {/* 4 SPECIFIC LABELS */}
          <div className="select-pill">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
            <select
              value={newTaskTag}
              onChange={(e) => setNewTaskTag(e.target.value)}
            >
              <option value="HR DESK">HR Desk</option>
              <option value="PRODUCTION">Production</option>
              <option value="DEV VECTOR">Dev Vector</option>
              <option value="GROWTH LOOP">Growth Loop</option>
            </select>
            <span className="arrow">›</span>
          </div>

          <button type="submit" className="btn-dispatch">
            ✦ Dispatch Core Task
          </button>
        </div>

        <div className="illustration-graphic">
          <div className="clipboard-3d">📋</div>
        </div>
      </form>

      {/* ACTIVE TASKS */}
      <div className="task-section">
        <div className="section-header">
          <span className="dot orange"></span>
          <h2>ACTIVE OPERATIONAL TASKS</h2>
          <span className="count-pill orange">{activeTasks.length}</span>
        </div>

        <div className="task-cards-list">
          {activeTasks.map((task) => {
            const member = getAssignee(task.assigneeId);
            const tagClass = getTagStyleClass(task.tag);

            return (
              <div className={`task-card border-${tagClass}`} key={task.id}>
                <div className="task-card-left">
                  {renderTaskIcon(task.type, false)}
                  <div className="task-details">
                    <span className="task-title">{task.text}</span>
                    <span className={`tag-pill ${tagClass}`}>
                      {task.tag || "DEV VECTOR"}
                    </span>
                  </div>
                </div>

                <div className="task-card-right">
                  <div className="status-dropdown-wrap">
                    <span className="hourglass">⏳</span>
                    <select
                      value={task.status}
                      onChange={(e) => handleStatusChange(task.id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Done">Done</option>
                    </select>
                    <span className="dropdown-arrow">›</span>
                  </div>

                  <div className="member-badge">
                    <span className="avatar">{member.initial}</span>
                    <span className="name">{member.name}</span>
                  </div>

                  <button className="btn-more">⋮</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* COMPLETED TASKS */}
      <div className="task-section">
        <div className="section-header">
          <span className="dot green"></span>
          <h2>CLOSED METRICS TODAY</h2>
          <span className="count-pill green">{completedTasks.length}</span>
        </div>

        <div className="task-cards-list">
          {completedTasks.map((task) => {
            const member = getAssignee(task.assigneeId);
            const tagClass = getTagStyleClass(task.tag);

            return (
              <div className="task-card completed-card" key={task.id}>
                <div className="completed-check-icon">✓</div>

                <div className="task-card-left">
                  {renderTaskIcon(task.type, true)}
                  <div className="task-details">
                    <span className="task-title done">{task.text}</span>
                    <span className={`tag-pill ${tagClass}`}>{task.tag || "GROWTH LOOP"}</span>
                  </div>
                </div>

                <div className="task-card-right">
                  <div className="status-dropdown-wrap completed">
                    <span className="check">✓</span>
                    <select
                      value="Done"
                      onChange={(e) => handleStatusChange(task.id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Done">Completed</option>
                    </select>
                    <span className="dropdown-arrow">›</span>
                  </div>

                  <div className="member-badge">
                    <span className="avatar">{member.initial}</span>
                    <span className="name">{member.name}</span>
                  </div>
                </div>

                <div className="trophy-graphic">🏆</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Tasks;