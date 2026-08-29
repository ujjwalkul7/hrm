// import { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);

//   // 🔄 1. FETCH & INITIAL LOAD: Reload karne par pehle DB check karega, fir LocalStorage backup load karega
//   useEffect(() => {
//     if (currentUser?.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     // Sabse pehle localStorage se pehle ka save kiya hua local backup uthao
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }

//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
        
//         // Database se data milne par use state aur backup dono mein sync karo
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       console.log("Backend offline or error. Loading persistent local backup list.");
//       // Backend fail hone par backup list load karo (Reload par data safe rahega!)
//       setCompaniesList(initialList);
//     }
//   };

//   // 📥 2. ONBOARD HANDLER: Database save + LocalStorage write sync (Double Safety)
//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
    
//     const newTenant = {
//       id: Date.now().toString(),
//       name: companyName,
//       admin: adminName,
//       email: adminEmail,
//       status: "Active"
//     };

//     // Pehle hi up-front local state aur local backup update kar do taaki browser refresh par save rahe
//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

//     try {
//       // Backend DB Write request trigger
//       const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
//         companyName,
//         adminName,
//         adminEmail,
//         adminPassword
//       });
      
//       setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
      
//       // Real DB entry details se id overlay match karo
//       const backendTenant = res?.data?.tenant || res?.data?.data;
//       if (backendTenant) {
//         const structuralSync = companiesList.map(item => 
//           item.email === newTenant.email ? { ...item, id: backendTenant._id || backendTenant.id } : item
//         );
//         setCompaniesList(structuralSync);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(structuralSync));
//       }
//     } catch (err) {
//       console.error("Backend failed to write to DB:", err);
//       // Backend crash hone par bhi user ko batao ki local storage safe hai!
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }

//     // Reset fields instantly
//     setCompanyName(''); 
//     setAdminName(''); 
//     setAdminEmail(''); 
//     setAdminPassword('');
//   };

//   // 🔄 3. STATUS TOGGLE SYNC
//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
    
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));

//     try {
//       await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
//     } catch (err) {
//       console.log("Status synced locally in background.");
//     }
//   };

//   // ❌ 4. DELETE SYNC
//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure you want to delete this tenant?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
    
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));

//     try {
//       await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
//     } catch (err) {
//       console.log("Deleted from local persistent backup layer.");
//     }
//   };

//   // ─── 👥 NORMAL USER DASHBOARD SYSTEM STATES (YOUR ORIGINAL LINKED TEMPLATES CODE) ───
//   const [teamCount, setTeamCount] = useState(0);
//   const [newTeamMembers, setNewTeamMembers] = useState(2);
//   const [hiringPipeline, setHiringPipeline] = useState({ total: 0, finalRound: 0 });
//   const [docsSentCount, setDocsSentCount] = useState(0);
//   const [tasks, setTasks] = useState([]);
//   const [meetings, setMeetings] = useState([]);
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   const fetchLiveMetrics = () => {
//     const savedTasks = localStorage.getItem("launchos_tasks");
//     if (savedTasks) setTasks(JSON.parse(savedTasks));

//     const savedTeam = localStorage.getItem("teamMembers");
//     if (savedTeam) {
//       try { setTeamCount(JSON.parse(savedTeam).length || 0); } catch (e) { setTeamCount(0); }
//     }

//     const savedHiring = localStorage.getItem("candidates") || localStorage.getItem("launchos_hiring");
//     if (savedHiring) {
//       try {
//         const hiringList = JSON.parse(savedHiring);
//         if (Array.isArray(hiringList)) {
//           const finalRoundCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("final") || txt.includes("offer") || txt.includes("accepted");
//           }).length;
//           setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount });
//         }
//       } catch (err) { console.error(err); }
//     }

//     const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
//     let offerLettersSentCount = 0;
//     if (savedHiring) {
//       try {
//         const hiringList = JSON.parse(savedHiring);
//         if (Array.isArray(hiringList)) {
//           offerLettersSentCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("offer sent") || txt.includes("offer accepted");
//           }).length;
//         }
//       } catch (err) {}
//     }
//     setDocsSentCount(downloadedDocs + offerLettersSentCount);

//     const savedMeets = localStorage.getItem("launchos_meetings");
//     if (savedMeets) {
//       try { setMeetings(JSON.parse(savedMeets)); } catch (e) { setMeetings([]); }
//     } else {
//       setMeetings([]);
//     }

//     const savedDocs = localStorage.getItem("launchos_documents");
//     if (savedDocs) {
//       try {
//         setGeneratedDocs(JSON.parse(savedDocs));
//       } catch (e) {
//         setGeneratedDocs([]);
//       }
//     } else {
//       const fallbackDocs = [
//         { title: "Offer Letter", recipient: "Karan Joshi", type: "Hiring", status: "Draft" },
//         { title: "Completion Certificate", recipient: "Sneha Rao", type: "Internship", status: "Sent" },
//         { title: "Letter of Recommendation", recipient: "Dev Patel", type: "Alumni", status: "Sent" },
//         { title: "NDA Agreement", recipient: "Infosys Partner", type: "Legal", status: "Review" }
//       ];
//       setGeneratedDocs(fallbackDocs);
//     }
//   };

//   useEffect(() => {
//     fetchLiveMetrics();
//     window.addEventListener("storage", fetchLiveMetrics);
//     const liveInterval = setInterval(fetchLiveMetrics, 1000);
//     return () => {
//       window.removeEventListener("storage", fetchLiveMetrics);
//       clearInterval(liveInterval);
//     };
//   }, []);

//   const toggleTask = (id) => {
//     const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done, status: !t.done ? "Done" : "Pending" } : t);
//     setTasks(updated);
//     localStorage.setItem("launchos_tasks", JSON.stringify(updated));
//   };

//   const getStatusClass = (status) => {
//     const s = String(status).toLowerCase();
//     if (s === 'sent' || s === 'success') return 'status success';
//     if (s === 'review') return 'status review';
//     return 'status draft';
//   };

//   const openTasksCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done).length;
//   const dueTodayCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done && t.dueToday).length;

//   // Render return blocks (Superadmin / Normal views) continue exact same as before...
//   /* 👑 VIEW A: SUPERADMIN INTERFACE */
//   if (currentUser?.role === 'superadmin') {
//     return (
//       <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif', color: '#333' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
//           <div>
//             <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: 'bold' }}>Welcome back, Super Admin!</h1>
//             <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>Role: <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>SUPERADMIN</span></p>
//           </div>
//           <button 
//             onClick={logoutUser}
//             style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 2px 4px rgba(239,68,68,0.2)' }}
//           >
//             📕 Log Out Master
//           </button>
//         </div>

//         <hr style={{ border: 'none', height: '1px', backgroundColor: '#e2e8f0', marginBottom: '30px' }} />

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', marginBottom: '40px' }}>
//           <div style={{ background: '#4f46e5', color: '#fff', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(79,70,229,0.15)' }}>
//             <h3 style={{ margin: 0, opacity: 0.9, fontSize: '14px', fontWeight: '600' }}>Total Organizations</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold' }}>{companiesList.length}</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Platform Revenue</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold', color: '#0f172a' }}>$14,250</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>System Status</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '22px', fontWeight: 'bold', color: '#10b981' }}>🟢 Healthy / Live</p>
//           </div>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '30px', alignItems: 'start' }}>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Onboard New Enterprise Client</h2>
//             <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <button type="submit" style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>Deploy Console</button>
//             </form>
//             {statusMsg && <p style={{ marginTop: '15px', color: '#4f46e5', fontWeight: 'bold', fontSize: '14px' }}>{statusMsg}</p>}
//           </div>

//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Active Corporate Tenants</h2>
//             {companiesList.length === 0 ? (
//               <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94a3b8' }}>
//                 <p style={{ fontSize: '15px', margin: 0 }}>No active organizations on platform yet.</p>
//               </div>
//             ) : (
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
//                 <thead>
//                   <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', textAlign: 'left' }}>
//                     <th style={{ padding: '12px 10px' }}>Company</th>
//                     <th style={{ padding: '12px 10px' }}>Admin User</th>
//                     <th style={{ padding: '12px 10px' }}>Status</th>
//                     <th style={{ padding: '12px 10px', textAlign: 'center' }}>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {companiesList.map((company) => {
//                     const colors = company.status === "Active" ? { bg: '#dcfce7', text: '#166534' } : company.status === "Trial" ? { bg: '#fef3c7', text: '#b45309' } : { bg: '#fee2e2', text: '#991b1b' };
//                     return (
//                       <tr key={company.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '14px 10px', fontWeight: '600', color: '#0f172a' }}>{company.name}</td>
//                         <td style={{ padding: '14px 10px', color: '#334155' }}>
//                           {company.admin}<br/><span style={{ fontSize: '12px', color: '#94a3b8' }}>{company.email}</span>
//                         </td>
//                         <td style={{ padding: '14px 10px' }}>
//                           <button onClick={() => handleStatusChange(company.id, company.status)} style={{ background: colors.bg, color: colors.text, border: 'none', padding: '5px 12px', borderRadius: '12px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}>
//                             {company.status || "Active"} 🔄
//                           </button>
//                         </td>
//                         <td style={{ padding: '14px 10px', textAlign: 'center' }}>
//                           <button onClick={() => handleDeleteTenant(company.id)} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '18px', cursor: 'pointer' }}>🗑️</button>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 👥 VIEW B: ORDINARY USER DASHBOARD VIEW */
//   return (
//     <>
//       <div className="top-header">
//         <h1>Dashboard</h1>
//         <div className="actions">
//           <button className="btn">Ask AI ↗</button>
//           <button className="btn primary">+ New</button>
//         </div>
//       </div>

//       <div className="stats-grid">
//         <div className="stat-card">
//           <p>Team members</p>
//           <h2>{teamCount}</h2>
//           <span>+{newTeamMembers} this month</span>
//         </div>
//         <div className="stat-card">
//           <p>Open tasks</p>
//           <h2>{openTasksCount}</h2>
//           <span>{dueTodayCount} due today</span>
//         </div>
//         <div className="stat-card">
//           <p>Hiring pipeline</p>
//           <h2>{hiringPipeline.total}</h2>
//           <span>{hiringPipeline.finalRound} in final round</span>
//         </div>
//         <div className="stat-card">
//           <p>Docs sent</p>
//           <h2>{docsSentCount}</h2>
//           <span>this month</span>
//         </div>
//       </div>

//       <div className="mid-grid">
//         <div className="card">
//           <h3>Scheduled Huddles / Meetings</h3>
//           <div className="huddle-list-wrapper">
//             {meetings.length > 0 ? (
//               meetings.map((meet, index) => (
//                 <div className="huddle-item" key={index}>
//                   <div className={`avatar ${index % 2 === 0 ? 'green' : 'orange'}`}>
//                     {meet.title ? meet.title.substring(0, 2).toUpperCase() : "MT"}
//                   </div>
//                   <div className="huddle-info">
//                     <h4>{meet.title}</h4>
//                     <p>🕒 {meet.time} | 📅 {meet.date} ({meet.frequency || "Once"})</p>
//                     {meet.participants && <span className="participants-tag">👥 {meet.participants}</span>}
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="empty-huddles">
//                 <p>No active meetings scheduled today.</p>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="card">
//           <h3>Priority tasks</h3>
//           <div className="tasks-container-list">
//             {tasks.slice(0, 4).map((task) => {
//               const isTaskDone = task.done || task.status === "Done";
//               return (
//                 <div className="task" key={task.id}>
//                   <input type="checkbox" checked={isTaskDone} onChange={() => toggleTask(task.id)} />
//                   <span className={isTaskDone ? "done" : ""}>{task.text}</span>
//                   <span className={`tag ${task.tag ? task.tag.toLowerCase() : "dev"}`}>{task.tag || "Dev"}</span>
//                 </div>
//               );
//             })}
//             {tasks.length === 0 && <p className="empty-txt">No tasks available.</p>}
//           </div>
//         </div>
//       </div>

//       <div className="card table-card">
//         <h3>Recent documents generated</h3>
//         <table className="doc-table">
//           <thead>
//             <tr><th>DOCUMENT</th><th>FOR</th><th>TYPE</th><th>STATUS</th></tr>
//           </thead>
//           <tbody>
//             {generatedDocs.map((doc, i) => (
//               <tr key={i}>
//                 <td>{doc.title}</td>
//                 <td>{doc.recipient}</td>
//                 <td>{doc.type}</td>
//                 <td>
//                   <span className={getStatusClass(doc.status)}>
//                     {doc.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// }






// import { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);
//   const [activeDropdown, setActiveDropdown] = useState(null); // 3-Dot Track State

//   // 🔄 1. INITIAL FETCH SYNC: Database parse + LocalStorage Backup fallback on reload
//   useEffect(() => {
//     if (currentUser?.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }

//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
        
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       console.log("Backend offline or error. Loading persistent local backup list.");
//       setCompaniesList(initialList);
//     }
//   };

//   // 📥 2. ONBOARD WORKFLOW: Double Safety Database Write + Persistent Storage Sync
//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
    
//     const newTenant = {
//       id: Date.now().toString(),
//       name: companyName,
//       admin: adminName,
//       email: adminEmail,
//       status: "Active"
//     };

//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

//     try {
//       const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
//         companyName,
//         adminName,
//         adminEmail,
//         adminPassword
//       });
      
//       setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
      
//       const backendTenant = res?.data?.tenant || res?.data?.data;
//       if (backendTenant) {
//         const structuralSync = updatedList.map(item => 
//           item.email === newTenant.email ? { ...item, id: backendTenant._id || backendTenant.id } : item
//         );
//         setCompaniesList(structuralSync);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(structuralSync));
//       }
//     } catch (err) {
//       console.error("Backend failed to write to DB:", err);
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }

//     setCompanyName(''); 
//     setAdminName(''); 
//     setAdminEmail(''); 
//     setAdminPassword('');
//   };

//   // 🔄 3. STATUS TOGGLE PIPELINE
//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
    
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));

//     try {
//       await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
//     } catch (err) {
//       console.log("Status synced locally in background.");
//     }
//   };

//   // ❌ 4. DELETE CONTROLLER OPERATION
//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure you want to delete this tenant?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
    
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));

//     try {
//       await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
//     } catch (err) {
//       console.log("Deleted from local persistent backup layer.");
//     }
//   };


//   // ─── 👥 NORMAL USER DASHBOARD SYSTEM METRICS ───
//   const [teamCount, setTeamCount] = useState(0);
//   const [newTeamMembers, setNewTeamMembers] = useState(2);
//   const [hiringPipeline, setHiringPipeline] = useState({ total: 0, finalRound: 0 });
//   const [docsSentCount, setDocsSentCount] = useState(0);
//   const [tasks, setTasks] = useState([]);
//   const [meetings, setMeetings] = useState([]);
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   const fetchLiveMetrics = () => {
//     const savedTasks = localStorage.getItem("launchos_tasks");
//     if (savedTasks) setTasks(JSON.parse(savedTasks));

//     const savedTeam = localStorage.getItem("teamMembers");
//     if (savedTeam) {
//       try { setTeamCount(JSON.parse(savedTeam).length || 0); } catch (e) { setTeamCount(0); }
//     }

//     const savedHiring = localStorage.getItem("candidates") || localStorage.getItem("launchos_hiring");
//     if (savedHiring) {
//       try {
//         const hiringList = JSON.parse(savedHiring);
//         if (Array.isArray(hiringList)) {
//           const finalRoundCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("final") || txt.includes("offer") || txt.includes("accepted");
//           }).length;
//           setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount });
//         }
//       } catch (err) { console.error(err); }
//     }

//     const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
//     let offerLettersSentCount = 0;
//     if (savedHiring) {
//       try {
//         const hiringList = JSON.parse(savedHiring);
//         if (Array.isArray(hiringList)) {
//           offerLettersSentCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("offer sent") || txt.includes("offer accepted");
//           }).length;
//         }
//       } catch (err) {}
//     }
//     setDocsSentCount(downloadedDocs + offerLettersSentCount);

//     const savedMeets = localStorage.getItem("launchos_meetings");
//     if (savedMeets) {
//       try { setMeetings(JSON.parse(savedMeets)); } catch (e) { setMeetings([]); }
//     } else {
//       setMeetings([]);
//     }

//     const savedDocs = localStorage.getItem("launchos_documents");
//     if (savedDocs) {
//       try { setGeneratedDocs(JSON.parse(savedDocs)); } catch (e) { setGeneratedDocs([]); }
//     } else {
//       const fallbackDocs = [
//         { title: "Offer Letter", recipient: "Karan Joshi", type: "Hiring", status: "Draft" },
//         { title: "Completion Certificate", recipient: "Sneha Rao", type: "Internship", status: "Sent" },
//         { title: "Letter of Recommendation", recipient: "Dev Patel", type: "Alumni", status: "Sent" },
//         { title: "NDA Agreement", recipient: "Infosys Partner", type: "Legal", status: "Review" }
//       ];
//       setGeneratedDocs(fallbackDocs);
//     }
//   };

//   useEffect(() => {
//     fetchLiveMetrics();
//     window.addEventListener("storage", fetchLiveMetrics);
//     const liveInterval = setInterval(fetchLiveMetrics, 1000);
//     return () => {
//       window.removeEventListener("storage", fetchLiveMetrics);
//       clearInterval(liveInterval);
//     };
//   }, []);

//   const toggleTask = (id) => {
//     const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done, status: !t.done ? "Done" : "Pending" } : t);
//     setTasks(updated);
//     localStorage.setItem("launchos_tasks", JSON.stringify(updated));
//   };

//   const getStatusClass = (status) => {
//     const s = String(status).toLowerCase();
//     if (s === 'sent' || s === 'success') return 'status success';
//     if (s === 'review') return 'status review';
//     return 'status draft';
//   };

//   const openTasksCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done).length;
//   const dueTodayCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done && t.dueToday).length;


//   /* 👑 VIEW A: SUPERADMIN LAYOUT VIEW */
//   if (currentUser?.role === 'superadmin') {
//     return (
//       <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif', color: '#333' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
//           <div>
//             <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: 'bold' }}>Welcome back, Super Admin!</h1>
//             <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>Role: <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>SUPERADMIN</span></p>
//           </div>
//           <button 
//             onClick={logoutUser}
//             style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 2px 4px rgba(239,68,68,0.2)' }}
//           >
//             📕 Log Out Master
//           </button>
//         </div>

//         <hr style={{ border: 'none', height: '1px', backgroundColor: '#e2e8f0', marginBottom: '30px' }} />

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', marginBottom: '40px' }}>
//           <div style={{ background: '#4f46e5', color: '#fff', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(79,70,229,0.15)' }}>
//             <h3 style={{ margin: 0, opacity: 0.9, fontSize: '14px', fontWeight: '600' }}>Total Organizations</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold' }}>{companiesList.length}</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Platform Revenue</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold', color: '#0f172a' }}>$14,250</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>System Status</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '22px', fontWeight: 'bold', color: '#10b981' }}>🟢 Healthy / Live</p>
//           </div>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '30px', alignItems: 'start' }}>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Onboard New Enterprise Client</h2>
//             <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <button type="submit" style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>Deploy Console</button>
//             </form>
//             {statusMsg && <p style={{ marginTop: '15px', color: '#4f46e5', fontWeight: 'bold', fontSize: '14px' }}>{statusMsg}</p>}
//           </div>

//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Active Corporate Tenants</h2>
//             {companiesList.length === 0 ? (
//               <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94a3b8' }}>
//                 <p style={{ fontSize: '15px', margin: 0 }}>No active organizations on platform yet.</p>
//               </div>
//             ) : (
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
//                 <thead>
//                   <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', textAlign: 'left' }}>
//                     <th style={{ padding: '12px 10px' }}>Company</th>
//                     <th style={{ padding: '12px 10px' }}>Admin User</th>
//                     <th style={{ padding: '12px 10px' }}>Status</th>
//                     <th style={{ padding: '12px 10px', textAlign: 'center' }}>Actions</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {companiesList.map((company) => {
//                     const colors = company.status === "Active" ? { bg: '#dcfce7', text: '#166534' } : company.status === "Trial" ? { bg: '#fef3c7', text: '#b45309' } : { bg: '#fee2e2', text: '#991b1b' };
//                     return (
//                       <tr key={company.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '14px 10px', fontWeight: '600', color: '#0f172a' }}>{company.name}</td>
//                         <td style={{ padding: '14px 10px', color: '#334155' }}>
//                           {company.admin}<br/><span style={{ fontSize: '12px', color: '#94a3b8' }}>{company.email}</span>
//                         </td>
//                         <td style={{ padding: '14px 10px' }}>
//                           <button onClick={() => handleStatusChange(company.id, company.status)} style={{ background: colors.bg, color: colors.text, border: 'none', padding: '5px 12px', borderRadius: '12px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}>
//                             {company.status || "Active"} 🔄
//                           </button>
//                         </td>
                        
//                         {/* 👑 ACTION PANEL DROP CONTROL */}
//                         <td style={{ padding: '14px 10px', textAlign: 'center', position: 'relative' }}>
//                           <button 
//                             className="three-dot-btn"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               setActiveDropdown(activeDropdown === company.id ? null : company.id);
//                             }}
//                           >
//                             ⋮
//                           </button>

//                           {activeDropdown === company.id && (
//                             <>
//                               <div className="dropdown-backdrop" onClick={() => setActiveDropdown(null)} />
//                               <div className="premium-dropdown-menu">
//                                 <button 
//                                   className="dropdown-item edit"
//                                   onClick={() => {
//                                     setActiveDropdown(null);
//                                     setCompanyName(company.name);
//                                     setAdminName(company.admin);
//                                     setAdminEmail(company.email);
//                                     alert(`✏️ Ready to update ${company.name}! Form loading completed.`);
//                                   }}
//                                 >
//                                   ✏️ Edit Enterprise
//                                 </button>
//                                 <hr className="dropdown-divider" />
//                                 <button 
//                                   className="dropdown-item delete"
//                                   onClick={() => {
//                                     setActiveDropdown(null);
//                                     handleDeleteTenant(company.id);
//                                   }}
//                                 >
//                                   🗑️ Delete Record
//                                 </button>
//                               </div>
//                             </>
//                           )}
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 👥 VIEW B: STANDARD INDIVIDUAL CLIENT DASHBOARD ROUTE */
//   return (
//     <>
//       <div className="top-header">
//         <h1>Dashboard</h1>
//         <div className="actions">
//           <button className="btn">Ask AI ↗</button>
//           <button className="btn primary">+ New</button>
//         </div>
//       </div>

//       <div className="stats-grid">
//         <div className="stat-card">
//           <p>Team members</p>
//           <h2>{teamCount}</h2>
//           <span>+{newTeamMembers} this month</span>
//         </div>
//         <div className="stat-card">
//           <p>Open tasks</p>
//           <h2>{openTasksCount}</h2>
//           <span>{dueTodayCount} due today</span>
//         </div>
//         <div className="stat-card">
//           <p>Hiring pipeline</p>
//           <h2>{hiringPipeline.total}</h2>
//           <span>{hiringPipeline.finalRound} in final round</span>
//         </div>
//         <div className="stat-card">
//           <p>Docs sent</p>
//           <h2>{docsSentCount}</h2>
//           <span>this month</span>
//         </div>
//       </div>

//       <div className="mid-grid">
//         <div className="card">
//           <h3>Scheduled Huddles / Meetings</h3>
//           <div className="huddle-list-wrapper">
//             {meetings.length > 0 ? (
//               meetings.map((meet, index) => (
//                 <div className="huddle-item" key={index}>
//                   <div className={`avatar ${index % 2 === 0 ? 'green' : 'orange'}`}>
//                     {meet.title ? meet.title.substring(0, 2).toUpperCase() : "MT"}
//                   </div>
//                   <div className="huddle-info">
//                     <h4>{meet.title}</h4>
//                     <p>🕒 {meet.time} | 📅 {meet.date} ({meet.frequency || "Once"})</p>
//                     {meet.participants && <span className="participants-tag">👥 {meet.participants}</span>}
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="empty-huddles">
//                 <p>No active meetings scheduled today.</p>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="card">
//           <h3>Priority tasks</h3>
//           <div className="tasks-container-list">
//             {tasks.slice(0, 4).map((task) => {
//               const isTaskDone = task.done || task.status === "Done";
//               return (
//                 <div className="task" key={task.id}>
//                   <input type="checkbox" checked={isTaskDone} onChange={() => toggleTask(task.id)} />
//                   <span className={isTaskDone ? "done" : ""}>{task.text}</span>
//                   <span className={`tag ${task.tag ? task.tag.toLowerCase() : "dev"}`}>{task.tag || "Dev"}</span>
//                 </div>
//               );
//             })}
//             {tasks.length === 0 && <p className="empty-txt">No tasks available.</p>}
//           </div>
//         </div>
//       </div>

//       <div className="card table-card">
//         <h3>Recent documents generated</h3>
//         <table className="doc-table">
//           <thead>
//             <tr><th>DOCUMENT</th><th>FOR</th><th>TYPE</th><th>STATUS</th></tr>
//           </thead>
//           <tbody>
//             {generatedDocs.map((doc, i) => (
//               <tr key={i}>
//                 <td>{doc.title}</td>
//                 <td>{doc.recipient}</td>
//                 <td>{doc.type}</td>
//                 <td>
//                   <span className={getStatusClass(doc.status)}>
//                     {doc.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// }




// import { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   // 🛡️ Registered Company / Admin Branding States
//   const [branding, setBranding] = useState({
//     logo: localStorage.getItem("tenant_logo") || "https://via.placeholder.com/150?text=Upload+Logo",
//     tagline: localStorage.getItem("tenant_tagline") || "Innovating Growth Ecosystems",
//     title: localStorage.getItem("tenant_title") || "LaunchOS Enterprise",
//     description: localStorage.getItem("tenant_description") || "Standard enterprise operations dashboard."
//   });

//   // 🔄 INITIAL FETCH SYNC (Superadmin Core)
//   useEffect(() => {
//     if (currentUser?.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }
//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       setCompaniesList(initialList);
//     }
//   };

//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
//     const newTenant = { id: Date.now().toString(), name: companyName, admin: adminName, email: adminEmail, status: "Active" };
//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));
//     try {
//       await axios.post('http://localhost:5000/api/superadmin/create-tenant', { companyName, adminName, adminEmail, adminPassword });
//       setStatusMsg(`🎉 Success: Tenant deployed!`);
//     } catch (err) {
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }
//     setCompanyName(''); setAdminName(''); setAdminEmail(''); setAdminPassword('');
//   };

