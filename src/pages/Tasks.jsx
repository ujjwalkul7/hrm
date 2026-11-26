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





import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "../styles/tasks.css";
import { API_URL } from "../config";


const TAG_LABELS = {
  "HR DESK": "HR Desk",
  "PRODUCTION": "Production",
  "DEV VECTOR": "Dev Vector",
  "GROWTH LOOP": "Growth Loop"
};

// YYYY-MM-DD in the browser's local time
const toLocalDateStr = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const TAG_ICON = {
  "HR DESK": "clipboard",
  "PRODUCTION": "edit",
  "GROWTH LOOP": "chart",
  "DEV VECTOR": "folder"
};

const Tasks = () => {
  const { currentUser, authHeaders } = useContext(AuthContext);
  // Admins assign tasks to anyone; staff only see (and update) their own
  const isStaff = currentUser?.role === "staff";

  const [teamMembers, setTeamMembers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  const [newTaskText, setNewTaskText] = useState("");
  const [newTaskTag, setNewTaskTag] = useState("DEV VECTOR");
  const [selectedAssignee, setSelectedAssignee] = useState("");
  const [newTaskDue, setNewTaskDue] = useState("");

  // ✏️ Admin: ⋮ menu, delete confirmation and the edit dialog
  const [openMenuId, setOpenMenuId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const today = toLocalDateStr(new Date());

  useEffect(() => {
    axios
      .get(`${API_URL}/tasks`, authHeaders())
      .then((res) => setTasks(res.data))
      .catch((err) => setError(err.response?.data?.message || "Failed to load tasks"));

    if (!isStaff) {
      axios
        .get(`${API_URL}/admin/staff`, authHeaders())
        .then((res) => setTeamMembers(res.data))
        .catch((err) => setError(err.response?.data?.message || "Failed to load team members"));
    }
  }, [authHeaders, isStaff]);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const res = await axios.patch(`${API_URL}/tasks/${taskId}/status`, { status: newStatus }, authHeaders());
      setTasks((prev) => prev.map((task) => (String(task.id) === String(taskId) ? res.data : task)));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) {
      alert("Please enter a task description!");
      return;
    }
    if (!selectedAssignee) {
      alert("Please pick who this task is for!");
      return;
    }

    try {
      const res = await axios.post(
        `${API_URL}/tasks`,
        { text: newTaskText.trim(), tag: newTaskTag, assigneeId: selectedAssignee, dueDate: newTaskDue },
        authHeaders()
      );
      setTasks((prev) => [res.data, ...prev]);
      setNewTaskText("");
      setNewTaskDue("");
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create task");
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `${API_URL}/tasks/${editingTask.id}`,
        {
          text: editingTask.text,
          tag: editingTask.tag,
          assigneeId: editingTask.assigneeId || "",
          dueDate: editingTask.dueDate || "",
        },
        authHeaders()
      );
      setTasks((prev) => prev.map((t) => (t.id === res.data.id ? res.data : t)));
      setEditingTask(null);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await axios.delete(`${API_URL}/tasks/${taskId}`, authHeaders());
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task");
    }
    setConfirmDeleteId(null);
    setOpenMenuId(null);
  };

  const formatDue = (dateStr) => {
    const [y, m, d] = dateStr.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  const renderDueBadge = (task) => {
    if (!task.dueDate) return null;
    const isOpen = task.status !== "Done";
    const state = isOpen && task.dueDate < today ? "overdue" : isOpen && task.dueDate === today ? "today" : "";
    return (
      <span className={`due-pill ${state}`}>
        📅 {state === "overdue" ? "Overdue · " : state === "today" ? "Due today · " : "Due "}
        {formatDue(task.dueDate)}
      </span>
    );
  };

  // Admin-only ⋮ menu with Edit / Delete
  const renderTaskMenu = (task) =>
    !isStaff && (
      <div className="task-menu-wrap">
        <button
          className="btn-more"
          onClick={() => {
            setOpenMenuId(openMenuId === task.id ? null : task.id);
            setConfirmDeleteId(null);
          }}
        >
          ⋮
        </button>
        {openMenuId === task.id && (
          <div className="task-menu">
            {confirmDeleteId === task.id ? (
              <>
                <span className="task-menu-note">Delete this task?</span>
                <button className="danger" onClick={() => handleDelete(task.id)}>Yes, delete</button>
                <button onClick={() => setConfirmDeleteId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <button
                  onClick={() => {
                    setEditingTask({ ...task, assigneeId: task.assigneeId ? String(task.assigneeId) : "" });
                    setOpenMenuId(null);
                  }}
                >
                  ✏️ Edit
                </button>
                <button className="danger" onClick={() => setConfirmDeleteId(task.id)}>🗑️ Delete</button>
              </>
            )}
          </div>
        )}
      </div>
    );

  const activeTasks = tasks.filter((t) => t.status !== "Done");
  const completedTasks = tasks.filter((t) => t.status === "Done");

  const getAssignee = (id) => {
    const found = isStaff
      ? String(id) === String(currentUser?.id) && currentUser
      : teamMembers.find((m) => String(m?.id) === String(id));
    if (found && found.name) {
      const parts = found.name.trim().split(" ");
      const initial =
        parts.length > 1
          ? (parts[0][0] + parts[1][0]).toUpperCase()
          : parts[0].slice(0, 2).toUpperCase();
      return { name: isStaff ? "You" : parts[0], initial };
    }
    return { name: "Unassigned", initial: "?" };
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
            {isStaff ? "My Tasks" : "Task Hub Workspace"} <span className="sparkle">✦</span>
          </h1>
          <p>
            {isStaff
              ? "Tasks your admin has assigned to you. Mark them Done when finished."
              : "Dispatch strategic requirements and intercept execution velocities live."}
          </p>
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

      {error && (
        <p style={{ margin: "0 0 16px", padding: "10px 12px", background: "#fef2f2", color: "#b91c1c", borderRadius: "8px", fontSize: "13px" }}>
          {error}
        </p>
      )}

      {/* INPUT / CREATOR BANNER (admins only) */}
      {!isStaff && (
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

          {/* OPTIONAL DUE DATE */}
          <div className="select-pill" title="Due date (optional)">
            <span>📅</span>
            <input
              type="date"
              className="due-date-input"
              value={newTaskDue}
              onChange={(e) => setNewTaskDue(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-dispatch">
            ✦ Dispatch Core Task
          </button>
        </div>

        <div className="illustration-graphic">
          <div className="clipboard-3d">📋</div>
        </div>
      </form>
      )}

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
              <div className={`task-card border-${tagClass} ${openMenuId === task.id ? "menu-open" : ""}`} key={task.id}>
                <div className="task-card-left">
                  {renderTaskIcon(TAG_ICON[task.tag], false)}
                  <div className="task-details">
                    <span className="task-title">{task.text}</span>
                    <div className="task-pill-row">
                      <span className={`tag-pill ${tagClass}`}>
                        {task.tag || "DEV VECTOR"}
                      </span>
                      {renderDueBadge(task)}
                    </div>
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

                  {renderTaskMenu(task)}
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
              <div className={`task-card completed-card ${openMenuId === task.id ? "menu-open" : ""}`} key={task.id}>
                <div className="completed-check-icon">✓</div>

                <div className="task-card-left">
                  {renderTaskIcon(TAG_ICON[task.tag], true)}
                  <div className="task-details">
                    <span className="task-title done">{task.text}</span>
                    <div className="task-pill-row">
                      <span className={`tag-pill ${tagClass}`}>{task.tag || "GROWTH LOOP"}</span>
                      {renderDueBadge(task)}
                    </div>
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

                  {renderTaskMenu(task)}
                </div>

                <div className="trophy-graphic">🏆</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ✏️ EDIT TASK DIALOG (admin) */}
      {editingTask && (
        <div className="task-edit-overlay" onClick={() => setEditingTask(null)}>
          <form className="task-edit-dialog" onClick={(e) => e.stopPropagation()} onSubmit={handleSaveEdit}>
            <h3>Edit task</h3>

            <label>Task</label>
            <input
              type="text"
              value={editingTask.text}
              onChange={(e) => setEditingTask({ ...editingTask, text: e.target.value })}
              required
            />

            <label>Assignee</label>
            <select
              value={editingTask.assigneeId}
              onChange={(e) => setEditingTask({ ...editingTask, assigneeId: e.target.value })}
            >
              <option value="">Unassigned</option>
              {teamMembers.map((member) => (
                <option key={member.id} value={member.id}>{member.name}</option>
              ))}
            </select>

            <div className="task-edit-row">
              <div>
                <label>Label</label>
                <select
                  value={editingTask.tag}
                  onChange={(e) => setEditingTask({ ...editingTask, tag: e.target.value })}
                >
                  {Object.entries(TAG_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label>Due date</label>
                <input
                  type="date"
                  value={editingTask.dueDate || ""}
                  onChange={(e) => setEditingTask({ ...editingTask, dueDate: e.target.value })}
                />
              </div>
            </div>

            <div className="task-edit-actions">
              <button type="button" onClick={() => setEditingTask(null)}>Cancel</button>
              <button type="submit" className="primary">Save changes</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Tasks;