//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));
//   };

//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));
//   };

//   const handleLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const base64Data = reader.result;
//         setBranding(prev => ({ ...prev, logo: base64Data }));
//         localStorage.setItem("tenant_logo", base64Data);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleBrandingSave = (e) => {
//     e.preventDefault();
//     localStorage.setItem("tenant_tagline", branding.tagline);
//     localStorage.setItem("tenant_title", branding.title);
//     localStorage.setItem("tenant_description", branding.description);
//     setActiveDropdown(null);
//     alert("✨ Corporate Branding Setup Saved Successfully!");
//   };

//   // ─── 👥 NORMAL USER DASHBOARD SYSTEM METRICS ───
//   const [teamCount] = useState(5);
//   const [hiringPipeline] = useState({ total: 4, finalRound: 1 });
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   useEffect(() => {
//     const savedDocs = localStorage.getItem("launchos_documents");
//     if (savedDocs) {
//       try { setGeneratedDocs(JSON.parse(savedDocs)); } catch (e) { setGeneratedDocs([]); }
//     } else {
//       setGeneratedDocs([
//         { title: "NDA Agreement", recipient: "Srishti Jha", type: "Legal" },
//         { title: "Letter of Recommendation", recipient: "Priya Sharma", type: "Alumni" },
//         { title: "Completion Certificate", recipient: "Vikas Singh", type: "Internship" },
//         { title: "Offer Letter", recipient: "Vikas Singh", type: "Hiring" },
//         { title: "Offer Letter", recipient: "Adit Singh", type: "Hiring" },
//         { title: "Offer Letter", recipient: "Akhil Gupta", type: "Hiring" }
//       ]);
//     }
//   }, []);

//   /* 👑 VIEW A: SUPERADMIN INTERFACE */
//   if (currentUser?.role === 'superadmin') {
//     return (
//       <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
//           <div>
//             <h1 style={{ margin: 0, fontSize: '26px', color: '#0f172a' }}>Welcome back, Master!</h1>
//             <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>Platform: <b>SUPERADMIN CONTROL</b></p>
//           </div>
//           <button onClick={logoutUser} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>📕 Log Out</button>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '30px' }}>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px' }}>Onboard New Client Workspace</h2>
//             <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <input type="text" placeholder="Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <input type="email" placeholder="Admin Email" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <input type="password" placeholder="Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <button type="submit" style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Deploy Enterprise</button>
//             </form>
//             {statusMsg && <p style={{ marginTop: '15px', color: '#4f46e5', fontWeight: 'bold' }}>{statusMsg}</p>}
//           </div>

//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px' }}>Active System Tenants</h2>
//             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//               <thead>
//                 <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', textAlign: 'left' }}>
//                   <th>Company</th>
//                   <th>Admin User</th>
//                   <th>Status</th>
//                   <th style={{ textAlign: 'center' }}>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {companiesList.map((company) => (
//                   <tr key={company.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                     <td style={{ padding: '12px 0', fontWeight: '600' }}>{company.name}</td>
//                     <td>{company.admin}<br/><span style={{ fontSize: '12px', color: '#94a3b8' }}>{company.email}</span></td>
//                     <td>
//                       <button onClick={() => handleStatusChange(company.id, company.status)} style={{ background: '#e0e7ff', color: '#4338ca', border: 'none', padding: '4px 8px', borderRadius: '10px', cursor: 'pointer', fontSize: '12px' }}>{company.status} 🔄</button>
//                     </td>
//                     <td style={{ textAlign: 'center', position: 'relative' }}>
//                       <button className="three-dot-btn" onClick={(e) => { e.stopPropagation(); setActiveDropdown(activeDropdown === company.id ? null : company.id); }}>⋮</button>
//                       {activeDropdown === company.id && (
//                         <>
//                           <div className="dropdown-backdrop" onClick={() => setActiveDropdown(null)} />
//                           <div className="premium-dropdown-menu">
//                             <button className="dropdown-item edit" onClick={() => { setActiveDropdown(null); setCompanyName(company.name); setAdminName(company.admin); setAdminEmail(company.email); alert("✏️ Form loaded for editing!"); }}>✏️ Edit</button>
//                             <hr className="dropdown-divider" />
//                             <button className="dropdown-item delete" onClick={() => { setActiveDropdown(null); handleDeleteTenant(company.id); }}>🗑️ Delete</button>
//                           </div>
//                         </>
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 👥 VIEW B: REGISTERED COMPANY / CORPORATE CLIENT VIEW */
//   return (
//     <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc', fontFamily: 'Segoe UI, sans-serif', position: 'relative' }}>
      
//       {/* 🛠️ POPUP SETUP BRAND CONFIGURATION MODAL */}
//       {activeDropdown === 'config' && (
//         <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//           <div style={{ background: '#ffffff', width: '450px', padding: '30px', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
//               <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>⚙️ Custom Portal Configuration</h3>
//               <button onClick={() => setActiveDropdown(null)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#94a3b8', lineHeight: '1' }}>&times;</button>
//             </div>
//             <form onSubmit={handleBrandingSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Company Logo Asset:</label>
//                 <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ fontSize: '13px', width: '100%' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Workspace Title:</label>
//                 <input type="text" value={branding.title} onChange={e => setBranding(prev => ({...prev, title: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Tagline:</label>
//                 <input type="text" value={branding.tagline} onChange={e => setBranding(prev => ({...prev, tagline: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Description:</label>
//                 <textarea value={branding.description} onChange={e => setBranding(prev => ({...prev, description: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', height: '70px', boxSizing: 'border-box', resize: 'none' }} />
//               </div>
//               <button type="submit" style={{ background: '#10b981', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px', fontSize: '14px' }}>Save & Apply Changes</button>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* 📍 TARGET INJECTION: Floating Branded Box overlayed perfectly above the global profile panel */}
//       <div 
//         onClick={() => setActiveDropdown('config')}
//         style={{
//           position: 'fixed',
//           bottom: '90px', // Just above Adit Gupta profile card (approx height offset)
//           left: '15px',
//           width: '230px', // Matches your sidebar content boundary layout
//           padding: '12px',
//           borderRadius: '10px',
//           background: '#ffffff',
//           border: '1px dashed #cbd5e1',
//           boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
//           cursor: 'pointer',
//           zIndex: 100,
//           fontFamily: 'Segoe UI, sans-serif',
//           transition: 'all 0.2s ease'
//         }}
//         title="Click to modify setup brand values"
//       >
//         <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
//           <img src={branding.logo} alt="Logo" style={{ width: '28px', height: '28px', objectFit: 'contain', borderRadius: '4px', border: '1px solid #e2e8f0', background: '#fff' }} />
//           <div style={{ overflow: 'hidden' }}>
//             <h4 style={{ margin: 0, fontSize: '12px', color: '#0f172a', fontWeight: '700', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{branding.title}</h4>
//             <p style={{ margin: 0, fontSize: '9px', color: '#94a3b8', fontWeight: '500', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{branding.tagline}</p>
//           </div>
//         </div>
//         <span style={{ fontSize: '9px', color: '#4f46e5', fontWeight: 'bold', display: 'block', textAlign: 'right', marginTop: '4px' }}>⚙️ Setup Brand</span>
//       </div>

//       {/* 📊 MAIN DASHBOARD CANVAS DISPLAY */}
//       <main style={{ flex: 1, padding: '40px', paddingLeft: '290px', overflowY: 'auto' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px' }}>
//           <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: '700' }}>Corporate Admin Dashboard</h1>
//           <button onClick={logoutUser} style={{ background: '#ef4444', border: 'none', color: '#fff', padding: '10px 18px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '14px' }}>Logout Portal</button>
//         </div>

//         {/* Metrics Grid */}
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '25px', marginBottom: '35px' }}>
//           <div style={{ background: '#ffffff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.01)', textAlign: 'left' }}>
//             <p style={{ margin: 0, color: '#64748b', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Active Workforce</p>
//             <h2 style={{ margin: '10px 0 0 0', fontSize: '32px', color: '#0f172a', fontWeight: '700' }}>{teamCount} Members</h2>
//           </div>
//           <div style={{ background: '#ffffff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.01)', textAlign: 'left' }}>
//             <p style={{ margin: 0, color: '#64748b', fontSize: '13px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Active Pipelines</p>
//             <h2 style={{ margin: '10px 0 0 0', fontSize: '32px', color: '#0f172a', fontWeight: '700' }}>{hiringPipeline.total} Positions</h2>
//           </div>
//         </div>

//         {/* Document Repository Logs */}
//         <div style={{ background: '#ffffff', padding: '30px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.01)' }}>
//           <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', color: '#1e293b', fontWeight: '700', textAlign: 'left' }}>Document Repository Log</h3>
//           <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
//             <thead>
//               <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', textAlign: 'left' }}>
//                 <th style={{ padding: '12px 10px' }}>Document Name</th>
//                 <th style={{ padding: '12px 10px' }}>Recipient Name</th>
//                 <th style={{ padding: '12px 10px' }}>Type</th>
//               </tr>
//             </thead>
//             <tbody>
//               {generatedDocs.map((doc, i) => (
//                 <tr key={i} style={{ borderBottom: '1px solid #f1f5f9', textAlign: 'left' }}>
//                   <td style={{ padding: '14px 10px', fontWeight: '600', color: '#0f172a' }}>{doc.title}</td>
//                   <td style={{ padding: '14px 10px', color: '#334155' }}>{doc.recipient}</td>
//                   <td style={{ padding: '14px 10px' }}>
//                     <span style={{ padding: '4px 10px', background: '#f8fafc', color: '#475569', border: '1px solid #e2e8f0', borderRadius: '6px', fontSize: '12px', fontWeight: '500' }}>
//                       {doc.type}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </main>
//     </div>
//   );
// }












// import { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   // 🎛️ Branding configuration overlay control states
//   const [branding, setBranding] = useState({
//     logo: localStorage.getItem("tenant_logo") || "https://via.placeholder.com/150?text=Upload+Logo",
//     tagline: localStorage.getItem("tenant_tagline") || "Innovating Growth Ecosystems",
//     title: localStorage.getItem("tenant_title") || "LaunchOS Enterprise",
//     description: localStorage.getItem("tenant_description") || "Standard enterprise operations dashboard."
//   });

//   // ─── 👥 NORMAL USER DASHBOARD REAL SYSTEM STATES ───
//   const [teamCount, setTeamCount] = useState(0);
//   const [newTeamMembers, setNewTeamMembers] = useState(2);
//   const [hiringPipeline, setHiringPipeline] = useState({ total: 0, finalRound: 0 });
//   const [docsSentCount, setDocsSentCount] = useState(0);
//   const [tasks, setTasks] = useState([]);
//   const [meetings, setMeetings] = useState([]);
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   // 🔄 1. FETCH & INITIAL LOAD (SUPERADMIN CONSOLE CORE)
//   useEffect(() => {
//     if (currentUser && currentUser.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }

//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       console.log("Backend offline or error. Loading persistent local backup list.");
//       setCompaniesList(initialList);
//     }
//   };

//   // 📥 2. SUPERADMIN ONBOARD HANDLER
//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
    
//     const newTenant = {
//       id: Date.now().toString(),
//       name: companyName,
//       admin: adminName,
//       email: adminEmail,
//       status: "Active"
//     };

//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

//     try {
//       const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
//         companyName,
//         adminName,
//         adminEmail,
//         adminPassword
//       });
//       setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
      
//       const backendTenant = res?.data?.tenant || res?.data?.data;
//       if (backendTenant) {
//         const structuralSync = updatedList.map(item => 
//           item.email === newTenant.email ? { ...item, id: backendTenant._id || backendTenant.id } : item
//         );
//         setCompaniesList(structuralSync);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(structuralSync));
//       }
//     } catch (err) {
//       console.error("Backend failed to write to DB:", err);
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }

//     setCompanyName(''); setAdminName(''); setAdminEmail(''); setAdminPassword('');
//   };

//   // 🔄 3. STATUS TOGGLE SYNC
//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
    
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));

//     try {
//       await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
//     } catch (err) {
//       console.log("Status synced locally in background.");
//     }
//   };

//   // ❌ 4. DELETE SYNC
//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure you want to delete this tenant?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
    
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));

//     try {
//       await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
//     } catch (err) {
//       console.log("Deleted from local persistent backup layer.");
//     }
//   };

//   // 📊 REAL TIME APP LAYER COUNTERS AND METRICS ENGINE
//   const fetchLiveMetrics = () => {
//     const savedTasks = localStorage.getItem("launchos_tasks");
//     if (savedTasks) setTasks(JSON.parse(savedTasks));

//     const savedTeam = localStorage.getItem("teamMembers");
//     if (savedTeam) {
//       try { setTeamCount(JSON.parse(savedTeam).length || 0); } catch (e) { setTeamCount(0); }
//     }

//     const savedHiring = localStorage.getItem("candidates") || localStorage.getItem("launchos_hiring");
//     if (savedHiring) {
//       try {
//         const hiringList = JSON.parse(savedHiring);
//         if (Array.isArray(hiringList)) {
//           const finalRoundCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("final") || txt.includes("offer") || txt.includes("accepted");
//           }).length;
//           setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount });
//         }
//       } catch (err) { console.error(err); }
//     }

//     // 🔄 RECTIFIED PIPELINE SYNC: Fetch and count ALL documents from table dynamically
//     const savedDocs = localStorage.getItem("launchos_documents");
//     let compiledSentDocsCount = 0;
    
//     if (savedDocs) {
//       try {
//         const parsedDocs = JSON.parse(savedDocs);
//         setGeneratedDocs(parsedDocs);
        
//         // Fix: Total documents list ki length utha li taaki 'Review' or 'Draft' wale bhi count ho jayein
//         compiledSentDocsCount = parsedDocs.length;
//       } catch (e) {
//         setGeneratedDocs([]);
//       }
//     } else {
//       const fallbackDocs = [
//         { title: "Offer Letter", recipient: "Karan Joshi", type: "Hiring", status: "Review" },
//         { title: "Completion Certificate", recipient: "Sneha Rao", type: "Internship", status: "Sent" }
//       ];
//       setGeneratedDocs(fallbackDocs);
//       compiledSentDocsCount = fallbackDocs.length;
//     }

//     const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
    
//     // Total aggregate metric summary calculation
//     setDocsSentCount(downloadedDocs + compiledSentDocsCount);

//     const savedMeets = localStorage.getItem("launchos_meetings");
//     if (savedMeets) {
//       try { setMeetings(JSON.parse(savedMeets)); } catch (e) { setMeetings([]); }
//     } else {
//       setMeetings([]);
//     }
//   };

//   useEffect(() => {
//     fetchLiveMetrics();
//     window.addEventListener("storage", fetchLiveMetrics);
//     const liveInterval = setInterval(fetchLiveMetrics, 1000);
//     return () => {
//       window.removeEventListener("storage", fetchLiveMetrics);
//       clearInterval(liveInterval);
//     };
//   }, []);

//   const toggleTask = (id) => {
//     const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done, status: !t.done ? "Done" : "Pending" } : t);
//     setTasks(updated);
//     localStorage.setItem("launchos_tasks", JSON.stringify(updated));
//   };

//   const getStatusClass = (status) => {
//     const s = String(status).toLowerCase();
//     if (s === 'sent' || s === 'success') return 'status success';
//     if (s === 'review') return 'status review';
//     return 'status draft';
//   };

//   const openTasksCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done).length;
//   const dueTodayCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done && t.dueToday).length;

//   const handleLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const base64Data = reader.result;
//         setBranding(prev => ({ ...prev, logo: base64Data }));
//         localStorage.setItem("tenant_logo", base64Data);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleBrandingSave = (e) => {
//     e.preventDefault();
//     localStorage.setItem("tenant_tagline", branding.tagline);
//     localStorage.setItem("tenant_title", branding.title);
//     localStorage.setItem("tenant_description", branding.description);
//     setActiveDropdown(null);
//     alert("✨ Corporate Branding Setup Saved Successfully!");
//   };

//   /* 👑 VIEW A: SUPERADMIN INTERFACE */
//   if (currentUser && currentUser.role === 'superadmin') {
//     return (
//       <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif', color: '#333' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
//           <div>
//             <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: 'bold' }}>Welcome back, Super Admin!</h1>
//             <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>Role: <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>SUPERADMIN</span></p>
//           </div>
//           <button 
//             onClick={logoutUser}
//             style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 2px 4px rgba(239,68,68,0.2)' }}
//           >
//             📕 Log Out Master
//           </button>
//         </div>

//         <hr style={{ border: 'none', height: '1px', backgroundColor: '#e2e8f0', marginBottom: '30px' }} />

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', marginBottom: '40px' }}>
//           <div style={{ background: '#4f46e5', color: '#fff', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(79,70,229,0.15)' }}>
//             <h3 style={{ margin: 0, opacity: 0.9, fontSize: '14px', fontWeight: '600' }}>Total Organizations</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold' }}>{companiesList.length}</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Platform Revenue</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold', color: '#0f172a' }}>$14,250</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>System Status</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '22px', fontWeight: 'bold', color: '#10b981' }}>🟢 Healthy / Live</p>
//           </div>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '30px', alignItems: 'start' }}>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Onboard New Enterprise Client</h2>
//             <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <button type="submit" style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>Deploy Console</button>
//             </form>
//             {statusMsg && <p style={{ marginTop: '15px', color: '#4f46e5', fontWeight: 'bold', fontSize: '14px' }}>{statusMsg}</p>}
//           </div>

//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Active Corporate Tenants</h2>
//             {companiesList.length === 0 ? (
//               <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94a3b8' }}>
//                 <p style={{ fontSize: '15px', margin: 0 }}>No active organizations on platform yet.</p>
//               </div>
//             ) : (
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
//                 <thead>
//                   <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', textAlign: 'left' }}>
//                     <th style={{ padding: '12px 10px' }}>Company</th>
//                     <th style={{ padding: '12px 10px' }}>Admin User</th>
//                     <th style={{ padding: '12px 10px' }}>Status</th>
//                     <th style={{ padding: '12px 10px', textAlign: 'center' }}>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {companiesList.map((company) => {
//                     const colors = company.status === "Active" ? { bg: '#dcfce7', text: '#166534' } : company.status === "Trial" ? { bg: '#fef3c7', text: '#b45309' } : { bg: '#fee2e2', text: '#991b1b' };
//                     return (
//                       <tr key={company.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '14px 10px', fontWeight: '600', color: '#0f172a' }}>{company.name}</td>
//                         <td style={{ padding: '14px 10px', color: '#334155' }}>
//                           {company.admin}<br/><span style={{ fontSize: '12px', color: '#94a3b8' }}>{company.email}</span>
//                         </td>
//                         <td style={{ padding: '14px 10px' }}>
//                           <button onClick={() => handleStatusChange(company.id, company.status)} style={{ background: colors.bg, color: colors.text, border: 'none', padding: '5px 12px', borderRadius: '12px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}>
//                             {company.status || "Active"} 🔄
//                           </button>
//                         </td>
//                         <td style={{ padding: '14px 10px', textAlign: 'center' }}>
//                           <button onClick={() => handleDeleteTenant(company.id)} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '18px', cursor: 'pointer' }}>🗑️</button>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 👥 VIEW B: ORDINARY USER DASHBOARD VIEW WITH ROLE-BASED ACTIVE BRAND CONTROLLER */
//   return (
//     <>
//       {/* 🛠️ SETUP BRAND CONFIGURATION MODAL OVERLAY */}
//       {activeDropdown === 'config' && currentUser && (currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
//         <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//           <div style={{ background: '#ffffff', width: '450px', padding: '30px', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
//               <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>⚙️ Custom Portal Configuration</h3>
//               <button onClick={() => setActiveDropdown(null)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#94a3b8', lineHeight: '1' }}>&times;</button>
//             </div>
//             <form onSubmit={handleBrandingSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Company Logo Asset:</label>
//                 <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ fontSize: '13px', width: '100%' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Workspace Title:</label>
//                 <input type="text" value={branding.title} onChange={e => setBranding(prev => ({...prev, title: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Tagline:</label>
//                 <input type="text" value={branding.tagline} onChange={e => setBranding(prev => ({...prev, tagline: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Description:</label>
//                 <textarea value={branding.description} onChange={e => setBranding(prev => ({...prev, description: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', height: '70px', boxSizing: 'border-box', resize: 'none' }} />
//               </div>
//               <button type="submit" style={{ background: '#10b981', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px', fontSize: '14px' }}>Save & Apply Changes</button>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* 📍 BRAND SETUP BOX OVERLAY CONTAINER */}
//       {currentUser && (currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
//         <div 
//           onClick={() => setActiveDropdown('config')}
//           style={{
//             margin: '15px 12px',
//             padding: '10px 12px',
//             borderRadius: '12px',
//             background: '#f8fafc', // Light slate background for premium look
//             border: '1px dashed #cbd5e1',
//             cursor: 'pointer',
//             fontFamily: 'Segoe UI, sans-serif',
//             transition: 'all 0.2s ease',
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.background = '#f1f5f9'}
//           onMouseLeave={(e) => e.currentTarget.style.background = '#f8fafc'}
//         >
//           <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//             <img 
//               src={branding.logo} 
//               alt="Logo" 
//               style={{ width: '22px', height: '22px', objectFit: 'contain', borderRadius: '4px' }} 
//             />
//             <div style={{ overflow: 'hidden', flex: 1 }}>
//               <h4 style={{ margin: 0, fontSize: '12px', color: '#1e293b', fontWeight: '600', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
//                 {branding.title}
//               </h4>
//               <p style={{ margin: 0, fontSize: '10px', color: '#64748b', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
//                 {branding.tagline}
//               </p>
//             </div>
//           </div>
//           <div style={{ fontSize: '10px', color: '#4f46e5', fontWeight: '600', textAlign: 'right', marginTop: '6px', borderTop: '1px solid #e2e8f0', paddingTop: '4px' }}>
//             ⚙️ Customize Brand
//           </div>
//         </div>
//       )}

//       {/* REAL DASHBOARD CONTENT WINDOW */}
//       <div className="top-header">
//         <h1>Dashboard</h1>
//         <div className="actions">
//           <button className="btn">Ask AI ↗</button>
//           <button className="btn primary">+ New</button>
//         </div>
//       </div>

//       <div className="stats-grid">
//         <div className="stat-card">
//           <p>Team members</p>
//           <h2>{teamCount}</h2>
//           <span>+{newTeamMembers} this month</span>
//         </div>
//         <div className="stat-card">
//           <p>Open tasks</p>
//           <h2>{openTasksCount}</h2>
//           <span>{dueTodayCount} due today</span>
//         </div>
//         <div className="stat-card">
//           <p>Hiring pipeline</p>
//           <h2>{hiringPipeline.total}</h2>
//           <span>{hiringPipeline.finalRound} in final round</span>
//         </div>
//         <div className="stat-card">
//           <p>Docs sent</p>
//           <h2>{docsSentCount}</h2>
//           <span>this month</span>
//         </div>
//       </div>

//       <div className="mid-grid">
//         <div className="card">
//           <h3>Scheduled Huddles / Meetings</h3>
//           <div className="huddle-list-wrapper">
//             {meetings.length > 0 ? (
//               meetings.map((meet, index) => (
//                 <div className="huddle-item" key={index}>
//                   <div className={`avatar ${index % 2 === 0 ? 'green' : 'orange'}`}>
//                     {meet.title ? meet.title.substring(0, 2).toUpperCase() : "MT"}
//                   </div>
//                   <div className="huddle-info">
//                     <h4>{meet.title}</h4>
//                     <p>🕒 {meet.time} | 📅 {meet.date} ({meet.frequency || "Once"})</p>
//                     {meet.participants && <span className="participants-tag">👥 {meet.participants}</span>}
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="empty-huddles">
//                 <p>No active meetings scheduled today.</p>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="card">
//           <h3>Priority tasks</h3>
//           <div className="tasks-container-list">
//             {tasks.slice(0, 4).map((task) => {
//               const isTaskDone = task.done || task.status === "Done";
//               return (
//                 <div className="task" key={task.id}>
//                   <input type="checkbox" checked={isTaskDone} onChange={() => toggleTask(task.id)} />
//                   <span className={isTaskDone ? "done" : ""}>{task.text}</span>
//                   <span className={`tag ${task.tag ? task.tag.toLowerCase() : "dev"}`}>{task.tag || "Dev"}</span>
//                 </div>
//               );
//             })}
//             {tasks.length === 0 && <p className="empty-txt">No tasks available.</p>}
//           </div>
//         </div>
//       </div>

//       <div className="card table-card">
//         <h3>Recent documents generated</h3>
//         <table className="doc-table">
//           <thead>
//             <tr><th>DOCUMENT</th><th>FOR</th><th>TYPE</th><th>STATUS</th></tr>
//           </thead>
//           <tbody>
//             {generatedDocs.map((doc, i) => (
//               <tr key={i}>
//                 <td>{doc.title}</td>
//                 <td>{doc.recipient}</td>
//                 <td>{doc.type}</td>
//                 <td>
//                   <span className={getStatusClass(doc.status)}>
//                     {doc.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// }








// import { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   // 🎛️ Branding configuration overlay control states
//   const [branding, setBranding] = useState({
//     logo: localStorage.getItem("tenant_logo") || "https://via.placeholder.com/150?text=Upload+Logo",
//     tagline: localStorage.getItem("tenant_tagline") || "Innovating Growth Ecosystems",
//     title: localStorage.getItem("tenant_title") || "LaunchOS Enterprise",
//     description: localStorage.getItem("tenant_description") || "Standard enterprise operations dashboard."
//   });

//   // ─── 👥 NORMAL USER DASHBOARD REAL SYSTEM STATES ───
//   const [teamCount, setTeamCount] = useState(0);
//   const [newTeamMembers, setNewTeamMembers] = useState(2);
//   const [hiringPipeline, setHiringPipeline] = useState({ total: 0, finalRound: 0 });
//   const [docsSentCount, setDocsSentCount] = useState(0);
//   const [tasks, setTasks] = useState([]);
//   const [meetings, setMeetings] = useState([]);
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   // 🔄 1. FETCH & INITIAL LOAD (SUPERADMIN CONSOLE CORE)
//   useEffect(() => {
//     if (currentUser && currentUser.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }

//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       console.log("Backend offline or error. Loading persistent local backup list.");
//       setCompaniesList(initialList);
//     }
//   };

//   // 📥 2. SUPERADMIN ONBOARD HANDLER
//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
    
//     const newTenant = {
//       id: Date.now().toString(),
//       name: companyName,
//       admin: adminName,
//       email: adminEmail,
//       status: "Active"
//     };

//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

//     try {
//       const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
//         companyName,
//         adminName,
//         adminEmail,
//         adminPassword
//       });
//       setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
      
//       const backendTenant = res?.data?.tenant || res?.data?.data;
//       if (backendTenant) {
//         const structuralSync = updatedList.map(item => 
//           item.email === newTenant.email ? { ...item, id: backendTenant._id || backendTenant.id } : item
//         );
//         setCompaniesList(structuralSync);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(structuralSync));
//       }
//     } catch (err) {
//       console.error("Backend failed to write to DB:", err);
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }

//     setCompanyName(''); setAdminName(''); setAdminEmail(''); setAdminPassword('');
//   };

//   // 🔄 3. STATUS TOGGLE SYNC
//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
    
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));

//     try {
//       await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
//     } catch (err) {
//       console.log("Status synced locally in background.");
//     }
//   };

//   // ❌ 4. DELETE SYNC
//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure you want to delete this tenant?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
    
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));

//     try {
//       await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
//     } catch (err) {
//       console.log("Deleted from local persistent backup layer.");
//     }
//   };

//   // 📊 REAL TIME APP LAYER COUNTERS AND METRICS ENGINE (FIXED PIPELINE & DOCS SYNC)
//   const fetchLiveMetrics = () => {
//     const userEmail = currentUser?.email || "default_tenant";

//     // 1. Tasks Sync
//     const savedTasks = localStorage.getItem("launchos_tasks");
//     if (savedTasks) {
//       try { setTasks(JSON.parse(savedTasks)); } catch (e) { setTasks([]); }
//     }

//     // 2. Team Count Sync
//     const savedTeam = localStorage.getItem("teamMembers") || localStorage.getItem(`teamMembers_${userEmail}`);
//     if (savedTeam) {
//       try { setTeamCount(JSON.parse(savedTeam).length || 0); } catch (e) { setTeamCount(0); }
//     }

//     // 3. Hiring Pipeline Sync (Consolidated dynamic keys)
//     const rawCandidates = localStorage.getItem("candidates") || 
//                           localStorage.getItem("launchos_hiring") || 
//                           localStorage.getItem(`launchos_hiring_${userEmail}`) || 
//                           localStorage.getItem(`candidates_${userEmail}`);
//     if (rawCandidates) {
//       try {
//         const hiringList = JSON.parse(rawCandidates);
//         if (Array.isArray(hiringList)) {
//           const finalRoundCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("final") || txt.includes("offer") || txt.includes("accepted") || txt.includes("hired");
//           }).length;
//           setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount });
//         }
//       } catch (err) { console.error("Hiring parsing error:", err); }
//     }

//     // 4. Documents Sync (Merged User Specific & Global Storage)
//     const globalDocsRaw = localStorage.getItem("launchos_documents");
//     const userDocsRaw = localStorage.getItem(`launchos_documents_${userEmail}`);
    
//     let allParsedDocs = [];

//     if (userDocsRaw) {
//       try { allParsedDocs = [...allParsedDocs, ...JSON.parse(userDocsRaw)]; } catch(e){}
//     }
//     if (globalDocsRaw) {
//       try { allParsedDocs = [...allParsedDocs, ...JSON.parse(globalDocsRaw)]; } catch(e){}
//     }

//     // Duplicate entries removal based on title & recipient
//     const uniqueDocsMap = new Map();
//     allParsedDocs.forEach(doc => {
//       const key = `${doc.title}_${doc.recipient}`;
//       if (!uniqueDocsMap.has(key)) {
//         uniqueDocsMap.set(key, doc);
//       }
//     });

//     const combinedDocs = Array.from(uniqueDocsMap.values());

//     if (combinedDocs.length > 0) {
//       setGeneratedDocs(combinedDocs);
//     } else {
//       const fallbackDocs = [
//         { title: "Offer Letter", recipient: "Karan Joshi", type: "Hiring", status: "Review" },
//         { title: "Completion Certificate", recipient: "Sneha Rao", type: "Internship", status: "Sent" }
//       ];
//       setGeneratedDocs(fallbackDocs);
//     }

//     const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
//     setDocsSentCount(downloadedDocs + (combinedDocs.length || 2));

//     // 5. Meetings Sync
//     const savedMeets = localStorage.getItem("launchos_meetings");
//     if (savedMeets) {
//       try { setMeetings(JSON.parse(savedMeets)); } catch (e) { setMeetings([]); }
//     } else {
//       setMeetings([]);
//     }
//   };

//   useEffect(() => {
//     fetchLiveMetrics();

//     // Listen to real-time storage & custom dispatch updates
//     window.addEventListener("storage", fetchLiveMetrics);
//     window.addEventListener("launchos_data_updated", fetchLiveMetrics);

//     const liveInterval = setInterval(fetchLiveMetrics, 1000);
//     return () => {
//       window.removeEventListener("storage", fetchLiveMetrics);
//       window.removeEventListener("launchos_data_updated", fetchLiveMetrics);
//       clearInterval(liveInterval);
//     };
//   }, [currentUser]);

//   const toggleTask = (id) => {
//     const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done, status: !t.done ? "Done" : "Pending" } : t);
//     setTasks(updated);
//     localStorage.setItem("launchos_tasks", JSON.stringify(updated));
//   };

//   const getStatusClass = (status) => {
//     const s = String(status).toLowerCase();
//     if (s === 'sent' || s === 'success') return 'status success';
//     if (s === 'review') return 'status review';
//     return 'status draft';
//   };

//   const openTasksCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done).length;
//   const dueTodayCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done && t.dueToday).length;

//   const handleLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const base64Data = reader.result;
//         setBranding(prev => ({ ...prev, logo: base64Data }));
//         localStorage.setItem("tenant_logo", base64Data);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleBrandingSave = (e) => {
//     e.preventDefault();
//     localStorage.setItem("tenant_tagline", branding.tagline);
//     localStorage.setItem("tenant_title", branding.title);
//     localStorage.setItem("tenant_description", branding.description);
//     setActiveDropdown(null);
//     alert("✨ Corporate Branding Setup Saved Successfully!");
//   };

//   /* 👑 VIEW A: SUPERADMIN INTERFACE */
//   if (currentUser && currentUser.role === 'superadmin') {
//     return (
//       <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif', color: '#333' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
//           <div>
//             <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: 'bold' }}>Welcome back, Super Admin!</h1>
//             <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>Role: <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>SUPERADMIN</span></p>
//           </div>
//           <button 
//             onClick={logoutUser}
//             style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 2px 4px rgba(239,68,68,0.2)' }}
//           >
//             📕 Log Out Master
//           </button>
//         </div>

//         <hr style={{ border: 'none', height: '1px', backgroundColor: '#e2e8f0', marginBottom: '30px' }} />

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', marginBottom: '40px' }}>
//           <div style={{ background: '#4f46e5', color: '#fff', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(79,70,229,0.15)' }}>
//             <h3 style={{ margin: 0, opacity: 0.9, fontSize: '14px', fontWeight: '600' }}>Total Organizations</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold' }}>{companiesList.length}</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Platform Revenue</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold', color: '#0f172a' }}>$14,250</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>System Status</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '22px', fontWeight: 'bold', color: '#10b981' }}>🟢 Healthy / Live</p>
//           </div>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '30px', alignItems: 'start' }}>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Onboard New Enterprise Client</h2>
//             <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <button type="submit" style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>Deploy Console</button>
//             </form>
//             {statusMsg && <p style={{ marginTop: '15px', color: '#4f46e5', fontWeight: 'bold', fontSize: '14px' }}>{statusMsg}</p>}
//           </div>

//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Active Corporate Tenants</h2>
//             {companiesList.length === 0 ? (
//               <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94a3b8' }}>
//                 <p style={{ fontSize: '15px', margin: 0 }}>No active organizations on platform yet.</p>
//               </div>
//             ) : (
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
//                 <thead>
//                   <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', textAlign: 'left' }}>
//                     <th style={{ padding: '12px 10px' }}>Company</th>
//                     <th style={{ padding: '12px 10px' }}>Admin User</th>
//                     <th style={{ padding: '12px 10px' }}>Status</th>
//                     <th style={{ padding: '12px 10px', textAlign: 'center' }}>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {companiesList.map((company) => {
//                     const colors = company.status === "Active" ? { bg: '#dcfce7', text: '#166534' } : company.status === "Trial" ? { bg: '#fef3c7', text: '#b45309' } : { bg: '#fee2e2', text: '#991b1b' };
//                     return (
//                       <tr key={company.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '14px 10px', fontWeight: '600', color: '#0f172a' }}>{company.name}</td>
//                         <td style={{ padding: '14px 10px', color: '#334155' }}>
//                           {company.admin}<br/><span style={{ fontSize: '12px', color: '#94a3b8' }}>{company.email}</span>
//                         </td>
//                         <td style={{ padding: '14px 10px' }}>
//                           <button onClick={() => handleStatusChange(company.id, company.status)} style={{ background: colors.bg, color: colors.text, border: 'none', padding: '5px 12px', borderRadius: '12px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}>
//                             {company.status || "Active"} 🔄
//                           </button>
//                         </td>
//                         <td style={{ padding: '14px 10px', textAlign: 'center' }}>
//                           <button onClick={() => handleDeleteTenant(company.id)} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '18px', cursor: 'pointer' }}>🗑️</button>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 👥 VIEW B: ORDINARY USER DASHBOARD VIEW WITH ROLE-BASED ACTIVE BRAND CONTROLLER */
//   return (
//     <>
//       {/* 🛠️ SETUP BRAND CONFIGURATION MODAL OVERLAY */}
//       {activeDropdown === 'config' && currentUser && (currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
//         <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//           <div style={{ background: '#ffffff', width: '450px', padding: '30px', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
//               <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>⚙️ Custom Portal Configuration</h3>
//               <button onClick={() => setActiveDropdown(null)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#94a3b8', lineHeight: '1' }}>&times;</button>
//             </div>
//             <form onSubmit={handleBrandingSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Company Logo Asset:</label>
//                 <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ fontSize: '13px', width: '100%' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Workspace Title:</label>
//                 <input type="text" value={branding.title} onChange={e => setBranding(prev => ({...prev, title: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Tagline:</label>
//                 <input type="text" value={branding.tagline} onChange={e => setBranding(prev => ({...prev, tagline: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Description:</label>
//                 <textarea value={branding.description} onChange={e => setBranding(prev => ({...prev, description: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', height: '70px', boxSizing: 'border-box', resize: 'none' }} />
//               </div>
//               <button type="submit" style={{ background: '#10b981', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px', fontSize: '14px' }}>Save & Apply Changes</button>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* 📍 BRAND SETUP BOX OVERLAY CONTAINER */}
//       {currentUser && (currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
//         <div 
//           onClick={() => setActiveDropdown('config')}
//           style={{
//             margin: '15px 12px',
//             padding: '10px 12px',
//             borderRadius: '12px',
//             background: '#f8fafc',
//             border: '1px dashed #cbd5e1',
//             cursor: 'pointer',
//             fontFamily: 'Segoe UI, sans-serif',
//             transition: 'all 0.2s ease',
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.background = '#f1f5f9'}
//           onMouseLeave={(e) => e.currentTarget.style.background = '#f8fafc'}
//         >
//           <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//             <img 
//               src={branding.logo} 
//               alt="Logo" 
//               style={{ width: '22px', height: '22px', objectFit: 'contain', borderRadius: '4px' }} 
//             />
//             <div style={{ overflow: 'hidden', flex: 1 }}>
//               <h4 style={{ margin: 0, fontSize: '12px', color: '#1e293b', fontWeight: '600', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
//                 {branding.title}
//               </h4>
//               <p style={{ margin: 0, fontSize: '10px', color: '#64748b', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
//                 {branding.tagline}
//               </p>
//             </div>
//           </div>
//           <div style={{ fontSize: '10px', color: '#4f46e5', fontWeight: '600', textAlign: 'right', marginTop: '6px', borderTop: '1px solid #e2e8f0', paddingTop: '4px' }}>
//             ⚙️ Customize Brand
//           </div>
//         </div>
//       )}

//       {/* REAL DASHBOARD CONTENT WINDOW */}
//       <div className="top-header">
//         <h1>Dashboard</h1>
//         <div className="actions">
//           <button className="btn">Ask AI ↗</button>
//           <button className="btn primary">+ New</button>
//         </div>
//       </div>

//       <div className="stats-grid">
//         <div className="stat-card">
//           <p>Team members</p>
//           <h2>{teamCount}</h2>
//           <span>+{newTeamMembers} this month</span>
//         </div>
//         <div className="stat-card">
//           <p>Open tasks</p>
//           <h2>{openTasksCount}</h2>
//           <span>{dueTodayCount} due today</span>
//         </div>
//         <div className="stat-card">
//           <p>Hiring pipeline</p>
//           <h2>{hiringPipeline.total}</h2>
//           <span>{hiringPipeline.finalRound} in final round</span>
//         </div>
//         <div className="stat-card">
//           <p>Docs sent</p>
//           <h2>{docsSentCount}</h2>
//           <span>this month</span>
//         </div>
//       </div>

//       <div className="mid-grid">
//         <div className="card">
//           <h3>Scheduled Huddles / Meetings</h3>
//           <div className="huddle-list-wrapper">
//             {meetings.length > 0 ? (
//               meetings.map((meet, index) => (
//                 <div className="huddle-item" key={index}>
//                   <div className={`avatar ${index % 2 === 0 ? 'green' : 'orange'}`}>
//                     {meet.title ? meet.title.substring(0, 2).toUpperCase() : "MT"}
//                   </div>
//                   <div className="huddle-info">
//                     <h4>{meet.title}</h4>
//                     <p>🕒 {meet.time} | 📅 {meet.date} ({meet.frequency || "Once"})</p>
//                     {meet.participants && <span className="participants-tag">👥 {meet.participants}</span>}
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="empty-huddles">
//                 <p>No active meetings scheduled today.</p>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="card">
//           <h3>Priority tasks</h3>
//           <div className="tasks-container-list">
//             {tasks.slice(0, 4).map((task) => {
//               const isTaskDone = task.done || task.status === "Done";
//               return (
//                 <div className="task" key={task.id}>
//                   <input type="checkbox" checked={isTaskDone} onChange={() => toggleTask(task.id)} />
//                   <span className={isTaskDone ? "done" : ""}>{task.text}</span>
//                   <span className={`tag ${task.tag ? task.tag.toLowerCase() : "dev"}`}>{task.tag || "Dev"}</span>
//                 </div>
//               );
//             })}
//             {tasks.length === 0 && <p className="empty-txt">No tasks available.</p>}
//           </div>
//         </div>
//       </div>

//       <div className="card table-card">
//         <h3>Recent documents generated</h3>
//         <table className="doc-table">
//           <thead>
//             <tr><th>DOCUMENT</th><th>FOR</th><th>TYPE</th><th>STATUS</th></tr>
//           </thead>
//           <tbody>
//             {generatedDocs.map((doc, i) => (
//               <tr key={i}>
//                 <td>{doc.title}</td>
//                 <td>{doc.recipient}</td>
//                 <td>{doc.type}</td>
//                 <td>
//                   <span className={getStatusClass(doc.status)}>
//                     {doc.status}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </>
//   );
// }








// import { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   // 🎛️ Branding configuration overlay control states
//   const [branding, setBranding] = useState({
//     logo: localStorage.getItem("tenant_logo") || "https://via.placeholder.com/150?text=Upload+Logo",
//     tagline: localStorage.getItem("tenant_tagline") || "Innovating Growth Ecosystems",
//     title: localStorage.getItem("tenant_title") || "LaunchOS Enterprise",
//     description: localStorage.getItem("tenant_description") || "Standard enterprise operations dashboard."
//   });

//   // ─── 👥 NORMAL USER DASHBOARD REAL SYSTEM STATES ───
//   const [teamCount, setTeamCount] = useState(0);
//   const [newTeamMembers, setNewTeamMembers] = useState(2);
//   const [hiringPipeline, setHiringPipeline] = useState({ total: 0, finalRound: 0 });
//   const [docsSentCount, setDocsSentCount] = useState(0);
//   const [tasks, setTasks] = useState([]);
//   const [meetings, setMeetings] = useState([]);
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   // 🔄 1. FETCH & INITIAL LOAD (SUPERADMIN CONSOLE CORE)
//   useEffect(() => {
//     if (currentUser && currentUser.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }

//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       setCompaniesList(initialList);
//     }
//   };

//   // 📥 2. SUPERADMIN ONBOARD HANDLER
//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
    
//     const newTenant = {
//       id: Date.now().toString(),
//       name: companyName,
//       admin: adminName,
//       email: adminEmail,
//       status: "Active"
//     };

//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

//     try {
//       const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
//         companyName,
//         adminName,
//         adminEmail,
//         adminPassword
//       });
//       setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
      
//       const backendTenant = res?.data?.tenant || res?.data?.data;
//       if (backendTenant) {
//         const structuralSync = updatedList.map(item => 
//           item.email === newTenant.email ? { ...item, id: backendTenant._id || backendTenant.id } : item
//         );
//         setCompaniesList(structuralSync);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(structuralSync));
//       }
//     } catch (err) {
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }

//     setCompanyName(''); setAdminName(''); setAdminEmail(''); setAdminPassword('');
//   };

//   // 🔄 3. STATUS TOGGLE SYNC
//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
    
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));

//     try {
//       await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
//     } catch (err) {
//       console.log("Status synced locally.");
//     }
//   };

//   // ❌ 4. DELETE SYNC
//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure you want to delete this tenant?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
    
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));

//     try {
//       await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
//     } catch (err) {
//       console.log("Deleted from local persistent backup.");
//     }
//   };

//   // 📊 REAL TIME APP LAYER COUNTERS AND METRICS ENGINE
//   const fetchLiveMetrics = () => {
//     const userEmail = currentUser?.email || "default_tenant";

//     // 1. Tasks Sync
//     const savedTasks = localStorage.getItem("launchos_tasks");
//     if (savedTasks) {
//       try { setTasks(JSON.parse(savedTasks)); } catch (e) { setTasks([]); }
//     }

//     // 2. Team Count Sync
//     const savedTeam = localStorage.getItem("teamMembers") || localStorage.getItem(`teamMembers_${userEmail}`);
//     if (savedTeam) {
//       try { setTeamCount(JSON.parse(savedTeam).length || 0); } catch (e) { setTeamCount(0); }
//     }

//     // 3. Hiring Pipeline Sync
//     const rawCandidates = localStorage.getItem("candidates") || 
//                           localStorage.getItem("launchos_hiring") || 
//                           localStorage.getItem(`launchos_hiring_${userEmail}`) || 
//                           localStorage.getItem(`candidates_${userEmail}`);
//     if (rawCandidates) {
//       try {
//         const hiringList = JSON.parse(rawCandidates);
//         if (Array.isArray(hiringList)) {
//           const finalRoundCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("final") || txt.includes("offer") || txt.includes("accepted") || txt.includes("hired");
//           }).length;
//           setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount });
//         }
//       } catch (err) { console.error("Hiring parsing error:", err); }
//     }

//     // 4. Documents Sync
//     const globalDocsRaw = localStorage.getItem("launchos_documents");
//     const userDocsRaw = localStorage.getItem(`launchos_documents_${userEmail}`);
    
//     let allParsedDocs = [];
//     if (userDocsRaw) {
//       try { allParsedDocs = [...allParsedDocs, ...JSON.parse(userDocsRaw)]; } catch(e){}
//     }
//     if (globalDocsRaw) {
//       try { allParsedDocs = [...allParsedDocs, ...JSON.parse(globalDocsRaw)]; } catch(e){}
//     }

//     const uniqueDocsMap = new Map();
//     allParsedDocs.forEach(doc => {
//       const key = `${doc.title}_${doc.recipient}`;
//       if (!uniqueDocsMap.has(key)) {
//         uniqueDocsMap.set(key, doc);
//       }
//     });

//     const combinedDocs = Array.from(uniqueDocsMap.values());

//     if (combinedDocs.length > 0) {
//       setGeneratedDocs(combinedDocs);
//     } else {
//       const fallbackDocs = [
//         { title: "Offer Letter", recipient: "Karan Joshi", type: "Hiring", status: "Review" },
//         { title: "Completion Certificate", recipient: "Sneha Rao", type: "Internship", status: "Sent" }
//       ];
//       setGeneratedDocs(fallbackDocs);
//     }

//     const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
//     setDocsSentCount(downloadedDocs + (combinedDocs.length || 2));

//     // 5. Meetings Sync
//     const savedMeets = localStorage.getItem("launchos_meetings");
//     if (savedMeets) {
//       try { setMeetings(JSON.parse(savedMeets)); } catch (e) { setMeetings([]); }
//     } else {
//       setMeetings([]);
//     }
//   };

//   useEffect(() => {
//     fetchLiveMetrics();

//     window.addEventListener("storage", fetchLiveMetrics);
//     window.addEventListener("launchos_data_updated", fetchLiveMetrics);

//     const liveInterval = setInterval(fetchLiveMetrics, 1000);
//     return () => {
//       window.removeEventListener("storage", fetchLiveMetrics);
//       window.removeEventListener("launchos_data_updated", fetchLiveMetrics);
//       clearInterval(liveInterval);
//     };
//   }, [currentUser]);

//   const toggleTask = (id) => {
//     const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done, status: !t.done ? "Done" : "Pending" } : t);
//     setTasks(updated);
//     localStorage.setItem("launchos_tasks", JSON.stringify(updated));
//   };

//   const getStatusClass = (status) => {
//     const s = String(status).toLowerCase();
//     if (s === 'sent' || s === 'success') return 'status success';
//     if (s === 'review') return 'status review';
//     return 'status draft';
//   };

//   const openTasksCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done).length;
//   const dueTodayCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done && t.dueToday).length;

//   const handleLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const base64Data = reader.result;
//         setBranding(prev => ({ ...prev, logo: base64Data }));
//         localStorage.setItem("tenant_logo", base64Data);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleBrandingSave = (e) => {
//     e.preventDefault();
//     localStorage.setItem("tenant_tagline", branding.tagline);
//     localStorage.setItem("tenant_title", branding.title);
//     localStorage.setItem("tenant_description", branding.description);
//     setActiveDropdown(null);
//     alert("✨ Corporate Branding Setup Saved Successfully!");
//   };

//   /* 👑 VIEW A: SUPERADMIN INTERFACE */
//   if (currentUser && currentUser.role === 'superadmin') {
//     return (
//       <div className="main" style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
//           <div>
//             <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: 'bold' }}>Welcome back, Super Admin!</h1>
//             <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>Role: <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>SUPERADMIN</span></p>
//           </div>
//           <button 
//             onClick={logoutUser}
//             style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}
//           >
//             📕 Log Out Master
//           </button>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', marginBottom: '40px' }}>
//           <div style={{ background: '#4f46e5', color: '#fff', padding: '25px', borderRadius: '16px' }}>
//             <h3 style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>Total Organizations</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold' }}>{companiesList.length}</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Platform Revenue</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold', color: '#0f172a' }}>$14,250</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>System Status</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '22px', fontWeight: 'bold', color: '#10b981' }}>🟢 Healthy / Live</p>
//           </div>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', alignItems: 'start' }}>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Onboard New Enterprise Client</h2>
//             <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <button type="submit" style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Deploy Console</button>
//             </form>
//             {statusMsg && <p style={{ marginTop: '15px', color: '#4f46e5', fontWeight: 'bold', fontSize: '14px' }}>{statusMsg}</p>}
//           </div>

//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', overflowX: 'auto' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Active Corporate Tenants</h2>
//             {companiesList.length === 0 ? (
//               <p style={{ fontSize: '15px', color: '#94a3b8' }}>No active organizations on platform yet.</p>
//             ) : (
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
//                 <thead>
//                   <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', textAlign: 'left' }}>
//                     <th style={{ padding: '12px 10px' }}>Company</th>
//                     <th style={{ padding: '12px 10px' }}>Admin</th>
//                     <th style={{ padding: '12px 10px' }}>Status</th>
//                     <th style={{ padding: '12px 10px', textAlign: 'center' }}>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {companiesList.map((company) => {
//                     const colors = company.status === "Active" ? { bg: '#dcfce7', text: '#166534' } : company.status === "Trial" ? { bg: '#fef3c7', text: '#b45309' } : { bg: '#fee2e2', text: '#991b1b' };
//                     return (
//                       <tr key={company.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '12px 10px', fontWeight: '600' }}>{company.name}</td>
//                         <td style={{ padding: '12px 10px' }}>{company.admin}</td>
//                         <td style={{ padding: '12px 10px' }}>
//                           <span onClick={() => handleStatusChange(company.id, company.status)} style={{ cursor: 'pointer', background: colors.bg, color: colors.text, padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
//                             {company.status}
//                           </span>
//                         </td>
//                         <td style={{ padding: '12px 10px', textAlign: 'center' }}>
//                           <button onClick={() => handleDeleteTenant(company.id)} style={{ background: '#fee2e2', color: '#ef4444', border: 'none', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}>
//                             Delete
//                           </button>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 🏢 VIEW B: STANDARD USER / TENANT ADMIN DASHBOARD */
//   return (
//     <div className="main">
//       <div className="top-header">
//         <div>
//           <h1>Welcome back, {currentUser?.name || "Team Admin"}! 👋</h1>
//           <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '14px' }}>
//             {branding.tagline}
//           </p>
//         </div>
//         <div className="actions">
//           <button className="btn" onClick={() => setActiveDropdown(activeDropdown === 'branding' ? null : 'branding')}>
//             🎨 Configure Branding
//           </button>
//         </div>
//       </div>

//       {/* BRANDING CONFIG MODAL */}
//       {activeDropdown === 'branding' && (
//         <div className="modal-overlay">
//           <div className="modal" style={{ width: '400px' }}>
//             <h3 style={{ margin: 0 }}>Branding Setup</h3>
//             <form onSubmit={handleBrandingSave} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
//               <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Company Logo</label>
//               <input type="file" accept="image/*" onChange={handleLogoUpload} />
//               <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Portal Title</label>
//               <input type="text" value={branding.title} onChange={e => setBranding({ ...branding, title: e.target.value })} />
//               <label style={{ fontSize: '12px', fontWeight: 'bold' }}>Tagline</label>
//               <input type="text" value={branding.tagline} onChange={e => setBranding({ ...branding, tagline: e.target.value })} />
//               <div className="modal-actions">
//                 <button type="button" className="btn" onClick={() => setActiveDropdown(null)}>Cancel</button>
//                 <button type="submit" className="btn primary">Save Changes</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* STATS METRIC GRID */}
//       <div className="stats-grid">
//         <div className="stat-card">
//           <p>Total Team Members</p>
//           <h2>{teamCount}</h2>
//           <span>+{newTeamMembers} this month</span>
//         </div>
//         <div className="stat-card">
//           <p>Hiring Pipeline</p>
//           <h2>{hiringPipeline.total}</h2>
//           <span>{hiringPipeline.finalRound} in Final Round</span>
//         </div>
//         <div className="stat-card">
//           <p>Documents Generated</p>
//           <h2>{docsSentCount}</h2>
//           <span>Active & Sent</span>
//         </div>
//         <div className="stat-card">
//           <p>Open Tasks</p>
//           <h2>{openTasksCount}</h2>
//           <span>{dueTodayCount} due today</span>
//         </div>
//       </div>

//       {/* MID DASHBOARD CONTENT GRID */}
//       <div className="mid-grid">
//         {/* TASK MANAGEMENT MODULE */}
//         <div className="card">
//           <h3>Active Action Items</h3>
//           <p>Keep track of team workflows and execution items.</p>
//           <div className="section">
//             {tasks.length === 0 ? (
//               <p style={{ color: '#9ca3af', fontSize: '13px' }}>No active tasks scheduled.</p>
//             ) : (
//               tasks.map(task => (
//                 <div key={task.id || task._id} className="task">
//                   <input 
//                     type="checkbox" 
//                     checked={task.done || task.status === "Done"} 
//                     onChange={() => toggleTask(task.id || task._id)} 
//                   />
//                   <span className={task.done || task.status === "Done" ? "done" : ""}>
//                     {task.text || task.title}
//                   </span>
//                   {task.category && <span className={`tag ${task.category.toLowerCase()}`}>{task.category}</span>}
//                 </div>
//               ))
//             )}
//           </div>
//         </div>

//         {/* MEETINGS MODULE */}
//         <div className="card">
//           <h3>Upcoming Team Huddles</h3>
//           <p>Scheduled syncs and interviews for the week.</p>
//           <div className="section">
//             {meetings.length === 0 ? (
//               <p style={{ color: '#9ca3af', fontSize: '13px' }}>No upcoming meetings found.</p>
//             ) : (
//               meetings.map((m, idx) => (
//                 <div key={m.id || idx} className="huddle-item">
//                   <div className="icon blue">📅</div>
//                   <div>
//                     <h4>{m.title || m.subject}</h4>
//                     <p>{m.time || m.date} • {m.attendees || "Team"}</p>
//                   </div>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//       </div>

//       {/* RECENT DOCUMENTS TABLE SECTION */}
//       <div className="table-card">
//         <table className="doc-table">
//           <thead>
//             <tr>
//               <th>Document Title</th>
//               <th>Recipient</th>
//               <th>Type</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {generatedDocs.slice(0, 5).map((doc, idx) => (
//               <tr key={idx}>
//                 <td style={{ fontWeight: '600' }}>{doc.title}</td>
//                 <td>{doc.recipient}</td>
//                 <td>{doc.type || "General"}</td>
//                 <td>
//                   <span className={getStatusClass(doc.status)}>
//                     {doc.status || "Draft"}
//                   </span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }









// import { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   // 🎛️ Branding configuration overlay control states
//   const [branding, setBranding] = useState({
//     logo: localStorage.getItem("tenant_logo") || "https://via.placeholder.com/150?text=Upload+Logo",
//     tagline: localStorage.getItem("tenant_tagline") || "Innovating Growth Ecosystems",
//     title: localStorage.getItem("tenant_title") || "LaunchOS Enterprise",
//     description: localStorage.getItem("tenant_description") || "Standard enterprise operations dashboard."
//   });

//   // ─── 👥 NORMAL USER DASHBOARD REAL SYSTEM STATES ───
//   const [teamCount, setTeamCount] = useState(0);
//   const [newTeamMembers, setNewTeamMembers] = useState(2);
//   const [hiringPipeline, setHiringPipeline] = useState({ total: 0, finalRound: 0 });
//   const [docsSentCount, setDocsSentCount] = useState(0);
//   const [tasks, setTasks] = useState([]);
//   const [meetings, setMeetings] = useState([]);
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   // 🔄 1. FETCH & INITIAL LOAD (SUPERADMIN CONSOLE CORE)
//   useEffect(() => {
//     if (currentUser && currentUser.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }

//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       console.log("Backend offline or error. Loading persistent local backup list.");
//       setCompaniesList(initialList);
//     }
//   };

//   // 📥 2. SUPERADMIN ONBOARD HANDLER
//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
    
//     const newTenant = {
//       id: Date.now().toString(),
//       name: companyName,
//       admin: adminName,
//       email: adminEmail,
//       status: "Active"
//     };

//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

//     try {
//       const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
//         companyName,
//         adminName,
//         adminEmail,
//         adminPassword
//       });
//       setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
      
//       const backendTenant = res?.data?.tenant || res?.data?.data;
//       if (backendTenant) {
//         const structuralSync = updatedList.map(item => 
//           item.email === newTenant.email ? { ...item, id: backendTenant._id || backendTenant.id } : item
//         );
//         setCompaniesList(structuralSync);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(structuralSync));
//       }
//     } catch (err) {
//       console.error("Backend failed to write to DB:", err);
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }

//     setCompanyName(''); setAdminName(''); setAdminEmail(''); setAdminPassword('');
//   };

//   // 🔄 3. STATUS TOGGLE SYNC
//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
    
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));

//     try {
//       await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
//     } catch (err) {
//       console.log("Status synced locally in background.");
//     }
//   };

//   // ❌ 4. DELETE SYNC
//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure you want to delete this tenant?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
    
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));

//     try {
//       await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
//     } catch (err) {
//       console.log("Deleted from local persistent backup layer.");
//     }
//   };

//   // 📊 REAL TIME APP LAYER COUNTERS AND METRICS ENGINE
//   const fetchLiveMetrics = () => {
//     const userEmail = currentUser?.email || "default_tenant";

//     // 1. Tasks Sync
//     const savedTasks = localStorage.getItem("launchos_tasks");
//     if (savedTasks) {
//       try { setTasks(JSON.parse(savedTasks)); } catch (e) { setTasks([]); }
//     }

//     // 2. Team Count Sync
//     const savedTeam = localStorage.getItem("teamMembers") || localStorage.getItem(`teamMembers_${userEmail}`);
//     if (savedTeam) {
//       try { setTeamCount(JSON.parse(savedTeam).length || 0); } catch (e) { setTeamCount(0); }
//     }

//     // 3. Hiring Pipeline Sync
//     const rawCandidates = localStorage.getItem("candidates") || 
//                           localStorage.getItem("launchos_hiring") || 
//                           localStorage.getItem(`launchos_hiring_${userEmail}`) || 
//                           localStorage.getItem(`candidates_${userEmail}`);
//     if (rawCandidates) {
//       try {
//         const hiringList = JSON.parse(rawCandidates);
//         if (Array.isArray(hiringList)) {
//           const finalRoundCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("final") || txt.includes("offer") || txt.includes("accepted") || txt.includes("hired");
//           }).length;
//           setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount });
//         }
//       } catch (err) { console.error("Hiring parsing error:", err); }
//     }

//     // 4. Documents Sync
//     const globalDocsRaw = localStorage.getItem("launchos_documents");
//     const userDocsRaw = localStorage.getItem(`launchos_documents_${userEmail}`);
    
//     let allParsedDocs = [];

//     if (userDocsRaw) {
//       try { allParsedDocs = [...allParsedDocs, ...JSON.parse(userDocsRaw)]; } catch(e){}
//     }
//     if (globalDocsRaw) {
//       try { allParsedDocs = [...allParsedDocs, ...JSON.parse(globalDocsRaw)]; } catch(e){}
//     }

//     const uniqueDocsMap = new Map();
//     allParsedDocs.forEach(doc => {
//       const key = `${doc.title}_${doc.recipient}`;
//       if (!uniqueDocsMap.has(key)) {
//         uniqueDocsMap.set(key, doc);
//       }
//     });

//     const combinedDocs = Array.from(uniqueDocsMap.values());

//     if (combinedDocs.length > 0) {
//       setGeneratedDocs(combinedDocs);
//     } else {
//       const fallbackDocs = [
//         { title: "Offer Letter", recipient: "Karan Joshi", type: "Hiring", status: "Review" },
//         { title: "Completion Certificate", recipient: "Sneha Rao", type: "Internship", status: "Sent" }
//       ];
//       setGeneratedDocs(fallbackDocs);
//     }

//     const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
//     setDocsSentCount(downloadedDocs + (combinedDocs.length || 2));

//     // 5. Meetings Sync
//     const savedMeets = localStorage.getItem("launchos_meetings");
//     if (savedMeets) {
//       try { setMeetings(JSON.parse(savedMeets)); } catch (e) { setMeetings([]); }
//     } else {
//       setMeetings([]);
//     }
//   };

//   useEffect(() => {
//     fetchLiveMetrics();

//     window.addEventListener("storage", fetchLiveMetrics);
//     window.addEventListener("launchos_data_updated", fetchLiveMetrics);

//     const liveInterval = setInterval(fetchLiveMetrics, 1000);
//     return () => {
//       window.removeEventListener("storage", fetchLiveMetrics);
//       window.removeEventListener("launchos_data_updated", fetchLiveMetrics);
//       clearInterval(liveInterval);
//     };
//   }, [currentUser]);

//   const toggleTask = (id) => {
//     const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done, status: !t.done ? "Done" : "Pending" } : t);
//     setTasks(updated);
//     localStorage.setItem("launchos_tasks", JSON.stringify(updated));
//   };

//   const getStatusClass = (status) => {
//     const s = String(status).toLowerCase();
//     if (s === 'sent' || s === 'success') return 'status success';
//     if (s === 'review') return 'status review';
//     return 'status draft';
//   };

//   const openTasksCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done).length;
//   const dueTodayCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done && t.dueToday).length;

//   const handleLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const base64Data = reader.result;
//         setBranding(prev => ({ ...prev, logo: base64Data }));
//         localStorage.setItem("tenant_logo", base64Data);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleBrandingSave = (e) => {
//     e.preventDefault();
//     localStorage.setItem("tenant_tagline", branding.tagline);
//     localStorage.setItem("tenant_title", branding.title);
//     localStorage.setItem("tenant_description", branding.description);
//     setActiveDropdown(null);
//     alert("✨ Corporate Branding Setup Saved Successfully!");
//   };

//   /* 👑 VIEW A: SUPERADMIN INTERFACE */
//   if (currentUser && currentUser.role === 'superadmin') {
//     return (
//       <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif', color: '#333' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
//           <div>
//             <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: 'bold' }}>Welcome back, Super Admin!</h1>
//             <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>Role: <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>SUPERADMIN</span></p>
//           </div>
//           <button 
//             onClick={logoutUser}
//             style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 2px 4px rgba(239,68,68,0.2)' }}
//           >
//             📕 Log Out Master
//           </button>
//         </div>

//         <hr style={{ border: 'none', height: '1px', backgroundColor: '#e2e8f0', marginBottom: '30px' }} />

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', marginBottom: '40px' }}>
//           <div style={{ background: '#4f46e5', color: '#fff', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(79,70,229,0.15)' }}>
//             <h3 style={{ margin: 0, opacity: 0.9, fontSize: '14px', fontWeight: '600' }}>Total Organizations</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold' }}>{companiesList.length}</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Platform Revenue</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold', color: '#0f172a' }}>$14,250</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>System Status</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '22px', fontWeight: 'bold', color: '#10b981' }}>🟢 Healthy / Live</p>
//           </div>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '30px', alignItems: 'start' }}>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Onboard New Enterprise Client</h2>
//             <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <button type="submit" style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>Deploy Console</button>
//             </form>
//             {statusMsg && <p style={{ marginTop: '15px', color: '#4f46e5', fontWeight: 'bold', fontSize: '14px' }}>{statusMsg}</p>}
//           </div>

//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Active Corporate Tenants</h2>
//             {companiesList.length === 0 ? (
//               <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94a3b8' }}>
//                 <p style={{ fontSize: '15px', margin: 0 }}>No active organizations on platform yet.</p>
//               </div>
//             ) : (
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
//                 <thead>
//                   <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', textAlign: 'left' }}>
//                     <th style={{ padding: '12px 10px' }}>Company</th>
//                     <th style={{ padding: '12px 10px' }}>Admin User</th>
//                     <th style={{ padding: '12px 10px' }}>Status</th>
//                     <th style={{ padding: '12px 10px', textAlign: 'center' }}>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {companiesList.map((company) => {
//                     const colors = company.status === "Active" ? { bg: '#dcfce7', text: '#166534' } : company.status === "Trial" ? { bg: '#fef3c7', text: '#b45309' } : { bg: '#fee2e2', text: '#991b1b' };
//                     return (
//                       <tr key={company.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '14px 10px', fontWeight: '600', color: '#0f172a' }}>{company.name}</td>
//                         <td style={{ padding: '14px 10px', color: '#334155' }}>
//                           {company.admin}<br/><span style={{ fontSize: '12px', color: '#94a3b8' }}>{company.email}</span>
//                         </td>
//                         <td style={{ padding: '14px 10px' }}>
//                           <button onClick={() => handleStatusChange(company.id, company.status)} style={{ background: colors.bg, color: colors.text, border: 'none', padding: '5px 12px', borderRadius: '12px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}>
//                             {company.status || "Active"} 🔄
//                           </button>
//                         </td>
//                         <td style={{ padding: '14px 10px', textAlign: 'center' }}>
//                           <button onClick={() => handleDeleteTenant(company.id)} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '18px', cursor: 'pointer' }}>🗑️</button>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 👥 VIEW B: ORDINARY USER DASHBOARD VIEW */
//   return (
//     <>
//       {/* 🛠️ SETUP BRAND CONFIGURATION MODAL OVERLAY */}
//       {activeDropdown === 'config' && currentUser && (currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
//         <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//           <div style={{ background: '#ffffff', width: '450px', padding: '30px', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
//               <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>⚙️ Custom Portal Configuration</h3>
//               <button onClick={() => setActiveDropdown(null)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#94a3b8', lineHeight: '1' }}>&times;</button>
//             </div>
//             <form onSubmit={handleBrandingSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Company Logo Asset:</label>
//                 <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ fontSize: '13px', width: '100%' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Workspace Title:</label>
//                 <input type="text" value={branding.title} onChange={e => setBranding(prev => ({...prev, title: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Tagline:</label>
//                 <input type="text" value={branding.tagline} onChange={e => setBranding(prev => ({...prev, tagline: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Description:</label>
//                 <textarea value={branding.description} onChange={e => setBranding(prev => ({...prev, description: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', height: '70px', boxSizing: 'border-box', resize: 'none' }} />
//               </div>
//               <button type="submit" style={{ background: '#10b981', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px', fontSize: '14px' }}>Save & Apply Changes</button>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* 📍 BRAND SETUP BOX OVERLAY CONTAINER */}
//       {currentUser && (currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
//         <div 
//           onClick={() => setActiveDropdown('config')}
//           style={{
//             margin: '15px 12px',
//             padding: '10px 12px',
//             borderRadius: '12px',
//             background: '#f8fafc',
//             border: '1px dashed #cbd5e1',
//             cursor: 'pointer',
//             fontFamily: 'Segoe UI, sans-serif',
//             transition: 'all 0.2s ease',
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.background = '#f1f5f9'}
//           onMouseLeave={(e) => e.currentTarget.style.background = '#f8fafc'}
//         >
//           <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//             <img 
//               src={branding.logo} 
//               alt="Logo" 
//               style={{ width: '22px', height: '22px', objectFit: 'contain', borderRadius: '4px' }} 
//             />
//             <div style={{ overflow: 'hidden', flex: 1 }}>
//               <h4 style={{ margin: 0, fontSize: '12px', color: '#1e293b', fontWeight: '600', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
//                 {branding.title}
//               </h4>
//               <p style={{ margin: 0, fontSize: '10px', color: '#64748b', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
//                 {branding.tagline}
//               </p>
//             </div>
//           </div>
//           <div style={{ fontSize: '10px', color: '#4f46e5', fontWeight: '600', textAlign: 'right', marginTop: '6px', borderTop: '1px solid #e2e8f0', paddingTop: '4px' }}>
//             ⚙️ Customize Brand
//           </div>
//         </div>
//       )}

//       {/* REAL DASHBOARD CONTENT WINDOW */}
//       <div className="top-header">
//         <h1>Dashboard</h1>
//         <div className="actions">
//           <button className="btn">Ask AI ↗</button>
//           <button className="btn primary">+ New</button>
//         </div>
//       </div>

//       <div className="stats-grid">
//         <div className="stat-card">
//           <p>Team members</p>
//           <h2>{teamCount}</h2>
//           <span>+{newTeamMembers} this month</span>
//         </div>
//         <div className="stat-card">
//           <p>Open tasks</p>
//           <h2>{openTasksCount}</h2>
//           <span>{dueTodayCount} due today</span>
//         </div>
//         <div className="stat-card">
//           <p>Hiring pipeline</p>
//           <h2>{hiringPipeline.total}</h2>
//           <span>{hiringPipeline.finalRound} in final round</span>
//         </div>
//         <div className="stat-card">
//           <p>Docs sent</p>
//           <h2>{docsSentCount}</h2>
//           <span>this month</span>
//         </div>
//       </div>

//       <div className="mid-grid">
//         <div className="card">
//           <h3>Scheduled Huddles / Meetings</h3>
//           <div className="huddle-list-wrapper">
//             {meetings.length > 0 ? (
//               meetings.map((meet, index) => (
//                 <div className="huddle-item" key={index}>
//                   <div className={`avatar ${index % 2 === 0 ? 'green' : 'orange'}`}>
//                     {meet.title ? meet.title.substring(0, 2).toUpperCase() : "MT"}
//                   </div>
//                   <div className="huddle-info">
//                     <h4>{meet.title}</h4>
//                     <p>🕒 {meet.time} | 📅 {meet.date} ({meet.frequency || "Once"})</p>
//                     {meet.participants && <span className="participants-tag">👥 {meet.participants}</span>}
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="empty-huddles">
//                 <p>No active meetings scheduled today.</p>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="card">
//           <h3>Priority tasks</h3>
//           <div className="tasks-container-list">
//             {tasks.slice(0, 4).map((task) => {
//               const isTaskDone = task.done || task.status === "Done";
//               return (
//                 <div className="task" key={task.id}>
//                   <input type="checkbox" checked={isTaskDone} onChange={() => toggleTask(task.id)} />
//                   <span className={isTaskDone ? "done" : ""}>{task.text}</span>
//                   <span className={`tag ${task.tag ? task.tag.toLowerCase() : "dev"}`}>{task.tag || "Dev"}</span>
//                 </div>
//               );
//             })}
//             {tasks.length === 0 && <p className="empty-txt">No tasks available.</p>}
//           </div>
//         </div>
//       </div>

//       <div className="card table-card">
//         <h3>Recent documents generated</h3>
//         <div className="table-responsive">
//           <table className="doc-table">
//             <thead>
//               <tr>
//                 <th>DOCUMENT</th>
//                 <th>FOR</th>
//                 <th>TYPE</th>
//                 <th>STATUS</th>
//               </tr>
//             </thead>
//             <tbody>
//               {generatedDocs.map((doc, i) => (
//                 <tr key={i}>
//                   <td>{doc.title}</td>
//                   <td>{doc.recipient}</td>
//                   <td>{doc.type}</td>
//                   <td>
//                     <span className={getStatusClass(doc.status)}>
//                       {doc.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </>
//   );
// }


// import { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   // 🎛️ Branding configuration overlay control states
//   const [branding, setBranding] = useState({
//     logo: localStorage.getItem("tenant_logo") || "https://via.placeholder.com/150?text=Upload+Logo",
//     tagline: localStorage.getItem("tenant_tagline") || "Innovating Growth Ecosystems",
//     title: localStorage.getItem("tenant_title") || "LaunchOS Enterprise",
//     description: localStorage.getItem("tenant_description") || "Standard enterprise operations dashboard."
//   });

//   // ─── 👥 NORMAL USER DASHBOARD REAL SYSTEM STATES ───
//   const [teamCount, setTeamCount] = useState(0);
//   const [newTeamMembers, setNewTeamMembers] = useState(2);
//   const [hiringPipeline, setHiringPipeline] = useState({ total: 0, finalRound: 0 });
//   const [docsSentCount, setDocsSentCount] = useState(0);
//   const [tasks, setTasks] = useState([]);
//   const [meetings, setMeetings] = useState([]);
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   // 🔄 1. FETCH & INITIAL LOAD (SUPERADMIN CONSOLE CORE)
//   useEffect(() => {
//     if (currentUser && currentUser.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }

//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       console.log("Backend offline or error. Loading persistent local backup list.");
//       setCompaniesList(initialList);
//     }
//   };

//   // 📥 2. SUPERADMIN ONBOARD HANDLER
//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
    
//     const newTenant = {
//       id: Date.now().toString(),
//       name: companyName,
//       admin: adminName,
//       email: adminEmail,
//       status: "Active"
//     };

//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

//     try {
//       const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
//         companyName,
//         adminName,
//         adminEmail,
//         adminPassword
//       });
//       setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
      
//       const backendTenant = res?.data?.tenant || res?.data?.data;
//       if (backendTenant) {
//         const structuralSync = updatedList.map(item => 
//           item.email === newTenant.email ? { ...item, id: backendTenant._id || backendTenant.id } : item
//         );
//         setCompaniesList(structuralSync);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(structuralSync));
//       }
//     } catch (err) {
//       console.error("Backend failed to write to DB:", err);
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }

//     setCompanyName(''); setAdminName(''); setAdminEmail(''); setAdminPassword('');
//   };

//   // 🔄 3. STATUS TOGGLE SYNC
//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
    
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));

//     try {
//       await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
//     } catch (err) {
//       console.log("Status synced locally in background.");
//     }
//   };

//   // ❌ 4. DELETE SYNC
//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure you want to delete this tenant?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
    
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));

//     try {
//       await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
//     } catch (err) {
//       console.log("Deleted from local persistent backup layer.");
//     }
//   };

//   // 📊 REAL TIME APP LAYER COUNTERS AND METRICS ENGINE
//   const fetchLiveMetrics = () => {
//     const userEmail = currentUser?.email || "default_tenant";

//     // 1. Tasks Sync
//     const savedTasks = localStorage.getItem("launchos_tasks");
//     if (savedTasks) {
//       try { setTasks(JSON.parse(savedTasks)); } catch (e) { setTasks([]); }
//     }

//     // 2. Team Count Sync
//     const savedTeam = localStorage.getItem("teamMembers") || localStorage.getItem(`teamMembers_${userEmail}`);
//     if (savedTeam) {
//       try { setTeamCount(JSON.parse(savedTeam).length || 0); } catch (e) { setTeamCount(0); }
//     }

//     // 3. Hiring Pipeline Sync
//     const rawCandidates = localStorage.getItem("candidates") || 
//                           localStorage.getItem("launchos_hiring") || 
//                           localStorage.getItem(`launchos_hiring_${userEmail}`) || 
//                           localStorage.getItem(`candidates_${userEmail}`);
//     if (rawCandidates) {
//       try {
//         const hiringList = JSON.parse(rawCandidates);
//         if (Array.isArray(hiringList)) {
//           const finalRoundCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("final") || txt.includes("offer") || txt.includes("accepted") || txt.includes("hired");
//           }).length;
//           setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount });
//         }
//       } catch (err) { console.error("Hiring parsing error:", err); }
//     }

//     // 4. Documents Sync
//     const globalDocsRaw = localStorage.getItem("launchos_documents");
//     const userDocsRaw = localStorage.getItem(`launchos_documents_${userEmail}`);
    
//     let allParsedDocs = [];

//     if (userDocsRaw) {
//       try { allParsedDocs = [...allParsedDocs, ...JSON.parse(userDocsRaw)]; } catch(e){}
//     }
//     if (globalDocsRaw) {
//       try { allParsedDocs = [...allParsedDocs, ...JSON.parse(globalDocsRaw)]; } catch(e){}
//     }

//     const uniqueDocsMap = new Map();
//     allParsedDocs.forEach(doc => {
//       const key = `${doc.title}_${doc.recipient}`;
//       if (!uniqueDocsMap.has(key)) {
//         uniqueDocsMap.set(key, doc);
//       }
//     });

//     const combinedDocs = Array.from(uniqueDocsMap.values());

//     if (combinedDocs.length > 0) {
//       setGeneratedDocs(combinedDocs);
//     } else {
//       const fallbackDocs = [
//         { title: "Offer Letter", recipient: "Karan Joshi", type: "Hiring", status: "Review" },
//         { title: "Completion Certificate", recipient: "Sneha Rao", type: "Internship", status: "Sent" }
//       ];
//       setGeneratedDocs(fallbackDocs);
//     }

//     const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
//     setDocsSentCount(downloadedDocs + (combinedDocs.length || 2));

//     // 5. Meetings Sync
//     const savedMeets = localStorage.getItem("launchos_meetings");
//     if (savedMeets) {
//       try { setMeetings(JSON.parse(savedMeets)); } catch (e) { setMeetings([]); }
//     } else {
//       setMeetings([]);
//     }
//   };

//   useEffect(() => {
//     fetchLiveMetrics();

//     window.addEventListener("storage", fetchLiveMetrics);
//     window.addEventListener("launchos_data_updated", fetchLiveMetrics);

//     const liveInterval = setInterval(fetchLiveMetrics, 1000);
//     return () => {
//       window.removeEventListener("storage", fetchLiveMetrics);
//       window.removeEventListener("launchos_data_updated", fetchLiveMetrics);
//       clearInterval(liveInterval);
//     };
//   }, [currentUser]);

//   const toggleTask = (id) => {
//     const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done, status: !t.done ? "Done" : "Pending" } : t);
//     setTasks(updated);
//     localStorage.setItem("launchos_tasks", JSON.stringify(updated));
//   };

//   const getStatusClass = (status) => {
//     const s = String(status).toLowerCase();
//     if (s === 'sent' || s === 'success') return 'status success';
//     if (s === 'review') return 'status review';
//     return 'status draft';
//   };

//   const openTasksCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done).length;
//   const dueTodayCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done && t.dueToday).length;

//   const handleLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const base64Data = reader.result;
//         setBranding(prev => ({ ...prev, logo: base64Data }));
//         localStorage.setItem("tenant_logo", base64Data);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleBrandingSave = (e) => {
//     e.preventDefault();
//     localStorage.setItem("tenant_tagline", branding.tagline);
//     localStorage.setItem("tenant_title", branding.title);
//     localStorage.setItem("tenant_description", branding.description);
//     setActiveDropdown(null);
//     alert("✨ Corporate Branding Setup Saved Successfully!");
//   };

//   /* 👑 VIEW A: SUPERADMIN INTERFACE */
//   if (currentUser && currentUser.role === 'superadmin') {
//     return (
//       <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif', color: '#333' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
//           <div>
//             <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: 'bold' }}>Welcome back, Super Admin!</h1>
//             <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>Role: <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>SUPERADMIN</span></p>
//           </div>
//           <button 
//             onClick={logoutUser}
//             style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 2px 4px rgba(239,68,68,0.2)' }}
//           >
//             📕 Log Out Master
//           </button>
//         </div>

//         <hr style={{ border: 'none', height: '1px', backgroundColor: '#e2e8f0', marginBottom: '30px' }} />

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', marginBottom: '40px' }}>
//           <div style={{ background: '#4f46e5', color: '#fff', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(79,70,229,0.15)' }}>
//             <h3 style={{ margin: 0, opacity: 0.9, fontSize: '14px', fontWeight: '600' }}>Total Organizations</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold' }}>{companiesList.length}</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Platform Revenue</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold', color: '#0f172a' }}>$14,250</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>System Status</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '22px', fontWeight: 'bold', color: '#10b981' }}>🟢 Healthy / Live</p>
//           </div>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '30px', alignItems: 'start' }}>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Onboard New Enterprise Client</h2>
//             <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <button type="submit" style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>Deploy Console</button>
//             </form>
//             {statusMsg && <p style={{ marginTop: '15px', color: '#4f46e5', fontWeight: 'bold', fontSize: '14px' }}>{statusMsg}</p>}
//           </div>

//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Active Corporate Tenants</h2>
//             {companiesList.length === 0 ? (
//               <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94a3b8' }}>
//                 <p style={{ fontSize: '15px', margin: 0 }}>No active organizations on platform yet.</p>
//               </div>
//             ) : (
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
//                 <thead>
//                   <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', textAlign: 'left' }}>
//                     <th style={{ padding: '12px 10px' }}>Company</th>
//                     <th style={{ padding: '12px 10px' }}>Admin User</th>
//                     <th style={{ padding: '12px 10px' }}>Status</th>
//                     <th style={{ padding: '12px 10px', textAlign: 'center' }}>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {companiesList.map((company) => {
//                     const colors = company.status === "Active" ? { bg: '#dcfce7', text: '#166534' } : company.status === "Trial" ? { bg: '#fef3c7', text: '#b45309' } : { bg: '#fee2e2', text: '#991b1b' };
//                     return (
//                       <tr key={company.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '14px 10px', fontWeight: '600', color: '#0f172a' }}>{company.name}</td>
//                         <td style={{ padding: '14px 10px', color: '#334155' }}>
//                           {company.admin}<br/><span style={{ fontSize: '12px', color: '#94a3b8' }}>{company.email}</span>
//                         </td>
//                         <td style={{ padding: '14px 10px' }}>
//                           <button onClick={() => handleStatusChange(company.id, company.status)} style={{ background: colors.bg, color: colors.text, border: 'none', padding: '5px 12px', borderRadius: '12px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}>
//                             {company.status || "Active"} 🔄
//                           </button>
//                         </td>
//                         <td style={{ padding: '14px 10px', textAlign: 'center' }}>
//                           <button onClick={() => handleDeleteTenant(company.id)} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '18px', cursor: 'pointer' }}>🗑️</button>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 👥 VIEW B: ORDINARY USER DASHBOARD VIEW */
//   return (
//     <>
//       {/* 🛠️ SETUP BRAND CONFIGURATION MODAL OVERLAY */}
//       {activeDropdown === 'config' && currentUser && (currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
//         <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//           <div style={{ background: '#ffffff', width: '450px', padding: '30px', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
//               <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>⚙️ Custom Portal Configuration</h3>
//               <button onClick={() => setActiveDropdown(null)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#94a3b8', lineHeight: '1' }}>&times;</button>
//             </div>
//             <form onSubmit={handleBrandingSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Company Logo Asset:</label>
//                 <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ fontSize: '13px', width: '100%' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Workspace Title:</label>
//                 <input type="text" value={branding.title} onChange={e => setBranding(prev => ({...prev, title: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Tagline:</label>
//                 <input type="text" value={branding.tagline} onChange={e => setBranding(prev => ({...prev, tagline: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Description:</label>
//                 <textarea value={branding.description} onChange={e => setBranding(prev => ({...prev, description: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', height: '70px', boxSizing: 'border-box', resize: 'none' }} />
//               </div>
//               <button type="submit" style={{ background: '#10b981', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px', fontSize: '14px' }}>Save & Apply Changes</button>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* 📍 BRAND SETUP BOX OVERLAY CONTAINER */}
//       {currentUser && (currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
//         <div 
//           onClick={() => setActiveDropdown('config')}
//           style={{
//             margin: '15px 12px',
//             padding: '10px 12px',
//             borderRadius: '12px',
//             background: '#f8fafc',
//             border: '1px dashed #cbd5e1',
//             cursor: 'pointer',
//             fontFamily: 'Segoe UI, sans-serif',
//             transition: 'all 0.2s ease',
//           }}
//           onMouseEnter={(e) => e.currentTarget.style.background = '#f1f5f9'}
//           onMouseLeave={(e) => e.currentTarget.style.background = '#f8fafc'}
//         >
//           <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
//             <img 
//               src={branding.logo} 
//               alt="Logo" 
//               style={{ width: '22px', height: '22px', objectFit: 'contain', borderRadius: '4px' }} 
//             />
//             <div style={{ overflow: 'hidden', flex: 1 }}>
//               <h4 style={{ margin: 0, fontSize: '12px', color: '#1e293b', fontWeight: '600', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
//                 {branding.title}
//               </h4>
//               <p style={{ margin: 0, fontSize: '10px', color: '#64748b', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
//                 {branding.tagline}
//               </p>
//             </div>
//           </div>
//           <div style={{ fontSize: '10px', color: '#4f46e5', fontWeight: '600', textAlign: 'right', marginTop: '6px', borderTop: '1px solid #e2e8f0', paddingTop: '4px' }}>
//             ⚙️ Customize Brand
//           </div>
//         </div>
//       )}

//       {/* REAL DASHBOARD CONTENT WINDOW */}
//       <div className="top-header">
//         <h1>Dashboard</h1>
//         <div className="actions">
//           <button className="btn">Ask AI ↗</button>
//           <button className="btn primary">+ New</button>
//         </div>
//       </div>

//       <div className="stats-grid">
//         <div className="stat-card">
//           <p>Team members</p>
//           <h2>{teamCount}</h2>
//           <span>+{newTeamMembers} this month</span>
//         </div>
//         <div className="stat-card">
//           <p>Open tasks</p>
//           <h2>{openTasksCount}</h2>
//           <span>{dueTodayCount} due today</span>
//         </div>
//         <div className="stat-card">
//           <p>Hiring pipeline</p>
//           <h2>{hiringPipeline.total}</h2>
//           <span>{hiringPipeline.finalRound} in final round</span>
//         </div>
//         <div className="stat-card">
//           <p>Docs sent</p>
//           <h2>{docsSentCount}</h2>
//           <span>this month</span>
//         </div>
//       </div>

//       <div className="mid-grid">
//         <div className="card">
//           <h3>Scheduled Huddles / Meetings</h3>
//           <div className="huddle-list-wrapper">
//             {meetings.length > 0 ? (
//               meetings.map((meet, index) => (
//                 <div className="huddle-item" key={index}>
//                   <div className={`avatar ${index % 2 === 0 ? 'green' : 'orange'}`}>
//                     {meet.title ? meet.title.substring(0, 2).toUpperCase() : "MT"}
//                   </div>
//                   <div className="huddle-info">
//                     <h4>{meet.title}</h4>
//                     <p>🕒 {meet.time} | 📅 {meet.date} ({meet.frequency || "Once"})</p>
//                     {meet.participants && <span className="participants-tag">👥 {meet.participants}</span>}
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="empty-huddles">
//                 <p>No active meetings scheduled today.</p>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="card">
//           <h3>Priority tasks</h3>
//           <div className="tasks-container-list">
//             {tasks.slice(0, 4).map((task) => {
//               const isTaskDone = task.done || task.status === "Done";
//               return (
//                 <div className="task" key={task.id}>
//                   <input type="checkbox" checked={isTaskDone} onChange={() => toggleTask(task.id)} />
//                   <span className={isTaskDone ? "done" : ""}>{task.text}</span>
//                   <span className={`tag ${task.tag ? task.tag.toLowerCase() : "dev"}`}>{task.tag || "Dev"}</span>
//                 </div>
//               );
//             })}
//             {tasks.length === 0 && <p className="empty-txt">No tasks available.</p>}
//           </div>
//         </div>
//       </div>

//       {/* 📄 UPDATED TABLE WITH DATA-LABELS FOR MOBILE CARDS */}
//       <div className="card table-card">
//         <h3>Recent documents generated</h3>
//         <div className="table-responsive">
//           <table className="doc-table">
//             <thead>
//               <tr>
//                 <th>DOCUMENT</th>
//                 <th>FOR</th>
//                 <th>TYPE</th>
//                 <th>STATUS</th>
//               </tr>
//             </thead>
//             <tbody>
//               {generatedDocs.map((doc, i) => (
//                 <tr key={i}>
//                   <td className="doc-title" data-label="DOCUMENT">{doc.title}</td>
//                   <td data-label="FOR">{doc.recipient}</td>
//                   <td data-label="TYPE">{doc.type}</td>
//                   <td data-label="STATUS">
//                     <span className={getStatusClass(doc.status)}>
//                       {doc.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </>
//   );
// }





// import { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   // 🎛️ Branding configuration overlay control states
//   const [branding, setBranding] = useState({
//     logo: localStorage.getItem("tenant_logo") || "https://via.placeholder.com/150?text=Upload+Logo",
//     tagline: localStorage.getItem("tenant_tagline") || "Innovating Growth Ecosystems",
//     title: localStorage.getItem("tenant_title") || "LaunchOS Enterprise",
//     description: localStorage.getItem("tenant_description") || "Standard enterprise operations dashboard."
//   });

//   // ─── 👥 NORMAL USER DASHBOARD REAL SYSTEM STATES ───
//   const [teamCount, setTeamCount] = useState(0);
//   const [newTeamMembers, setNewTeamMembers] = useState(2);
//   const [hiringPipeline, setHiringPipeline] = useState({ total: 0, finalRound: 0 });
//   const [docsSentCount, setDocsSentCount] = useState(0);
//   const [tasks, setTasks] = useState([]);
//   const [meetings, setMeetings] = useState([]);
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   // 🔄 1. FETCH & INITIAL LOAD (SUPERADMIN CONSOLE CORE)
//   useEffect(() => {
//     if (currentUser && currentUser.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }

//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       console.log("Backend offline or error. Loading persistent local backup list.");
//       setCompaniesList(initialList);
//     }
//   };

//   // 📥 2. SUPERADMIN ONBOARD HANDLER
//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
    
//     const newTenant = {
//       id: Date.now().toString(),
//       name: companyName,
//       admin: adminName,
//       email: adminEmail,
//       status: "Active"
//     };

//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

//     try {
//       const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
//         companyName,
//         adminName,
//         adminEmail,
//         adminPassword
//       });
//       setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
      
//       const backendTenant = res?.data?.tenant || res?.data?.data;
//       if (backendTenant) {
//         const structuralSync = updatedList.map(item => 
//           item.email === newTenant.email ? { ...item, id: backendTenant._id || backendTenant.id } : item
//         );
//         setCompaniesList(structuralSync);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(structuralSync));
//       }
//     } catch (err) {
//       console.error("Backend failed to write to DB:", err);
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }

//     setCompanyName(''); setAdminName(''); setAdminEmail(''); setAdminPassword('');
//   };

//   // 🔄 3. STATUS TOGGLE SYNC
//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
    
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));

//     try {
//       await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
//     } catch (err) {
//       console.log("Status synced locally in background.");
//     }
//   };

//   // ❌ 4. DELETE SYNC
//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure you want to delete this tenant?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
    
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));

//     try {
//       await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
//     } catch (err) {
//       console.log("Deleted from local persistent backup layer.");
//     }
//   };

//   // 📊 REAL TIME APP LAYER COUNTERS AND METRICS ENGINE
//   const fetchLiveMetrics = () => {
//     const userEmail = currentUser?.email || "default_tenant";

//     // 1. Tasks Sync
//     const savedTasks = localStorage.getItem("launchos_tasks");
//     if (savedTasks) {
//       try { setTasks(JSON.parse(savedTasks)); } catch (e) { setTasks([]); }
//     }

//     // 2. Team Count Sync
//     const savedTeam = localStorage.getItem("teamMembers") || localStorage.getItem(`teamMembers_${userEmail}`);
//     if (savedTeam) {
//       try { setTeamCount(JSON.parse(savedTeam).length || 0); } catch (e) { setTeamCount(0); }
//     }

//     // 3. Hiring Pipeline Sync
//     const rawCandidates = localStorage.getItem("candidates") || 
//                           localStorage.getItem("launchos_hiring") || 
//                           localStorage.getItem(`launchos_hiring_${userEmail}`) || 
//                           localStorage.getItem(`candidates_${userEmail}`);
//     if (rawCandidates) {
//       try {
//         const hiringList = JSON.parse(rawCandidates);
//         if (Array.isArray(hiringList)) {
//           const finalRoundCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("final") || txt.includes("offer") || txt.includes("accepted") || txt.includes("hired");
//           }).length;
//           setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount });
//         }
//       } catch (err) { console.error("Hiring parsing error:", err); }
//     }

//     // 4. Documents Sync
//     const globalDocsRaw = localStorage.getItem("launchos_documents");
//     const userDocsRaw = localStorage.getItem(`launchos_documents_${userEmail}`);
    
//     let allParsedDocs = [];

//     if (userDocsRaw) {
//       try { allParsedDocs = [...allParsedDocs, ...JSON.parse(userDocsRaw)]; } catch(e){}
//     }
//     if (globalDocsRaw) {
//       try { allParsedDocs = [...allParsedDocs, ...JSON.parse(globalDocsRaw)]; } catch(e){}
//     }

//     const uniqueDocsMap = new Map();
//     allParsedDocs.forEach(doc => {
//       const key = `${doc.title}_${doc.recipient}`;
//       if (!uniqueDocsMap.has(key)) {
//         uniqueDocsMap.set(key, doc);
//       }
//     });

//     const combinedDocs = Array.from(uniqueDocsMap.values());

//     if (combinedDocs.length > 0) {
//       setGeneratedDocs(combinedDocs);
//     } else {
//       const fallbackDocs = [
//         { title: "Offer Letter", recipient: "Karan Joshi", type: "Hiring", status: "Review" },
//         { title: "Completion Certificate", recipient: "Sneha Rao", type: "Internship", status: "Sent" }
//       ];
//       setGeneratedDocs(fallbackDocs);
//     }

//     const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
//     setDocsSentCount(downloadedDocs + (combinedDocs.length || 2));

//     // 5. Meetings Sync
//     const savedMeets = localStorage.getItem("launchos_meetings");
//     if (savedMeets) {
//       try { setMeetings(JSON.parse(savedMeets)); } catch (e) { setMeetings([]); }
//     } else {
//       setMeetings([]);
//     }
//   };

//   useEffect(() => {
//     fetchLiveMetrics();

//     window.addEventListener("storage", fetchLiveMetrics);
//     window.addEventListener("launchos_data_updated", fetchLiveMetrics);

//     const liveInterval = setInterval(fetchLiveMetrics, 1000);
//     return () => {
//       window.removeEventListener("storage", fetchLiveMetrics);
//       window.removeEventListener("launchos_data_updated", fetchLiveMetrics);
//       clearInterval(liveInterval);
//     };
//   }, [currentUser]);

//   const toggleTask = (id) => {
//     const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done, status: !t.done ? "Done" : "Pending" } : t);
//     setTasks(updated);
//     localStorage.setItem("launchos_tasks", JSON.stringify(updated));
//   };

//   const getStatusClass = (status) => {
//     const s = String(status).toLowerCase();
//     if (s === 'sent' || s === 'success') return 'status success';
//     if (s === 'review') return 'status review';
//     return 'status draft';
//   };

//   const openTasksCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done).length;
//   const dueTodayCount = tasks.filter(t => (t.status || "Pending") !== "Done" && !t.done && t.dueToday).length;

//   const handleLogoUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         const base64Data = reader.result;
//         setBranding(prev => ({ ...prev, logo: base64Data }));
//         localStorage.setItem("tenant_logo", base64Data);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleBrandingSave = (e) => {
//     e.preventDefault();
//     localStorage.setItem("tenant_tagline", branding.tagline);
//     localStorage.setItem("tenant_title", branding.title);
//     localStorage.setItem("tenant_description", branding.description);
//     setActiveDropdown(null);
//     alert("✨ Corporate Branding Setup Saved Successfully!");
//   };

//   /* 👑 VIEW A: SUPERADMIN INTERFACE */
//   if (currentUser && currentUser.role === 'superadmin') {
//     return (
//       <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif', color: '#333' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
//           <div>
//             <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: 'bold' }}>Welcome back, Super Admin!</h1>
//             <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>Role: <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>SUPERADMIN</span></p>
//           </div>
//           <button 
//             onClick={logoutUser}
//             style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 2px 4px rgba(239,68,68,0.2)' }}
//           >
//             📕 Log Out Master
//           </button>
//         </div>

//         <hr style={{ border: 'none', height: '1px', backgroundColor: '#e2e8f0', marginBottom: '30px' }} />

//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', marginBottom: '40px' }}>
//           <div style={{ background: '#4f46e5', color: '#fff', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 6px rgba(79,70,229,0.15)' }}>
//             <h3 style={{ margin: 0, opacity: 0.9, fontSize: '14px', fontWeight: '600' }}>Total Organizations</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold' }}>{companiesList.length}</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Platform Revenue</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold', color: '#0f172a' }}>$14,250</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>System Status</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '22px', fontWeight: 'bold', color: '#10b981' }}>🟢 Healthy / Live</p>
//           </div>
//         </div>

//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '30px', alignItems: 'start' }}>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Onboard New Enterprise Client</h2>
//             <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
//               <button type="submit" style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px' }}>Deploy Console</button>
//             </form>
//             {statusMsg && <p style={{ marginTop: '15px', color: '#4f46e5', fontWeight: 'bold', fontSize: '14px' }}>{statusMsg}</p>}
//           </div>

//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Active Corporate Tenants</h2>
//             {companiesList.length === 0 ? (
//               <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94a3b8' }}>
//                 <p style={{ fontSize: '15px', margin: 0 }}>No active organizations on platform yet.</p>
//               </div>
//             ) : (
//               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
//                 <thead>
//                   <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', textAlign: 'left' }}>
//                     <th style={{ padding: '12px 10px' }}>Company</th>
//                     <th style={{ padding: '12px 10px' }}>Admin User</th>
//                     <th style={{ padding: '12px 10px' }}>Status</th>
//                     <th style={{ padding: '12px 10px', textAlign: 'center' }}>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {companiesList.map((company) => {
//                     const colors = company.status === "Active" ? { bg: '#dcfce7', text: '#166534' } : company.status === "Trial" ? { bg: '#fef3c7', text: '#b45309' } : { bg: '#fee2e2', text: '#991b1b' };
//                     return (
//                       <tr key={company.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                         <td style={{ padding: '14px 10px', fontWeight: '600', color: '#0f172a' }}>{company.name}</td>
//                         <td style={{ padding: '14px 10px', color: '#334155' }}>
//                           {company.admin}<br/><span style={{ fontSize: '12px', color: '#94a3b8' }}>{company.email}</span>
//                         </td>
//                         <td style={{ padding: '14px 10px' }}>
//                           <button onClick={() => handleStatusChange(company.id, company.status)} style={{ background: colors.bg, color: colors.text, border: 'none', padding: '5px 12px', borderRadius: '12px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}>
//                             {company.status || "Active"} 🔄
//                           </button>
//                         </td>
//                         <td style={{ padding: '14px 10px', textAlign: 'center' }}>
//                           <button onClick={() => handleDeleteTenant(company.id)} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '18px', cursor: 'pointer' }}>🗑️</button>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 👥 VIEW B: ORDINARY USER DASHBOARD VIEW */
//   return (
//     <div style={{ width: '100%', boxSizing: 'border-box', padding: '0px' }}>
//       {/* 🛠️ SETUP BRAND CONFIGURATION MODAL OVERLAY */}
//       {activeDropdown === 'config' && currentUser && (currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
//         <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//           <div style={{ background: '#ffffff', width: '450px', padding: '30px', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}>
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
//               <h3 style={{ margin: 0, fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>⚙️ Custom Portal Configuration</h3>
//               <button onClick={() => setActiveDropdown(null)} style={{ background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer', color: '#94a3b8', lineHeight: '1' }}>&times;</button>
//             </div>
//             <form onSubmit={handleBrandingSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Company Logo Asset:</label>
//                 <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ fontSize: '13px', width: '100%' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Workspace Title:</label>
//                 <input type="text" value={branding.title} onChange={e => setBranding(prev => ({...prev, title: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Tagline:</label>
//                 <input type="text" value={branding.tagline} onChange={e => setBranding(prev => ({...prev, tagline: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }} />
//               </div>
//               <div style={{ textAlign: 'left' }}>
//                 <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Description:</label>
//                 <textarea value={branding.description} onChange={e => setBranding(prev => ({...prev, description: e.target.value}))} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', height: '70px', boxSizing: 'border-box', resize: 'none' }} />
//               </div>
//               <button type="submit" style={{ background: '#10b981', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px', fontSize: '14px' }}>Save & Apply Changes</button>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* 📍 BRAND BANNER - FLUSH FULL WIDTH ALIGNED WITH DASHBOARD TITLE */}
//       {currentUser && (currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
//         <div 
//           onClick={() => setActiveDropdown('config')}
//           style={{
//             marginBottom: '16px',
//             padding: '10px 16px',
//             borderRadius: '12px',
//             background: '#ffffff',
//             border: '1px solid #e2e8f0',
//             cursor: 'pointer',
//             display: 'flex',
//             justify: 'space-between',
//             alignItems: 'center',
//             width: '100%',
//             boxSizing: 'border-box',
//             boxShadow: '0 1px 2px rgba(0,0,0,0.03)'
//           }}
//         >
//           <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//             <img 
//               src={branding.logo} 
//               alt="Logo" 
//               style={{ width: '28px', height: '28px', objectFit: 'contain', borderRadius: '4px' }} 
//             />
//             <div>
//               <h4 style={{ margin: 0, fontSize: '13px', color: '#0f172a', fontWeight: '600', lineHeight: '1.2' }}>
//                 {branding.title}
//               </h4>
//               <p style={{ margin: 0, fontSize: '11px', color: '#64748b' }}>
//                 {branding.tagline}
//               </p>
//             </div>
//           </div>
//           <span style={{ fontSize: '12px', color: '#4f46e5', fontWeight: '600' }}>
//             ⚙️ Customize Brand
//           </span>
//         </div>
//       )}

//       {/* REAL DASHBOARD CONTENT WINDOW */}
//       <div className="top-header" style={{ marginTop: 0, paddingTop: 0 }}>
//         <h1 style={{ margin: 0 }}>Dashboard</h1>
//         <div className="actions">
//           <button className="btn">Ask AI ↗</button>
//           <button className="btn primary">+ New</button>
//         </div>
//       </div>

//       <div className="stats-grid">
//         <div className="stat-card">
//           <p>Team members</p>
//           <h2>{teamCount}</h2>
//           <span>+{newTeamMembers} this month</span>
//         </div>
//         <div className="stat-card">
//           <p>Open tasks</p>
//           <h2>{openTasksCount}</h2>
//           <span>{dueTodayCount} due today</span>
//         </div>
//         <div className="stat-card">
//           <p>Hiring pipeline</p>
//           <h2>{hiringPipeline.total}</h2>
//           <span>{hiringPipeline.finalRound} in final round</span>
//         </div>
//         <div className="stat-card">
//           <p>Docs sent</p>
//           <h2>{docsSentCount}</h2>
//           <span>this month</span>
//         </div>
//       </div>

//       <div className="mid-grid">
//         <div className="card">
//           <h3>Scheduled Huddles / Meetings</h3>
//           <div className="huddle-list-wrapper">
//             {meetings.length > 0 ? (
//               meetings.map((meet, index) => (
//                 <div className="huddle-item" key={index}>
//                   <div className={`avatar ${index % 2 === 0 ? 'green' : 'orange'}`}>
//                     {meet.title ? meet.title.substring(0, 2).toUpperCase() : "MT"}
//                   </div>
//                   <div className="huddle-info">
//                     <h4>{meet.title}</h4>
//                     <p>🕒 {meet.time} | 📅 {meet.date} ({meet.frequency || "Once"})</p>
//                     {meet.participants && <span className="participants-tag">👥 {meet.participants}</span>}
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <div className="empty-huddles">
//                 <p>No active meetings scheduled today.</p>
//               </div>
//             )}
//           </div>
//         </div>

//         <div className="card">
//           <h3>Priority tasks</h3>
//           <div className="tasks-container-list">
//             {tasks.slice(0, 4).map((task) => {
//               const isTaskDone = task.done || task.status === "Done";
//               return (
//                 <div className="task" key={task.id}>
//                   <input type="checkbox" checked={isTaskDone} onChange={() => toggleTask(task.id)} />
//                   <span className={isTaskDone ? "done" : ""}>{task.text}</span>
//                   <span className={`tag ${task.tag ? task.tag.toLowerCase() : "dev"}`}>{task.tag || "Dev"}</span>
//                 </div>
//               );
//             })}
//             {tasks.length === 0 && <p className="empty-txt">No tasks available.</p>}
//           </div>
//         </div>
//       </div>

//       {/* 📄 RECENT DOCUMENTS TABLE */}
//       <div className="card table-card">
//         <h3>Recent documents generated</h3>
//         <div className="table-responsive">
//           <table className="doc-table">
//             <thead>
//               <tr>
//                 <th>DOCUMENT</th>
//                 <th>FOR</th>
//                 <th>TYPE</th>
//                 <th>STATUS</th>
//               </tr>
//             </thead>
//             <tbody>
//               {generatedDocs.map((doc, i) => (
//                 <tr key={i}>
//                   <td className="doc-title" data-label="DOCUMENT">{doc.title}</td>
//                   <td data-label="FOR">{doc.recipient}</td>
//                   <td data-label="TYPE">{doc.type}</td>
//                   <td data-label="STATUS">
//                     <span className={getStatusClass(doc.status)}>
//                       {doc.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }











// import React, { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);

//   // ─── 👥 NORMAL USER DASHBOARD REAL SYSTEM STATES ───
//   const [teamCount, setTeamCount] = useState(8);
//   const [newTeamMembers, setNewTeamMembers] = useState(2);
//   const [hiringPipeline, setHiringPipeline] = useState({ total: 5, finalRound: 5 });
//   const [docsSentCount, setDocsSentCount] = useState(10);
//   const [tasks, setTasks] = useState([]);
//   const [meetings, setMeetings] = useState([]);
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   // 🔄 1. FETCH & INITIAL LOAD (SUPERADMIN CONSOLE CORE)
//   useEffect(() => {
//     if (currentUser && currentUser.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }

//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       setCompaniesList(initialList);
//     }
//   };

//   // 📥 2. SUPERADMIN ONBOARD HANDLER
//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
    
//     const newTenant = {
//       id: Date.now().toString(),
//       name: companyName,
//       admin: adminName,
//       email: adminEmail,
//       status: "Active"
//     };

//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

//     try {
//       const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
//         companyName,
//         adminName,
//         adminEmail,
//         adminPassword
//       });
//       setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
//     } catch (err) {
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }

//     setCompanyName(''); setAdminName(''); setAdminEmail(''); setAdminPassword('');
//   };

//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));
//     try {
//       await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
//     } catch (err) {}
//   };

//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure you want to delete this tenant?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));
//     try {
//       await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
//     } catch (err) {}
//   };

//   // 📊 REAL TIME APP LAYER COUNTERS AND METRICS ENGINE
//   const fetchLiveMetrics = () => {
//     const userEmail = currentUser?.email || "default_tenant";

//     // Tasks Sync
//     const savedTasks = localStorage.getItem("launchos_tasks");
//     if (savedTasks) {
//       try { setTasks(JSON.parse(savedTasks)); } catch (e) { setTasks([]); }
//     } else {
//       setTasks([
//         { id: 1, text: "Make a new hiring pipeline", tag: "GROWTH", done: true },
//         { id: 2, text: "Setup Launch OS Files", tag: "DEV", done: false },
//         { id: 3, text: "Make a workflow for the HR Desk", tag: "GROWTH", done: true },
//         { id: 4, text: "Write an offer letter for Karan Joshi", tag: "HR", done: false }
//       ]);
//     }

//     // Team Count Sync
//     const savedTeam = localStorage.getItem("teamMembers") || localStorage.getItem(`teamMembers_${userEmail}`);
//     if (savedTeam) {
//       try { setTeamCount(JSON.parse(savedTeam).length || 8); } catch (e) { setTeamCount(8); }
//     }

//     // Hiring Pipeline Sync
//     const rawCandidates = localStorage.getItem("candidates") || 
//                           localStorage.getItem("launchos_hiring") || 
//                           localStorage.getItem(`launchos_hiring_${userEmail}`) || 
//                           localStorage.getItem(`candidates_${userEmail}`);
//     if (rawCandidates) {
//       try {
//         const hiringList = JSON.parse(rawCandidates);
//         if (Array.isArray(hiringList)) {
//           const finalRoundCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("final") || txt.includes("offer") || txt.includes("accepted") || txt.includes("hired");
//           }).length;
//           setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount || hiringList.length });
//         }
//       } catch (err) {}
//     }

//     // Documents Sync
//     const globalDocsRaw = localStorage.getItem("launchos_documents");
//     const userDocsRaw = localStorage.getItem(`launchos_documents_${userEmail}`);
//     const generatedDocsRaw = localStorage.getItem("launchos_generated_docs");
    
//     let allParsedDocs = [];
//     if (generatedDocsRaw) {
//       try { const parsed = JSON.parse(generatedDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
//     }
//     if (userDocsRaw) {
//       try { const parsed = JSON.parse(userDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
//     }
//     if (globalDocsRaw) {
//       try { const parsed = JSON.parse(globalDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
//     }

//     const uniqueDocsMap = new Map();
//     allParsedDocs.forEach((doc, idx) => {
//       const key = `${doc.title || doc.name}_${doc.recipient || doc.for || idx}`;
//       if (!uniqueDocsMap.has(key)) {
//         uniqueDocsMap.set(key, {
//           title: doc.title || doc.name || "Completion Certificate",
//           recipient: doc.recipient || doc.for || "Mahika Nautiyal",
//           type: doc.type || "Internship",
//           status: doc.status || "Sent",
//           date: doc.date || "02-08-2026"
//         });
//       }
//     });

//     const combinedDocs = Array.from(uniqueDocsMap.values());
//     if (combinedDocs.length > 0) {
//       setGeneratedDocs(combinedDocs);
//     } else {
//       setGeneratedDocs([
//         { title: "Completion Certificate", recipient: "Mahika Nautiyal", type: "Internship", status: "Sent", date: "02-08-2026" }
//       ]);
//     }

//     const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
//     setDocsSentCount(10 + downloadedDocs);

//     // Meetings Sync
//     const savedMeets = localStorage.getItem("launchos_meetings");
//     if (savedMeets) {
//       try { setMeetings(JSON.parse(savedMeets)); } catch (e) { setMeetings([]); }
//     } else {
//       setMeetings([
//         { title: "Induction Session", time: "10:30", date: "2026-07-14", frequency: "Once", participants: "Maya Sengar, Shruti Singh, Jagat Pratap, Deepak Singh" }
//       ]);
//     }
//   };

//   useEffect(() => {
//     fetchLiveMetrics();
//     window.addEventListener("storage", fetchLiveMetrics);
//     window.addEventListener("launchos_data_updated", fetchLiveMetrics);
//     window.addEventListener("launchos_doc_generated", fetchLiveMetrics);

//     const liveInterval = setInterval(fetchLiveMetrics, 1000);
//     return () => {
//       window.removeEventListener("storage", fetchLiveMetrics);
//       window.removeEventListener("launchos_data_updated", fetchLiveMetrics);
//       window.removeEventListener("launchos_doc_generated", fetchLiveMetrics);
//       clearInterval(liveInterval);
//     };
//   }, [currentUser]);

//   const toggleTask = (id) => {
//     const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
//     setTasks(updated);
//     localStorage.setItem("launchos_tasks", JSON.stringify(updated));
//   };

//   const getUserFirstName = () => {
//     if (currentUser?.name) return currentUser.name.split(" ")[0];
//     if (currentUser?.email) {
//       const prefix = currentUser.email.split("@")[0];
//       return prefix.charAt(0).toUpperCase() + prefix.slice(1);
//     }
//     return "Jenny";
//   };

//   /* 👑 VIEW A: SUPERADMIN INTERFACE */
//   if (currentUser && currentUser.role === 'superadmin') {
//     return (
//       <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif', color: '#333' }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
//           <div>
//             <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: 'bold' }}>Welcome back, Super Admin!</h1>
//             <p style={{ margin: '5px 0 0 0', color: '#64748b' }}>Role: <span style={{ background: '#fef3c7', color: '#b45309', padding: '4px 10px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>SUPERADMIN</span></p>
//           </div>
//           <button onClick={logoutUser} style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}>📕 Log Out Master</button>
//         </div>
//         <hr style={{ border: 'none', height: '1px', backgroundColor: '#e2e8f0', marginBottom: '30px' }} />
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '25px', marginBottom: '40px' }}>
//           <div style={{ background: '#4f46e5', color: '#fff', padding: '25px', borderRadius: '16px' }}>
//             <h3 style={{ margin: 0, opacity: 0.9, fontSize: '14px', fontWeight: '600' }}>Total Organizations</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold' }}>{companiesList.length}</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>Platform Revenue</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '36px', fontWeight: 'bold', color: '#0f172a' }}>$14,250</p>
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
//             <h3 style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: '600' }}>System Status</h3>
//             <p style={{ margin: '15px 0 0 0', fontSize: '22px', fontWeight: 'bold', color: '#10b981' }}>🟢 Healthy / Live</p>
//           </div>
//         </div>
//         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '30px', alignItems: 'start' }}>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Onboard New Enterprise Client</h2>
//             <form onSubmit={handleCreateTenant} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
//               <button type="submit" style={{ background: '#4f46e5', color: '#fff', border: 'none', padding: '14px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Deploy Console</button>
//             </form>
//             {statusMsg && <p style={{ marginTop: '15px', color: '#4f46e5', fontWeight: 'bold' }}>{statusMsg}</p>}
//           </div>
//           <div style={{ background: '#fff', padding: '25px', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
//             <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '700', color: '#1e293b' }}>Active Corporate Tenants</h2>
//             <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
//               <thead>
//                 <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', textAlign: 'left' }}>
//                   <th style={{ padding: '12px 10px' }}>Company</th>
//                   <th style={{ padding: '12px 10px' }}>Admin User</th>
//                   <th style={{ padding: '12px 10px' }}>Status</th>
//                   <th style={{ padding: '12px 10px', textAlign: 'center' }}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {companiesList.map((company) => (
//                   <tr key={company.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
//                     <td style={{ padding: '14px 10px', fontWeight: '600' }}>{company.name}</td>
//                     <td style={{ padding: '14px 10px' }}>{company.admin}<br/><span style={{ fontSize: '12px', color: '#94a3b8' }}>{company.email}</span></td>
//                     <td style={{ padding: '14px 10px' }}>
//                       <button onClick={() => handleStatusChange(company.id, company.status)} style={{ background: '#dcfce7', color: '#166534', border: 'none', padding: '5px 12px', borderRadius: '12px', cursor: 'pointer', fontWeight: '600', fontSize: '12px' }}>
//                         {company.status || "Active"} 🔄
//                       </button>
//                     </td>
//                     <td style={{ padding: '14px 10px', textAlign: 'center' }}>
//                       <button onClick={() => handleDeleteTenant(company.id)} style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '18px', cursor: 'pointer' }}>🗑️</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 👥 VIEW B: EXACT ORIGINAL DASHBOARD LOOK (SECOND SCREENSHOT MATCH) */
//   return (
//     <div className="dashboard-container" style={{ width: '100%', boxSizing: 'border-box' }}>
      
//       {/* 📍 HEADER AREA MATCHING IMAGE 2 */}
//       <div className="top-header">
//         <div>
//           <h1 style={{ margin: 0, fontSize: '26px', fontWeight: '700', color: '#0f172a' }}>Dashboard</h1>
//           <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#64748b' }}>
//             Welcome back, {getUserFirstName()} !👋
//           </p>
//         </div>
//         <div className="actions" style={{ display: 'flex', gap: '10px' }}>
//           <button className="btn" style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '8px 16px', fontWeight: '600', cursor: 'pointer', color: '#334155' }}>
//             Ask AI ✨
//           </button>
//           <button className="btn primary" style={{ background: '#4f46e5', color: '#ffffff', border: 'none', borderRadius: '8px', padding: '8px 18px', fontWeight: '600', cursor: 'pointer' }}>
//             + New
//           </button>
//         </div>
//       </div>

//       {/* 📊 METRICS GRID WITH ICON CIRCLES AND BOTTOM WAVED LINES */}
//       <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginTop: '24px' }}>
//         <div className="stat-card" style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px', position: 'relative', overflow: 'hidden' }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//             <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#6366f1', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>👥</div>
//             <div>
//               <p style={{ margin: 0, fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>TEAM MEMBERS</p>
//               <h2 style={{ margin: '2px 0 0 0', fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>{teamCount}</h2>
//             </div>
//           </div>
//           <span style={{ fontSize: '12px', color: '#64748b', marginTop: '12px', display: 'block' }}>+{newTeamMembers} this month</span>
//           <div style={{ height: '4px', background: '#818cf8', width: '100%', position: 'absolute', bottom: 0, left: 0, borderRadius: '0 0 16px 16px' }}></div>
//         </div>

//         <div className="stat-card" style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px', position: 'relative', overflow: 'hidden' }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//             <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#0284c7', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>📅</div>
//             <div>
//               <p style={{ margin: 0, fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>OPEN TASKS</p>
//               <h2 style={{ margin: '2px 0 0 0', fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>{tasks.filter(t => !t.done).length}</h2>
//             </div>
//           </div>
//           <span style={{ fontSize: '12px', color: '#64748b', marginTop: '12px', display: 'block' }}>2 due today</span>
//           <div style={{ height: '4px', background: '#38bdf8', width: '100%', position: 'absolute', bottom: 0, left: 0, borderRadius: '0 0 16px 16px' }}></div>
//         </div>

//         <div className="stat-card" style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px', position: 'relative', overflow: 'hidden' }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//             <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#d97706', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>💼</div>
//             <div>
//               <p style={{ margin: 0, fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>HIRING PIPELINE</p>
//               <h2 style={{ margin: '2px 0 0 0', fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>{hiringPipeline.total}</h2>
//             </div>
//           </div>
//           <span style={{ fontSize: '12px', color: '#64748b', marginTop: '12px', display: 'block' }}>{hiringPipeline.finalRound} in final round</span>
//           <div style={{ height: '4px', background: '#fbbf24', width: '100%', position: 'absolute', bottom: 0, left: 0, borderRadius: '0 0 16px 16px' }}></div>
//         </div>

//         <div className="stat-card" style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '20px', position: 'relative', overflow: 'hidden' }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//             <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#059669', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>📄</div>
//             <div>
//               <p style={{ margin: 0, fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>DOCS SENT</p>
//               <h2 style={{ margin: '2px 0 0 0', fontSize: '28px', fontWeight: '800', color: '#0f172a' }}>{docsSentCount}</h2>
//             </div>
//           </div>
//           <span style={{ fontSize: '12px', color: '#64748b', marginTop: '12px', display: 'block' }}>this month</span>
//           <div style={{ height: '4px', background: '#34d399', width: '100%', position: 'absolute', bottom: 0, left: 0, borderRadius: '0 0 16px 16px' }}></div>
//         </div>
//       </div>

//       {/* 🎛️ MIDDLE SECTION: HUDDLES AND PRIORITY TASKS */}
//       <div className="mid-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '24px' }}>
        
//         {/* HUDDLES CARD */}
//         <div className="card" style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px' }}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
//             <h3 style={{ margin: 0, fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>🗓️ Scheduled Huddles / Meetings</h3>
//             <button style={{ background: '#f1f5f9', border: 'none', color: '#4f46e5', padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>View all</button>
//           </div>

//           {meetings.map((meet, index) => (
//             <div key={index} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
//               <div style={{ background: '#e2e8f0', padding: '6px 10px', borderRadius: '8px', fontWeight: '700', fontSize: '12px', color: '#475569' }}>IN</div>
//               <div style={{ flex: 1 }}>
//                 <h4 style={{ margin: '0 0 6px 0', fontSize: '15px', fontWeight: '700', color: '#0f172a' }}>{meet.title}</h4>
//                 <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#64748b' }}>
//                   🕒 {meet.time} | 📅 {meet.date} ({meet.frequency || "Once"})
//                 </p>
//                 <div style={{ fontSize: '12px', color: '#6366f1', fontWeight: '500' }}>
//                   👥 {meet.participants}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* PRIORITY TASKS CARD */}
//         <div className="card" style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px' }}>
//           <h3 style={{ margin: '0 0 20px 0', fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>⭐ Priority tasks</h3>
//           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//             {tasks.map((task) => (
//               <div key={task.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#f8fafc', padding: '12px 16px', borderRadius: '10px', border: '1px solid #f1f5f9' }}>
//                 <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//                   <input 
//                     type="checkbox" 
//                     checked={task.done} 
//                     onChange={() => toggleTask(task.id)}
//                     style={{ width: '16px', height: '16px', cursor: 'pointer' }}
//                   />
//                   <span style={{ fontSize: '14px', color: task.done ? '#94a3b8' : '#1e293b', textDecoration: task.done ? 'line-through' : 'none', fontWeight: '500' }}>
//                     {task.text}
//                   </span>
//                 </div>
//                 <span style={{ 
//                   fontSize: '11px', 
//                   fontWeight: '700', 
//                   padding: '4px 8px', 
//                   borderRadius: '6px',
//                   background: task.tag === 'GROWTH' ? '#dcfce7' : task.tag === 'DEV' ? '#e0f2fe' : '#fef3c7',
//                   color: task.tag === 'GROWTH' ? '#15803d' : task.tag === 'DEV' ? '#0369a1' : '#b45309'
//                 }}>
//                   {task.tag}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//       </div>

//       {/* 📄 RECENT DOCUMENTS GENERATED TABLE */}
//       <div className="card" style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '24px', marginTop: '24px' }}>
//         <h3 style={{ margin: '0 0 20px 0', fontSize: '16px', fontWeight: '700', color: '#0f172a' }}>📄 Recent documents generated</h3>
//         <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
//           <thead>
//             <tr style={{ color: '#94a3b8', fontSize: '11px', borderBottom: '1px solid #f1f5f9', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
//               <th style={{ padding: '12px 10px', fontWeight: '700' }}>DOCUMENT</th>
//               <th style={{ padding: '12px 10px', fontWeight: '700' }}>FOR</th>
//               <th style={{ padding: '12px 10px', fontWeight: '700' }}>TYPE</th>
//               <th style={{ padding: '12px 10px', fontWeight: '700' }}>STATUS</th>
//               <th style={{ padding: '12px 10px', fontWeight: '700' }}>DATE</th>
//             </tr>
//           </thead>
//           <tbody>
//             {generatedDocs.map((doc, idx) => (
//               <tr key={idx} style={{ borderBottom: '1px solid #f8fafc' }}>
//                 <td style={{ padding: '14px 10px', fontWeight: '600', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' }}>
//                   <span style={{ background: '#6366f1', color: '#fff', padding: '2px 6px', borderRadius: '4px', fontSize: '10px' }}>📄</span>
//                   {doc.title}
//                 </td>
//                 <td style={{ padding: '14px 10px', color: '#475569' }}>{doc.recipient}</td>
//                 <td style={{ padding: '14px 10px' }}>
//                   <span style={{ background: '#f1f5f9', color: '#4f46e5', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600' }}>
//                     {doc.type}
//                   </span>
//                 </td>
//                 <td style={{ padding: '14px 10px' }}>
//                   <span style={{ background: '#dcfce7', color: '#15803d', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
//                     🚀 {doc.status}
//                   </span>
//                 </td>
//                 <td style={{ padding: '14px 10px', color: '#64748b', fontSize: '13px' }}>{doc.date || "02-08-2026"}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   );
// }







// import React, { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);

//   // 👥 NORMAL USER DASHBOARD REAL SYSTEM STATES
//   const [teamCount, setTeamCount] = useState(8);
//   const [newTeamMembers, setNewTeamMembers] = useState(2);
//   const [hiringPipeline, setHiringPipeline] = useState({ total: 5, finalRound: 5 });
//   const [docsSentCount, setDocsSentCount] = useState(10);
//   const [tasks, setTasks] = useState([]);
//   const [meetings, setMeetings] = useState([]);
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   // 🔄 FETCH & INITIAL LOAD
//   useEffect(() => {
//     if (currentUser && currentUser.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }

//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       setCompaniesList(initialList);
//     }
//   };

//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
    
//     const newTenant = {
//       id: Date.now().toString(),
//       name: companyName,
//       admin: adminName,
//       email: adminEmail,
//       status: "Active"
//     };

//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

//     try {
//       const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
//         companyName,
//         adminName,
//         adminEmail,
//         adminPassword
//       });
//       setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
//     } catch (err) {
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }

//     setCompanyName(''); setAdminName(''); setAdminEmail(''); setAdminPassword('');
//   };

//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));
//     try {
//       await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
//     } catch (err) {}
//   };

//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure you want to delete this tenant?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));
//     try {
//       await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
//     } catch (err) {}
//   };

//   // 📊 REAL TIME COUNTERS AND METRICS ENGINE
//   const fetchLiveMetrics = () => {
//     const userEmail = currentUser?.email || "default_tenant";

//     // Tasks Sync
//     const savedTasks = localStorage.getItem("launchos_tasks");
//     if (savedTasks) {
//       try { setTasks(JSON.parse(savedTasks)); } catch (e) { setTasks([]); }
//     } else {
//       setTasks([
//         { id: 1, text: "Make a new hiring pipeline", tag: "GROWTH", done: true },
//         { id: 2, text: "Setup Launch OS Files", tag: "DEV", done: false },
//         { id: 3, text: "Make a workflow for the HR Desk", tag: "GROWTH", done: true },
//         { id: 4, text: "Write an offer letter for Karan Joshi", tag: "HR", done: false }
//       ]);
//     }

//     // Team Count Sync
//     const savedTeam = localStorage.getItem("teamMembers") || localStorage.getItem(`teamMembers_${userEmail}`);
//     if (savedTeam) {
//       try { setTeamCount(JSON.parse(savedTeam).length || 8); } catch (e) { setTeamCount(8); }
//     }

//     // Hiring Pipeline Sync
//     const rawCandidates = localStorage.getItem("candidates") || 
//                           localStorage.getItem("launchos_hiring") || 
//                           localStorage.getItem(`launchos_hiring_${userEmail}`) || 
//                           localStorage.getItem(`candidates_${userEmail}`);
//     if (rawCandidates) {
//       try {
//         const hiringList = JSON.parse(rawCandidates);
//         if (Array.isArray(hiringList)) {
//           const finalRoundCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("final") || txt.includes("offer") || txt.includes("accepted") || txt.includes("hired");
//           }).length;
//           setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount || hiringList.length });
//         }
//       } catch (err) {}
//     }

//     // Documents Sync
//     const globalDocsRaw = localStorage.getItem("launchos_documents");
//     const userDocsRaw = localStorage.getItem(`launchos_documents_${userEmail}`);
//     const generatedDocsRaw = localStorage.getItem("launchos_generated_docs");
    
//     let allParsedDocs = [];
//     if (generatedDocsRaw) {
//       try { const parsed = JSON.parse(generatedDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
//     }
//     if (userDocsRaw) {
//       try { const parsed = JSON.parse(userDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
//     }
//     if (globalDocsRaw) {
//       try { const parsed = JSON.parse(globalDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
//     }

//     const uniqueDocsMap = new Map();
//     allParsedDocs.forEach((doc, idx) => {
//       const key = `${doc.title || doc.name}_${doc.recipient || doc.for || idx}`;
//       if (!uniqueDocsMap.has(key)) {
//         uniqueDocsMap.set(key, {
//           title: doc.title || doc.name || "Completion Certificate",
//           recipient: doc.recipient || doc.for || "Mahika Nautiyal",
//           status: doc.status || "Sent",
//           date: doc.date || "02-08-2026"
//         });
//       }
//     });

//     const combinedDocs = Array.from(uniqueDocsMap.values());
//     if (combinedDocs.length > 0) {
//       setGeneratedDocs(combinedDocs);
//     } else {
//       setGeneratedDocs([
//         { title: "Completion Certificate", recipient: "Mahika Nautiyal", status: "Sent", date: "02-08-2026" },
//         { title: "Offer Letter", recipient: "Mahika Nautiyal", status: "Sent", date: "02-08-2026" },
//         { title: "Offer Letter", recipient: "Vikas Singh", status: "Sent", date: "02-08-2026" },
//         { title: "Completion Certificate", recipient: "Mahika Nautiyal", status: "Sent", date: "02-08-2026" },
//         { title: "Offer Letter", recipient: "Deepak Kumar", status: "Pending", date: "02-08-2026" },
//         { title: "NDA Agreement", recipient: "Srishti Jha", status: "Pending", date: "02-08-2026" },
//         { title: "Letter of Recommendation", recipient: "Priya Sharma", status: "Pending", date: "02-08-2026" }
//       ]);
//     }

//     const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
//     setDocsSentCount(10 + downloadedDocs);

//     // Meetings Sync
//     const savedMeets = localStorage.getItem("launchos_meetings");
//     if (savedMeets) {
//       try { setMeetings(JSON.parse(savedMeets)); } catch (e) { setMeetings([]); }
//     } else {
//       setMeetings([
//         { title: "Induction Session", time: "10:30", date: "2026-07-14", frequency: "Once", participants: "Maya Sengar, Shruti Singh, Jagat Pratap, Deepak Singh" }
//       ]);
//     }
//   };

//   useEffect(() => {
//     fetchLiveMetrics();
//     window.addEventListener("storage", fetchLiveMetrics);
//     window.addEventListener("launchos_data_updated", fetchLiveMetrics);
//     window.addEventListener("launchos_doc_generated", fetchLiveMetrics);

//     const liveInterval = setInterval(fetchLiveMetrics, 1000);
//     return () => {
//       window.removeEventListener("storage", fetchLiveMetrics);
//       window.removeEventListener("launchos_data_updated", fetchLiveMetrics);
//       window.removeEventListener("launchos_doc_generated", fetchLiveMetrics);
//       clearInterval(liveInterval);
//     };
//   }, [currentUser]);

//   const toggleTask = (id) => {
//     const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
//     setTasks(updated);
//     localStorage.setItem("launchos_tasks", JSON.stringify(updated));
//   };

//   const getUserFirstName = () => {
//     if (currentUser?.name) return currentUser.name.split(" ")[0];
//     if (currentUser?.email) {
//       const prefix = currentUser.email.split("@")[0];
//       return prefix.charAt(0).toUpperCase() + prefix.slice(1);
//     }
//     return "Jenny";
//   };

//   const getDocThemeClass = (title = "") => {
//     const t = title.toLowerCase();
//     if (t.includes("certificate")) return "theme-purple";
//     if (t.includes("offer")) return "theme-emerald";
//     if (t.includes("nda") || t.includes("agreement")) return "theme-amber";
//     return "theme-blue";
//   };

//   /* 👑 SUPERADMIN INTERFACE */
//   if (currentUser && currentUser.role === 'superadmin') {
//     return (
//       <div className="superadmin-wrapper">
//         <div className="superadmin-header">
//           <div>
//             <h1>Welcome back, Super Admin!</h1>
//             <p>Role: <span className="superadmin-badge">SUPERADMIN</span></p>
//           </div>
//           <button onClick={logoutUser} className="btn-logout">📕 Log Out Master</button>
//         </div>
//         <hr className="divider" />
//         <div className="superadmin-stats">
//           <div className="super-card primary-card">
//             <h3>Total Organizations</h3>
//             <p>{companiesList.length}</p>
//           </div>
//           <div className="super-card">
//             <h3>Platform Revenue</h3>
//             <p>$14,250</p>
//           </div>
//           <div className="super-card">
//             <h3>System Status</h3>
//             <p className="status-live">🟢 Healthy / Live</p>
//           </div>
//         </div>
//         <div className="superadmin-grid">
//           <div className="super-card form-card">
//             <h2>Onboard New Enterprise Client</h2>
//             <form onSubmit={handleCreateTenant} className="tenant-form">
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required />
//               <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required />
//               <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required />
//               <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required />
//               <button type="submit" className="btn-deploy">Deploy Console</button>
//             </form>
//             {statusMsg && <p className="status-msg">{statusMsg}</p>}
//           </div>
//           <div className="super-card table-card">
//             <h2>Active Corporate Tenants</h2>
//             <table className="super-table">
//               <thead>
//                 <tr>
//                   <th>Company</th>
//                   <th>Admin User</th>
//                   <th>Status</th>
//                   <th style={{ textAlign: 'center' }}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {companiesList.map((company) => (
//                   <tr key={company.id}>
//                     <td className="font-bold">{company.name}</td>
//                     <td>{company.admin}<br/><span className="text-muted">{company.email}</span></td>
//                     <td>
//                       <button onClick={() => handleStatusChange(company.id, company.status)} className="status-toggle-btn">
//                         {company.status || "Active"} 🔄
//                       </button>
//                     </td>
//                     <td style={{ textAlign: 'center' }}>
//                       <button onClick={() => handleDeleteTenant(company.id)} className="btn-delete">🗑️</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 👥 MAIN DASHBOARD VIEW */
//   return (
//     <div className="dashboard-container">
      
//       {/* 📍 HEADER AREA */}
//       <div className="top-header">
//         <div>
//           <h1>Dashboard</h1>
//           <p className="welcome-text">
//             Welcome back, {getUserFirstName()} !👋
//           </p>
//         </div>
//         <div className="actions">
//           <button className="btn btn-ai">Ask AI ✨</button>
//           <button className="btn btn-primary">+ New</button>
//         </div>
//       </div>

//       {/* 📊 METRICS GRID */}
//       <div className="stats-grid">
//         <div className="stat-card indigo-glow">
//           <div className="stat-card-inner">
//             <div className="stat-icon-circle indigo">👥</div>
//             <div>
//               <p className="stat-label">TEAM MEMBERS</p>
//               <h2>{teamCount}</h2>
//             </div>
//           </div>
//           <span className="sub-text">+{newTeamMembers} this month</span>
//           <div className="stat-bar indigo-bar"></div>
//         </div>

//         <div className="stat-card sky-glow">
//           <div className="stat-card-inner">
//             <div className="stat-icon-circle sky">📅</div>
//             <div>
//               <p className="stat-label">OPEN TASKS</p>
//               <h2>{tasks.filter(t => !t.done).length}</h2>
//             </div>
//           </div>
//           <span className="sub-text">2 due today</span>
//           <div className="stat-bar sky-bar"></div>
//         </div>

//         <div className="stat-card amber-glow">
//           <div className="stat-card-inner">
//             <div className="stat-icon-circle amber">💼</div>
//             <div>
//               <p className="stat-label">HIRING PIPELINE</p>
//               <h2>{hiringPipeline.total}</h2>
//             </div>
//           </div>
//           <span className="sub-text">{hiringPipeline.finalRound} in final round</span>
//           <div className="stat-bar amber-bar"></div>
//         </div>

//         <div className="stat-card emerald-glow">
//           <div className="stat-card-inner">
//             <div className="stat-icon-circle emerald">📄</div>
//             <div>
//               <p className="stat-label">DOCS SENT</p>
//               <h2>{docsSentCount}</h2>
//             </div>
//           </div>
//           <span className="sub-text">this month</span>
//           <div className="stat-bar emerald-bar"></div>
//         </div>
//       </div>

//       {/* 🎛️ MIDDLE SECTION */}
//       <div className="mid-grid">
        
//         {/* HUDDLES CARD */}
//         <div className="card shadow-card">
//           <div className="card-header">
//             <h3>🗓️ Scheduled Huddles / Meetings</h3>
//             <button className="view-all-badge">View all</button>
//           </div>

//           <div className="huddles-container">
//             {meetings.map((meet, index) => (
//               <div key={index} className="huddle-item">
//                 <div className="avatar-tag">IN</div>
//                 <div className="huddle-info">
//                   <h4>{meet.title}</h4>
//                   <p className="huddle-time">🕒 {meet.time} | 📅 {meet.date} ({meet.frequency || "Once"})</p>
//                   <p className="huddle-participants">👥 {meet.participants}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* PRIORITY TASKS CARD */}
//         <div className="card shadow-card">
//           <h3 className="card-title">⭐ Priority tasks</h3>
//           <div className="tasks-list">
//             {tasks.map((task) => (
//               <div key={task.id} className="task-row">
//                 <div className="task-left">
//                   <input 
//                     type="checkbox" 
//                     checked={task.done} 
//                     onChange={() => toggleTask(task.id)}
//                     className="task-checkbox"
//                   />
//                   <span className={task.done ? 'line-through' : 'task-text'}>
//                     {task.text}
//                   </span>
//                 </div>
//                 <span className={`tag ${task.tag.toLowerCase()}`}>
//                   {task.tag}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//       </div>

//       {/* 📄 RECENT DOCUMENTS GENERATED TABLE */}
//       <div className="card table-card shadow-card">
//         <div className="card-header border-bottom">
//           <h3 className="card-title">📄 Recent documents generated</h3>
//           <span className="count-pill">{generatedDocs.length} Total</span>
//         </div>

//         <table className="doc-table">
//           <thead>
//             <tr>
//               <th>DOCUMENT</th>
//               <th>RECIPIENT</th>
//               <th>STATUS</th>
//               <th style={{ textAlign: 'right', paddingRight: '20px' }}>DATE</th>
//             </tr>
//           </thead>
//           <tbody>
//             {generatedDocs.map((doc, idx) => {
//               const themeClass = getDocThemeClass(doc.title);
//               const isPending = doc.status.toLowerCase() === 'pending';

//               return (
//                 <tr key={idx} className={`doc-card-row ${themeClass}`}>
//                   {/* Document Title with Icon */}
//                   <td className="doc-title-cell">
//                     <div className="doc-icon-box">
//                       {themeClass === 'theme-purple' ? '🎓' : 
//                        themeClass === 'theme-emerald' ? '💼' : 
//                        themeClass === 'theme-amber' ? '📜' : '📄'}
//                     </div>
//                     <div className="doc-meta">
//                       <span className="doc-name-text">{doc.title}</span>
//                       <span className="doc-recipient-text">{doc.recipient}</span>
//                     </div>
//                   </td>

//                   {/* Desktop User Cell */}
//                   <td className="doc-user-cell">{doc.recipient}</td>

//                   {/* Status Badge */}
//                   <td className="doc-status-cell">
//                     <span className={`status-badge ${isPending ? 'status-pending' : 'status-sent'}`}>
//                       <span className="status-dot"></span>
//                       {isPending ? 'Pending' : 'Sent'}
//                     </span>
//                   </td>

//                   {/* Date */}
//                   <td className="doc-date-cell">
//                     <span className="date-text">{doc.date || "02-08-2026"}</span>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   );
// }













// import React, { useState, useEffect, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import axios from "axios";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const { currentUser, logoutUser } = useContext(AuthContext);

//   // 👑 Superadmin States
//   const [companyName, setCompanyName] = useState('');
//   const [adminName, setAdminName] = useState('');
//   const [adminEmail, setAdminEmail] = useState('');
//   const [adminPassword, setAdminPassword] = useState('');
//   const [statusMsg, setStatusMsg] = useState('');
//   const [companiesList, setCompaniesList] = useState([]);

//   // 👥 NORMAL USER DASHBOARD REAL SYSTEM STATES
//   const [teamCount, setTeamCount] = useState(8);
//   const [newTeamMembers, setNewTeamMembers] = useState(2);
//   const [hiringPipeline, setHiringPipeline] = useState({ total: 5, finalRound: 5 });
//   const [docsSentCount, setDocsSentCount] = useState(10);
//   const [tasks, setTasks] = useState([]);
//   const [meetings, setMeetings] = useState([]);
//   const [generatedDocs, setGeneratedDocs] = useState([]);

//   // 🔹 State for controlling meeting view expansion
//   const [showAllMeetings, setShowAllMeetings] = useState(false);

//   // 🔄 FETCH & INITIAL LOAD
//   useEffect(() => {
//     if (currentUser && currentUser.role === 'superadmin') {
//       fetchTenants();
//     }
//   }, [currentUser]);

//   const fetchTenants = async () => {
//     const localBackup = localStorage.getItem("launchos_superadmin_tenants");
//     let initialList = [];
//     if (localBackup) {
//       try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
//     }

//     try {
//       const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
//       if (res.data && Array.isArray(res.data)) {
//         const normalized = res.data.map(c => ({
//           id: c._id || c.id,
//           name: c.companyName || c.name,
//           admin: c.adminName || c.admin,
//           email: c.adminEmail || c.email,
//           status: c.status || "Active"
//         }));
//         setCompaniesList(normalized);
//         localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
//       } else {
//         setCompaniesList(initialList);
//       }
//     } catch (err) {
//       setCompaniesList(initialList);
//     }
//   };

//   const handleCreateTenant = async (e) => {
//     e.preventDefault();
//     setStatusMsg('Deploying...');
    
//     const newTenant = {
//       id: Date.now().toString(),
//       name: companyName,
//       admin: adminName,
//       email: adminEmail,
//       status: "Active"
//     };

//     const updatedList = [...companiesList, newTenant];
//     setCompaniesList(updatedList);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

//     try {
//       const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
//         companyName,
//         adminName,
//         adminEmail,
//         adminPassword
//       });
//       setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
//     } catch (err) {
//       setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
//     }

//     setCompanyName(''); setAdminName(''); setAdminEmail(''); setAdminPassword('');
//   };

//   const handleStatusChange = async (id, currentStatus) => {
//     const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
//     const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
//     setCompaniesList(updated);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));
//     try {
//       await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
//     } catch (err) {}
//   };

//   const handleDeleteTenant = async (id) => {
//     if(!window.confirm("Are you sure you want to delete this tenant?")) return;
//     const filtered = companiesList.filter(c => c.id !== id);
//     setCompaniesList(filtered);
//     localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));
//     try {
//       await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
//     } catch (err) {}
//   };

//   // 📊 REAL TIME COUNTERS AND METRICS ENGINE
//   const fetchLiveMetrics = () => {
//     const userEmail = currentUser?.email || "default_tenant";

//     // Tasks Sync
//     const savedTasks = localStorage.getItem("launchos_tasks");
//     if (savedTasks) {
//       try { setTasks(JSON.parse(savedTasks)); } catch (e) { setTasks([]); }
//     } else {
//       setTasks([
//         { id: 1, text: "Make a new hiring pipeline", tag: "GROWTH", done: true },
//         { id: 2, text: "Setup Launch OS Files", tag: "DEV", done: false },
//         { id: 3, text: "Make a workflow for the HR Desk", tag: "GROWTH", done: true },
//         { id: 4, text: "Write an offer letter for Karan Joshi", tag: "HR", done: false }
//       ]);
//     }

//     // Team Count Sync
//     const savedTeam = localStorage.getItem("teamMembers") || localStorage.getItem(`teamMembers_${userEmail}`);
//     if (savedTeam) {
//       try { setTeamCount(JSON.parse(savedTeam).length || 8); } catch (e) { setTeamCount(8); }
//     }

//     // Hiring Pipeline Sync
//     const rawCandidates = localStorage.getItem("candidates") || 
//                           localStorage.getItem("launchos_hiring") || 
//                           localStorage.getItem(`launchos_hiring_${userEmail}`) || 
//                           localStorage.getItem(`candidates_${userEmail}`);
//     if (rawCandidates) {
//       try {
//         const hiringList = JSON.parse(rawCandidates);
//         if (Array.isArray(hiringList)) {
//           const finalRoundCount = hiringList.filter(c => {
//             const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
//             return txt.includes("final") || txt.includes("offer") || txt.includes("accepted") || txt.includes("hired");
//           }).length;
//           setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount || hiringList.length });
//         }
//       } catch (err) {}
//     }

//     // Documents Sync
//     const globalDocsRaw = localStorage.getItem("launchos_documents");
//     const userDocsRaw = localStorage.getItem(`launchos_documents_${userEmail}`);
//     const generatedDocsRaw = localStorage.getItem("launchos_generated_docs");
    
//     let allParsedDocs = [];
//     if (generatedDocsRaw) {
//       try { const parsed = JSON.parse(generatedDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
//     }
//     if (userDocsRaw) {
//       try { const parsed = JSON.parse(userDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
//     }
//     if (globalDocsRaw) {
//       try { const parsed = JSON.parse(globalDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
//     }

//     const uniqueDocsMap = new Map();
//     allParsedDocs.forEach((doc, idx) => {
//       const key = `${doc.title || doc.name}_${doc.recipient || doc.for || idx}`;
//       if (!uniqueDocsMap.has(key)) {
//         uniqueDocsMap.set(key, {
//           title: doc.title || doc.name || "Completion Certificate",
//           recipient: doc.recipient || doc.for || "Mahika Nautiyal",
//           status: doc.status || "Sent",
//           date: doc.date || "02-08-2026"
//         });
//       }
//     });

//     const combinedDocs = Array.from(uniqueDocsMap.values());
//     if (combinedDocs.length > 0) {
//       setGeneratedDocs(combinedDocs);
//     } else {
//       setGeneratedDocs([
//         { title: "Completion Certificate", recipient: "Mahika Nautiyal", status: "Sent", date: "02-08-2026" },
//         { title: "Offer Letter", recipient: "Mahika Nautiyal", status: "Sent", date: "02-08-2026" },
//         { title: "Offer Letter", recipient: "Vikas Singh", status: "Sent", date: "02-08-2026" },
//         { title: "Completion Certificate", recipient: "Mahika Nautiyal", status: "Sent", date: "02-08-2026" },
//         { title: "Offer Letter", recipient: "Deepak Kumar", status: "Pending", date: "02-08-2026" },
//         { title: "NDA Agreement", recipient: "Srishti Jha", status: "Pending", date: "02-08-2026" },
//         { title: "Letter of Recommendation", recipient: "Priya Sharma", status: "Pending", date: "02-08-2026" }
//       ]);
//     }

//     const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
//     setDocsSentCount(10 + downloadedDocs);

//     // Meetings Sync
//     const savedMeets = localStorage.getItem("launchos_meetings");
//     let rawMeetings = [];
//     if (savedMeets) {
//       try { rawMeetings = JSON.parse(savedMeets); } catch (e) { rawMeetings = []; }
//     } else {
//       rawMeetings = [
//         { title: "Induction Session", time: "10:30", date: "2026-07-14", frequency: "Once", participants: "Maya Sengar, Shruti Singh, Jagat Pratap, Deepak Singh" }
//       ];
//     }

//     // 🕒 FILTER LOGIC: Hide meetings older than 7 days (1 week)
//     const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000;
//     const now = new Date().getTime();

//     const filteredMeetings = rawMeetings.filter((meet) => {
//       if (!meet.date) return true;
//       const meetTimestamp = new Date(meet.date).getTime();
//       if (isNaN(meetTimestamp)) return true;
      
//       // Check if current time has passed meeting date + 7 days
//       return now - meetTimestamp <= sevenDaysInMs;
//     });

//     setMeetings(filteredMeetings);
//   };

//   useEffect(() => {
//     fetchLiveMetrics();
//     window.addEventListener("storage", fetchLiveMetrics);
//     window.addEventListener("launchos_data_updated", fetchLiveMetrics);
//     window.addEventListener("launchos_doc_generated", fetchLiveMetrics);

//     const liveInterval = setInterval(fetchLiveMetrics, 1000);
//     return () => {
//       window.removeEventListener("storage", fetchLiveMetrics);
//       window.removeEventListener("launchos_data_updated", fetchLiveMetrics);
//       window.removeEventListener("launchos_doc_generated", fetchLiveMetrics);
//       clearInterval(liveInterval);
//     };
//   }, [currentUser]);

//   const toggleTask = (id) => {
//     const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
//     setTasks(updated);
//     localStorage.setItem("launchos_tasks", JSON.stringify(updated));
//   };

//   const getUserFirstName = () => {
//     if (currentUser?.name) return currentUser.name.split(" ")[0];
//     if (currentUser?.email) {
//       const prefix = currentUser.email.split("@")[0];
//       return prefix.charAt(0).toUpperCase() + prefix.slice(1);
//     }
//     return "Jenny";
//   };

//   const getDocThemeClass = (title = "") => {
//     const t = title.toLowerCase();
//     if (t.includes("certificate")) return "theme-purple";
//     if (t.includes("offer")) return "theme-emerald";
//     if (t.includes("nda") || t.includes("agreement")) return "theme-amber";
//     return "theme-blue";
//   };

//   // Visible meetings subset based on showAllMeetings state
//   const displayedMeetings = showAllMeetings ? meetings : meetings.slice(0, 3);

//   /* 👑 SUPERADMIN INTERFACE */
//   if (currentUser && currentUser.role === 'superadmin') {
//     return (
//       <div className="superadmin-wrapper">
//         <div className="superadmin-header">
//           <div>
//             <h1>Welcome back, Super Admin!</h1>
//             <p>Role: <span className="superadmin-badge">SUPERADMIN</span></p>
//           </div>
//           <button onClick={logoutUser} className="btn-logout">📕 Log Out Master</button>
//         </div>
//         <hr className="divider" />
//         <div className="superadmin-stats">
//           <div className="super-card primary-card">
//             <h3>Total Organizations</h3>
//             <p>{companiesList.length}</p>
//           </div>
//           <div className="super-card">
//             <h3>Platform Revenue</h3>
//             <p>$14,250</p>
//           </div>
//           <div className="super-card">
//             <h3>System Status</h3>
//             <p className="status-live">🟢 Healthy / Live</p>
//           </div>
//         </div>
//         <div className="superadmin-grid">
//           <div className="super-card form-card">
//             <h2>Onboard New Enterprise Client</h2>
//             <form onSubmit={handleCreateTenant} className="tenant-form">
//               <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required />
//               <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required />
//               <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required />
//               <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required />
//               <button type="submit" className="btn-deploy">Deploy Console</button>
//             </form>
//             {statusMsg && <p className="status-msg">{statusMsg}</p>}
//           </div>
//           <div className="super-card table-card">
//             <h2>Active Corporate Tenants</h2>
//             <table className="super-table">
//               <thead>
//                 <tr>
//                   <th>Company</th>
//                   <th>Admin User</th>
//                   <th>Status</th>
//                   <th style={{ textAlign: 'center' }}>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {companiesList.map((company) => (
//                   <tr key={company.id}>
//                     <td className="font-bold">{company.name}</td>
//                     <td>{company.admin}<br/><span className="text-muted">{company.email}</span></td>
//                     <td>
//                       <button onClick={() => handleStatusChange(company.id, company.status)} className="status-toggle-btn">
//                         {company.status || "Active"} 🔄
//                       </button>
//                     </td>
//                     <td style={{ textAlign: 'center' }}>
//                       <button onClick={() => handleDeleteTenant(company.id)} className="btn-delete">🗑️</button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   /* 👥 MAIN DASHBOARD VIEW */
//   return (
//     <div className="dashboard-container">
      
//       {/* 📍 HEADER AREA */}
//       <div className="top-header">
//         <div>
//           <h1>Dashboard</h1>
//           <p className="welcome-text">
//             Welcome back, {getUserFirstName()} !👋
//           </p>
//         </div>
//         <div className="actions">
//           <button className="btn btn-ai">Ask AI ✨</button>
//           <button className="btn btn-primary">+ New</button>
//         </div>
//       </div>

//       {/* 📊 METRICS GRID */}
//       <div className="stats-grid">
//         <div className="stat-card indigo-glow">
//           <div className="stat-card-inner">
//             <div className="stat-icon-circle indigo">👥</div>
//             <div>
//               <p className="stat-label">TEAM MEMBERS</p>
//               <h2>{teamCount}</h2>
//             </div>
//           </div>
//           <span className="sub-text">+{newTeamMembers} this month</span>
//           <div className="stat-bar indigo-bar"></div>
//         </div>

//         <div className="stat-card sky-glow">
//           <div className="stat-card-inner">
//             <div className="stat-icon-circle sky">📅</div>
//             <div>
//               <p className="stat-label">OPEN TASKS</p>
//               <h2>{tasks.filter(t => !t.done).length}</h2>
//             </div>
//           </div>
//           <span className="sub-text">2 due today</span>
//           <div className="stat-bar sky-bar"></div>
//         </div>

//         <div className="stat-card amber-glow">
//           <div className="stat-card-inner">
//             <div className="stat-icon-circle amber">💼</div>
//             <div>
//               <p className="stat-label">HIRING PIPELINE</p>
//               <h2>{hiringPipeline.total}</h2>
//             </div>
//           </div>
//           <span className="sub-text">{hiringPipeline.finalRound} in final round</span>
//           <div className="stat-bar amber-bar"></div>
//         </div>

//         <div className="stat-card emerald-glow">
//           <div className="stat-card-inner">
//             <div className="stat-icon-circle emerald">📄</div>
//             <div>
//               <p className="stat-label">DOCS SENT</p>
//               <h2>{docsSentCount}</h2>
//             </div>
//           </div>
//           <span className="sub-text">this month</span>
//           <div className="stat-bar emerald-bar"></div>
//         </div>
//       </div>

//       {/* 🎛️ MIDDLE SECTION */}
//       <div className="mid-grid">
        
//         {/* HUDDLES CARD */}
//         <div className="card shadow-card">
//           <div className="card-header">
//             <h3>🗓️ Scheduled Huddles / Meetings</h3>
//             {meetings.length > 3 && (
//               <button 
//                 className="view-all-badge" 
//                 onClick={() => setShowAllMeetings(!showAllMeetings)}
//                 style={{ cursor: 'pointer', background: 'none', border: 'none', color: '#6366f1', fontWeight: '600' }}
//               >
//                 {showAllMeetings ? "Show less" : "View all"}
//               </button>
//             )}
//           </div>

//           <div className="huddles-container">
//             {displayedMeetings.length > 0 ? (
//               displayedMeetings.map((meet, index) => (
//                 <div key={index} className="huddle-item">
//                   <div className="avatar-tag">IN</div>
//                   <div className="huddle-info">
//                     <h4>{meet.title}</h4>
//                     <p className="huddle-time">🕒 {meet.time} | 📅 {meet.date} ({meet.frequency || "Once"})</p>
//                     <p className="huddle-participants">👥 {meet.participants}</p>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <p style={{ padding: "12px", color: "#6b7280", fontSize: "14px" }}>
//                 No active scheduled huddles.
//               </p>
//             )}
//           </div>
//         </div>

//         {/* PRIORITY TASKS CARD */}
//         <div className="card shadow-card">
//           <h3 className="card-title">⭐ Priority tasks</h3>
//           <div className="tasks-list">
//             {tasks.map((task) => (
//               <div key={task.id} className="task-row">
//                 <div className="task-left">
//                   <input 
//                     type="checkbox" 
//                     checked={task.done} 
//                     onChange={() => toggleTask(task.id)}
//                     className="task-checkbox"
//                   />
//                   <span className={task.done ? 'line-through' : 'task-text'}>
//                     {task.text}
//                   </span>
//                 </div>
//                 <span className={`tag ${task.tag.toLowerCase()}`}>
//                   {task.tag}
//                 </span>
//               </div>
//             ))}
//           </div>
//         </div>

//       </div>

//       {/* 📄 RECENT DOCUMENTS GENERATED TABLE */}
//       <div className="card table-card shadow-card">
//         <div className="card-header border-bottom">
//           <h3 className="card-title">📄 Recent documents generated</h3>
//           <span className="count-pill">{generatedDocs.length} Total</span>
//         </div>

//         <table className="doc-table">
//           <thead>
//             <tr>
//               <th>DOCUMENT</th>
//               <th>RECIPIENT</th>
//               <th>STATUS</th>
//               <th style={{ textAlign: 'right', paddingRight: '20px' }}>DATE</th>
//             </tr>
//           </thead>
//           <tbody>
//             {generatedDocs.map((doc, idx) => {
//               const themeClass = getDocThemeClass(doc.title);
//               const isPending = doc.status.toLowerCase() === 'pending';

//               return (
//                 <tr key={idx} className={`doc-card-row ${themeClass}`}>
//                   {/* Document Title with Icon */}
//                   <td className="doc-title-cell">
//                     <div className="doc-icon-box">
//                       {themeClass === 'theme-purple' ? '🎓' : 
//                        themeClass === 'theme-emerald' ? '💼' : 
//                        themeClass === 'theme-amber' ? '📜' : '📄'}
//                     </div>
//                     <div className="doc-meta">
//                       <span className="doc-name-text">{doc.title}</span>
//                       <span className="doc-recipient-text">{doc.recipient}</span>
//                     </div>
//                   </td>

//                   {/* Desktop User Cell */}
//                   <td className="doc-user-cell">{doc.recipient}</td>

//                   {/* Status Badge */}
//                   <td className="doc-status-cell">
//                     <span className={`status-badge ${isPending ? 'status-pending' : 'status-sent'}`}>
//                       <span className="status-dot"></span>
//                       {isPending ? 'Pending' : 'Sent'}
//                     </span>
//                   </td>

//                   {/* Date */}
//                   <td className="doc-date-cell">
//                     <span className="date-text">{doc.date || "02-08-2026"}</span>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//     </div>
//   );
// }







import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import "../styles/dashboard.css";

export default function Dashboard() {
  const { currentUser, logoutUser } = useContext(AuthContext);

  // 👑 Superadmin States
  const [companyName, setCompanyName] = useState('');
  const [adminName, setAdminName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [companiesList, setCompaniesList] = useState([]);

  // 👥 NORMAL USER DASHBOARD REAL SYSTEM STATES
  const [teamCount, setTeamCount] = useState(8);
  const [newTeamMembers, setNewTeamMembers] = useState(2);
  const [hiringPipeline, setHiringPipeline] = useState({ total: 5, finalRound: 5 });
  const [docsSentCount, setDocsSentCount] = useState(10);
  const [tasks, setTasks] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [generatedDocs, setGeneratedDocs] = useState([]);

  // 🔹 State for controlling view expansions
  const [showAllMeetings, setShowAllMeetings] = useState(false);
  const [showAllDocs, setShowAllDocs] = useState(false);
  const [showAllTasks, setShowAllTasks] = useState(false); // 👈 New state for Tasks list

  // 🔄 FETCH & INITIAL LOAD
  useEffect(() => {
    if (currentUser && currentUser.role === 'superadmin') {
      fetchTenants();
    }
  }, [currentUser]);

  const fetchTenants = async () => {
    const localBackup = localStorage.getItem("launchos_superadmin_tenants");
    let initialList = [];
    if (localBackup) {
      try { initialList = JSON.parse(localBackup); } catch(e) { initialList = []; }
    }

    try {
      const res = await axios.get('http://localhost:5000/api/superadmin/tenants');
      if (res.data && Array.isArray(res.data)) {
        const normalized = res.data.map(c => ({
          id: c._id || c.id,
          name: c.companyName || c.name,
          admin: c.adminName || c.admin,
          email: c.adminEmail || c.email,
          status: c.status || "Active"
        }));
        setCompaniesList(normalized);
        localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(normalized));
      } else {
        setCompaniesList(initialList);
      }
    } catch (err) {
      setCompaniesList(initialList);
    }
  };

  const handleCreateTenant = async (e) => {
    e.preventDefault();
    setStatusMsg('Deploying...');
    
    const newTenant = {
      id: Date.now().toString(),
      name: companyName,
      admin: adminName,
      email: adminEmail,
      status: "Active"
    };

    const updatedList = [...companiesList, newTenant];
    setCompaniesList(updatedList);
    localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updatedList));

    try {
      const res = await axios.post('http://localhost:5000/api/superadmin/create-tenant', {
        companyName,
        adminName,
        adminEmail,
        adminPassword
      });
      setStatusMsg(`🎉 Success: ${res.data.message || 'Tenant deployed successfully!'}`);
    } catch (err) {
      setStatusMsg('🚀 Onboarded (Saved securely in Local Storage Backup)');
    }

    setCompanyName(''); setAdminName(''); setAdminEmail(''); setAdminPassword('');
  };

  const handleStatusChange = async (id, currentStatus) => {
    const nextStatus = currentStatus === "Active" ? "Trial" : currentStatus === "Trial" ? "Suspended" : "Active";
    const updated = companiesList.map(c => c.id === id ? { ...c, status: nextStatus } : c);
    setCompaniesList(updated);
    localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(updated));
    try {
      await axios.put(`http://localhost:5000/api/superadmin/tenant/${id}/status`, { status: nextStatus });
    } catch (err) {}
  };

  const handleDeleteTenant = async (id) => {
    if(!window.confirm("Are you sure you want to delete this tenant?")) return;
    const filtered = companiesList.filter(c => c.id !== id);
    setCompaniesList(filtered);
    localStorage.setItem("launchos_superadmin_tenants", JSON.stringify(filtered));
    try {
      await axios.delete(`http://localhost:5000/api/superadmin/tenant/${id}`);
    } catch (err) {}
  };

  // 📊 REAL TIME COUNTERS AND METRICS ENGINE
  const fetchLiveMetrics = () => {
    const userEmail = currentUser?.email || "default_tenant";

    // Tasks Sync
    const savedTasks = localStorage.getItem("launchos_tasks");
    if (savedTasks) {
      try { setTasks(JSON.parse(savedTasks)); } catch (e) { setTasks([]); }
    } else {
      setTasks([
        { id: 1, text: "Make a new hiring pipeline", tag: "GROWTH", done: true },
        { id: 2, text: "Setup Launch OS Files", tag: "DEV", done: false },
        { id: 3, text: "Make a workflow for the HR Desk", tag: "GROWTH", done: true },
        { id: 4, text: "Write an offer letter for Karan Joshi", tag: "HR", done: false }
      ]);
    }

    // Team Count Sync
    const savedTeam = localStorage.getItem("teamMembers") || localStorage.getItem(`teamMembers_${userEmail}`);
    if (savedTeam) {
      try { setTeamCount(JSON.parse(savedTeam).length || 8); } catch (e) { setTeamCount(8); }
    }

    // Hiring Pipeline Sync
    const rawCandidates = localStorage.getItem("candidates") || 
                          localStorage.getItem("launchos_hiring") || 
                          localStorage.getItem(`launchos_hiring_${userEmail}`) || 
                          localStorage.getItem(`candidates_${userEmail}`);
    if (rawCandidates) {
      try {
        const hiringList = JSON.parse(rawCandidates);
        if (Array.isArray(hiringList)) {
          const finalRoundCount = hiringList.filter(c => {
            const txt = String(c.pipelineStage || c.stage || c.status || "").toLowerCase();
            return txt.includes("final") || txt.includes("offer") || txt.includes("accepted") || txt.includes("hired");
          }).length;
          setHiringPipeline({ total: hiringList.length, finalRound: finalRoundCount || hiringList.length });
        }
      } catch (err) {}
    }

    // Documents Sync
    const globalDocsRaw = localStorage.getItem("launchos_documents");
    const userDocsRaw = localStorage.getItem(`launchos_documents_${userEmail}`);
    const generatedDocsRaw = localStorage.getItem("launchos_generated_docs");
    
    let allParsedDocs = [];
    if (generatedDocsRaw) {
      try { const parsed = JSON.parse(generatedDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
    }
    if (userDocsRaw) {
      try { const parsed = JSON.parse(userDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
    }
    if (globalDocsRaw) {
      try { const parsed = JSON.parse(globalDocsRaw); if (Array.isArray(parsed)) allParsedDocs = [...allParsedDocs, ...parsed]; } catch(e){}
    }

    const uniqueDocsMap = new Map();
    allParsedDocs.forEach((doc, idx) => {
      const key = `${doc.title || doc.name}_${doc.recipient || doc.for || idx}`;
      if (!uniqueDocsMap.has(key)) {
        uniqueDocsMap.set(key, {
          title: doc.title || doc.name || "Completion Certificate",
          recipient: doc.recipient || doc.for || "Mahika Nautiyal",
          status: doc.status || "Sent",
          date: doc.date || "02-08-2026"
        });
      }
    });

    const combinedDocs = Array.from(uniqueDocsMap.values());
    if (combinedDocs.length > 0) {
      setGeneratedDocs(combinedDocs);
    } else {
      setGeneratedDocs([
        { title: "Completion Certificate", recipient: "Mahika Nautiyal", status: "Sent", date: "02-08-2026" },
        { title: "Offer Letter", recipient: "Mahika Nautiyal", status: "Sent", date: "02-08-2026" },
        { title: "Offer Letter", recipient: "Vikas Singh", status: "Sent", date: "02-08-2026" },
        { title: "Completion Certificate", recipient: "Mahika Nautiyal", status: "Sent", date: "02-08-2026" },
        { title: "Offer Letter", recipient: "Deepak Kumar", status: "Pending", date: "02-08-2026" },
        { title: "NDA Agreement", recipient: "Srishti Jha", status: "Pending", date: "02-08-2026" },
        { title: "Letter of Recommendation", recipient: "Priya Sharma", status: "Pending", date: "02-08-2026" }
      ]);
    }

    const downloadedDocs = parseInt(localStorage.getItem("downloaded_docs_count") || "0", 10);
    setDocsSentCount(10 + downloadedDocs);

    // Meetings Sync
    const savedMeets = localStorage.getItem("launchos_meetings");
    let rawMeetings = [];
    if (savedMeets) {
      try { rawMeetings = JSON.parse(savedMeets); } catch (e) { rawMeetings = []; }
    } else {
      rawMeetings = [
        { title: "Induction Session", time: "10:30", date: "2026-07-14", frequency: "Once", participants: "Maya Sengar, Shruti Singh, Jagat Pratap, Deepak Singh" }
      ];
    }

    // 🕒 FILTER LOGIC: Hide meetings older than 7 days (1 week)
    const sevenDaysInMs = 7 * 24 * 60 * 60 * 1000;
    const now = new Date().getTime();

    const filteredMeetings = rawMeetings.filter((meet) => {
      if (!meet.date) return true;
      const meetTimestamp = new Date(meet.date).getTime();
      if (isNaN(meetTimestamp)) return true;
      
      // Check if current time has passed meeting date + 7 days
      return now - meetTimestamp <= sevenDaysInMs;
    });

    setMeetings(filteredMeetings);
  };

  useEffect(() => {
    fetchLiveMetrics();
    window.addEventListener("storage", fetchLiveMetrics);
    window.addEventListener("launchos_data_updated", fetchLiveMetrics);
    window.addEventListener("launchos_doc_generated", fetchLiveMetrics);

    const liveInterval = setInterval(fetchLiveMetrics, 1000);
    return () => {
      window.removeEventListener("storage", fetchLiveMetrics);
      window.removeEventListener("launchos_data_updated", fetchLiveMetrics);
      window.removeEventListener("launchos_doc_generated", fetchLiveMetrics);
      clearInterval(liveInterval);
    };
  }, [currentUser]);

  const toggleTask = (id) => {
    const updated = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
    setTasks(updated);
    localStorage.setItem("launchos_tasks", JSON.stringify(updated));
  };

  const getUserFirstName = () => {
    if (currentUser?.name) return currentUser.name.split(" ")[0];
    if (currentUser?.email) {
      const prefix = currentUser.email.split("@")[0];
      return prefix.charAt(0).toUpperCase() + prefix.slice(1);
    }
    return "Jenny";
  };

  const getDocThemeClass = (title = "") => {
    const t = title.toLowerCase();
    if (t.includes("certificate")) return "theme-purple";
    if (t.includes("offer")) return "theme-emerald";
    if (t.includes("nda") || t.includes("agreement")) return "theme-amber";
    return "theme-blue";
  };

  // Visible subsets based on states
  const displayedMeetings = showAllMeetings ? meetings : meetings.slice(0, 3);
  const displayedDocs = showAllDocs ? generatedDocs : generatedDocs.slice(0, 3);
  const displayedTasks = showAllTasks ? tasks : tasks.slice(0, 3); // 👈 Show top 3 tasks by default

  /* 👑 SUPERADMIN INTERFACE */
  if (currentUser && currentUser.role === 'superadmin') {
    return (
      <div className="superadmin-wrapper">
        <div className="superadmin-header">
          <div>
            <h1>Welcome back, Super Admin!</h1>
            <p>Role: <span className="superadmin-badge">SUPERADMIN</span></p>
          </div>
          <button onClick={logoutUser} className="btn-logout">📕 Log Out Master</button>
        </div>
        <hr className="divider" />
        <div className="superadmin-stats">
          <div className="super-card primary-card">
            <h3>Total Organizations</h3>
            <p>{companiesList.length}</p>
          </div>
          <div className="super-card">
            <h3>Platform Revenue</h3>
            <p>$14,250</p>
          </div>
          <div className="super-card">
            <h3>System Status</h3>
            <p className="status-live">🟢 Healthy / Live</p>
          </div>
        </div>
        <div className="superadmin-grid">
          <div className="super-card form-card">
            <h2>Onboard New Enterprise Client</h2>
            <form onSubmit={handleCreateTenant} className="tenant-form">
              <input type="text" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} required />
              <input type="text" placeholder="Company Admin Name" value={adminName} onChange={e => setAdminName(e.target.value)} required />
              <input type="email" placeholder="Admin Email Address" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required />
              <input type="password" placeholder="Temporary Admin Password" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required />
              <button type="submit" className="btn-deploy">Deploy Console</button>
            </form>
            {statusMsg && <p className="status-msg">{statusMsg}</p>}
          </div>
          <div className="super-card table-card">
            <h2>Active Corporate Tenants</h2>
            <table className="super-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Admin User</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'center' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {companiesList.map((company) => (
                  <tr key={company.id}>
                    <td className="font-bold">{company.name}</td>
                    <td>{company.admin}<br/><span className="text-muted">{company.email}</span></td>
                    <td>
                      <button onClick={() => handleStatusChange(company.id, company.status)} className="status-toggle-btn">
                        {company.status || "Active"} 🔄
                      </button>
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button onClick={() => handleDeleteTenant(company.id)} className="btn-delete">🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  /* 👥 MAIN DASHBOARD VIEW */
  return (
    <div className="dashboard-container">
      
      {/* 📍 HEADER AREA */}
      <div className="top-header">
        <div>
          <h1>Dashboard</h1>
          <p className="welcome-text">
            Welcome back, {getUserFirstName()} !👋
          </p>
        </div>
        <div className="actions">
          <button className="btn btn-ai">Ask AI ✨</button>
          <button className="btn btn-primary">+ New</button>
        </div>
      </div>

      {/* 📊 METRICS GRID */}
      <div className="stats-grid">
        <div className="stat-card indigo-glow">
          <div className="stat-card-inner">
            <div className="stat-icon-circle indigo">👥</div>
            <div>
              <p className="stat-label">TEAM MEMBERS</p>
              <h2>{teamCount}</h2>
            </div>
          </div>
          <span className="sub-text">+{newTeamMembers} this month</span>
          <div className="stat-bar indigo-bar"></div>
        </div>

        <div className="stat-card sky-glow">
          <div className="stat-card-inner">
            <div className="stat-icon-circle sky">📅</div>
            <div>
              <p className="stat-label">OPEN TASKS</p>
              <h2>{tasks.filter(t => !t.done).length}</h2>
            </div>
          </div>
          <span className="sub-text">2 due today</span>
          <div className="stat-bar sky-bar"></div>
        </div>

        <div className="stat-card amber-glow">
          <div className="stat-card-inner">
            <div className="stat-icon-circle amber">💼</div>
            <div>
              <p className="stat-label">HIRING PIPELINE</p>
              <h2>{hiringPipeline.total}</h2>
            </div>
          </div>
          <span className="sub-text">{hiringPipeline.finalRound} in final round</span>
          <div className="stat-bar amber-bar"></div>
        </div>

        <div className="stat-card emerald-glow">
          <div className="stat-card-inner">
            <div className="stat-icon-circle emerald">📄</div>
            <div>
              <p className="stat-label">DOCS SENT</p>
              <h2>{docsSentCount}</h2>
            </div>
          </div>
          <span className="sub-text">this month</span>
          <div className="stat-bar emerald-bar"></div>
        </div>
      </div>

      {/* 🎛️ MIDDLE SECTION */}
      <div className="mid-grid">
        
        {/* HUDDLES CARD */}
        <div className="card shadow-card">
          <div className="card-header">
            <h3>🗓️ Scheduled Huddles / Meetings</h3>
            {meetings.length > 3 && (
              <button 
                className="view-all-badge" 
                onClick={() => setShowAllMeetings(!showAllMeetings)}
                style={{ cursor: 'pointer', background: 'none', border: 'none', color: '#6366f1', fontWeight: '600' }}
              >
                {showAllMeetings ? "Show less" : "View all"}
              </button>
            )}
          </div>

          <div className="huddles-container">
            {displayedMeetings.length > 0 ? (
              displayedMeetings.map((meet, index) => (
                <div key={index} className="huddle-item">
                  <div className="avatar-tag">IN</div>
                  <div className="huddle-info">
                    <h4>{meet.title}</h4>
                    <p className="huddle-time">🕒 {meet.time} | 📅 {meet.date} ({meet.frequency || "Once"})</p>
                    <p className="huddle-participants">👥 {meet.participants}</p>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ padding: "12px", color: "#6b7280", fontSize: "14px" }}>
                No active scheduled huddles.
              </p>
            )}
          </div>
        </div>

        {/* PRIORITY TASKS CARD */}
        <div className="card shadow-card">
          <div className="card-header">
            <h3 className="card-title">⭐ Priority tasks</h3>
            {tasks.length > 3 && (
              <button 
                className="view-all-badge" 
                onClick={() => setShowAllTasks(!showAllTasks)}
                style={{ cursor: 'pointer', background: 'none', border: 'none', color: '#6366f1', fontWeight: '600' }}
              >
                {showAllTasks ? "Show less" : "View all"}
              </button>
            )}
          </div>
          <div className="tasks-list">
            {displayedTasks.map((task) => (
              <div key={task.id} className="task-row">
                <div className="task-left">
                  <input 
                    type="checkbox" 
                    checked={task.done} 
                    onChange={() => toggleTask(task.id)}
                    className="task-checkbox"
                  />
                  <span className={task.done ? 'line-through' : 'task-text'}>
                    {task.text}
                  </span>
                </div>
                <span className={`tag ${task.tag.toLowerCase()}`}>
                  {task.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 📄 RECENT DOCUMENTS GENERATED TABLE */}
      <div className="card table-card shadow-card">
        <div className="card-header border-bottom">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h3 className="card-title">📄 Recent documents generated</h3>
            <span className="count-pill">{generatedDocs.length} Total</span>
          </div>
          {generatedDocs.length > 3 && (
            <button 
              className="view-all-badge" 
              onClick={() => setShowAllDocs(!showAllDocs)}
              style={{ cursor: 'pointer', background: 'none', border: 'none', color: '#6366f1', fontWeight: '600' }}
            >
              {showAllDocs ? "Show less" : "View all"}
            </button>
          )}
        </div>

        <table className="doc-table">
          <thead>
            <tr>
              <th>DOCUMENT</th>
              <th>RECIPIENT</th>
              <th>STATUS</th>
              <th style={{ textAlign: 'right', paddingRight: '20px' }}>DATE</th>
            </tr>
          </thead>
          <tbody>
            {displayedDocs.map((doc, idx) => {
              const themeClass = getDocThemeClass(doc.title);
              const isPending = doc.status.toLowerCase() === 'pending';

              return (
                <tr key={idx} className={`doc-card-row ${themeClass}`}>
                  {/* Document Title with Icon */}
                  <td className="doc-title-cell">
                    <div className="doc-icon-box">
                      {themeClass === 'theme-purple' ? '🎓' : 
                       themeClass === 'theme-emerald' ? '💼' : 
                       themeClass === 'theme-amber' ? '📜' : '📄'}
                    </div>
                    <div className="doc-meta">
                      <span className="doc-name-text">{doc.title}</span>
                      <span className="doc-recipient-text">{doc.recipient}</span>
                    </div>
                  </td>

                  {/* Desktop User Cell */}
                  <td className="doc-user-cell">{doc.recipient}</td>

                  {/* Status Badge */}
                  <td className="doc-status-cell">
                    <span className={`status-badge ${isPending ? 'status-pending' : 'status-sent'}`}>
                      <span className="status-dot"></span>
                      {isPending ? 'Pending' : 'Sent'}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="doc-date-cell">
                    <span className="date-text">{doc.date || "02-08-2026"}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
}