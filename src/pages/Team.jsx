// import React, { useState, useContext } from "react";
// import "../styles/team.css";
// import { TeamContext } from "../context/TeamContext";
// import { Mail, Phone, Calendar, Edit2, Trash2, Plus, Users, X } from "lucide-react";

// const Team = () => {
//   const { members = [], setMembers } = useContext(TeamContext);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedMember, setSelectedMember] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     role: "",
//     email: "",
//     phone: "",
//     status: "Active",
//     joinedDate: "",
//   });

//   // 🌟 Expanded 6-Color Premium Solid Corporate Palette (High Contrast + White Text)
//   const AVATAR_THEMES = [
//     { bg: "#1e40af", text: "#ffffff", border: "#1d4ed8" }, // Deep Sapphire Blue
//     { bg: "#b45309", text: "#ffffff", border: "#d97706" }, // Intense Solar Yellow / Dark Amber
//     { bg: "#065f46", text: "#ffffff", border: "#047857" }, // Forest Emerald Green
//     { bg: "#be123c", text: "#ffffff", border: "#e11d48" }, // Crimson Rose / Royal Pink
//     { bg: "#c2410c", text: "#ffffff", border: "#ea580c" }, // Deep Sun-Kissed Orange
//     { bg: "#5b21b6", text: "#ffffff", border: "#6d28d9" }, // Royal Amethyst Purple
//   ];

//   // Logic to consistently assign a unique color theme based on member ID
//   const getAvatarStyle = (id) => {
//     const index = id ? Math.abs(id) % AVATAR_THEMES.length : 0;
//     return AVATAR_THEMES[index];
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSaveMember = () => {
//     if (!form.name || !form.email) return;

//     if (isEditing) {
//       const updatedMembers = members.map((m) =>
//         m.id === selectedMember.id ? { ...m, ...form } : m
//       );
//       setMembers(updatedMembers);
//       setSelectedMember({ ...selectedMember, ...form });
//     } else {
//       const newMember = {
//         id: Date.now(),
//         ...form,
//       };
//       setMembers([...members, newMember]);
//     }
//     closeModalHandler();
//   };

//   const handleEditClick = () => {
//     setIsEditing(true);
//     setForm({
//       name: selectedMember.name,
//       role: selectedMember.role,
//       email: selectedMember.email,
//       phone: selectedMember.phone,
//       status: selectedMember.status,
//       joinedDate: selectedMember.joinedDate || "",
//     });
//     setShowModal(true);
//   };

//   const handleDeleteClick = (id) => {
//     const confirmDelete = window.confirm("Are you sure you want to remove this member?");
//     if (confirmDelete) {
//       const filteredMembers = members.filter((m) => m.id !== id);
//       setMembers(filteredMembers);
//       setSelectedMember(null);
//     }
//   };

//   const closeModalHandler = () => {
//     setShowModal(false);
//     setIsEditing(false);
//     setForm({ name: "", role: "", email: "", phone: "", status: "Active", joinedDate: "" });
//   };

//   const getInitials = (member) =>
//     member.name?.split(" ").map((n) => n[0]).join("").toUpperCase();

//   const getStatusClass = (status) => status.toLowerCase().replace(" ", "-");

//   return (
//     <div className="team-container-v3">
//       {/* HEADER SECTION */}
//       <div className="top-header-team">
//         <div className="header-title-block">
//           <div className="icon-badge-core">
//             <Users size={22} />
//           </div>
//           <div>
//             <h1>Teams & Roles</h1>
//             <p className="sub-text-telemetry">Manage workspace access, operational roles, and sync status</p>
//           </div>
//         </div>
//         <button className="btn-primary-action" onClick={() => setShowModal(true)}>
//           <Plus size={16} /> Add Member
//         </button>
//       </div>

//       {/* CORE CARDS GRID */}
//       <div className="team-grid-layout">
//         {members.map((member) => {
//           const avatarStyle = getAvatarStyle(member.id);
//           return (
//             <div
//               key={member.id}
//               className={`team-card-v3 ${selectedMember?.id === member.id ? "row-focused-active" : ""}`}
//               onClick={() => setSelectedMember(member)}
//             >
//               <div 
//                 className="avatar-initials-circle"
//                 style={{ 
//                   backgroundColor: avatarStyle.bg, 
//                   color: avatarStyle.text,
//                   border: `2px solid ${avatarStyle.border}` 
//                 }}
//               >
//                 {getInitials(member)}
//               </div>
//               <h3>{member.name}</h3>
//               <p className="role-text-label">{member.role}</p>
//               <span className={`status-pill-v3 ${getStatusClass(member.status)}`}>
//                 <span className="status-dot"></span>
//                 {member.status}
//               </span>
//             </div>
//           );
//         })}
//       </div>

//       {/* PREMIUM SLIDING SIDE DRAWER */}
//       {selectedMember && (
//         <>
//           <div className="profile-drawer-overlay" onClick={() => setSelectedMember(null)} />
//           <div className="profile-drawer-panel">
//             {/* Header */}
//             <div className="drawer-header-panel">
//               <div className="drawer-user-meta">
//                 <div 
//                   className="drawer-avatar-large"
//                   style={{
//                     backgroundColor: getAvatarStyle(selectedMember.id).bg,
//                     color: getAvatarStyle(selectedMember.id).text,
//                     border: `2px solid ${getAvatarStyle(selectedMember.id).border}`
//                   }}
//                 >
//                   {getInitials(selectedMember)}
//                 </div>
//                 <div>
//                   <h2>{selectedMember.name}</h2>
//                   <p className="drawer-subtitle">{selectedMember.role}</p>
//                 </div>
//               </div>
//               <button className="close-btn-premium" onClick={() => setSelectedMember(null)}>
//                 <X size={16} />
//               </button>
//             </div>

//             {/* Body Info */}
//             <div className="drawer-body-content">
//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Contact & Meta Vectors</span>
//                 <div className="telemetry-data-list">
//                   <div className="meta-info-item-v3 email-accent">
//                     <Mail size={16} />
//                     <div>
//                       <label>Email Address</label>
//                       <span>{selectedMember.email}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 phone-accent">
//                     <Phone size={16} />
//                     <div>
//                       <label>Contact Line</label>
//                       <span>{selectedMember.phone || "Not Provided"}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 calendar-accent">
//                     <Calendar size={16} />
//                     <div>
//                       <label>Joined Date</label>
//                       <span>{selectedMember.joinedDate || "N/A"}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Operational Status</span>
//                 <span className={`status-pill-v3 large-pill ${getStatusClass(selectedMember.status)}`}>
//                   <span className="status-dot"></span>
//                   {selectedMember.status}
//                 </span>
//               </div>
//             </div>

//             {/* Sticky Action Footer Panel */}
//             <div className="drawer-footer-panel">
//               <div className="control-action-dual-row">
//                 <button className="btn-secondary-v3 delete-action" onClick={() => handleDeleteClick(selectedMember.id)}>
//                   <Trash2 size={14} /> Delete Member
//                 </button>
//                 <button className="btn-primary-v3 edit-action-highlight" onClick={handleEditClick}>
//                   <Edit2 size={14} /> Edit Details
//                 </button>
//               </div>
//             </div>
//           </div>
//         </>
//       )}

//       {/* DIALOG MODAL LAYOUT */}
//       {showModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3">
//             <div className="modal-header-v3">
//               <h3>{isEditing ? "Edit Member Details" : "Add New Member"}</h3>
//             </div>
//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3">
//                 <label>Full Name</label>
//                 <input type="text" name="name" placeholder="e.g. Adit Sharma" value={form.name} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Role</label>
//                 <input type="text" name="role" placeholder="e.g. AI Engineer" value={form.role} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Email Address</label>
//                 <input type="email" name="email" placeholder="name@company.com" value={form.email} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Phone Number</label>
//                 <input type="text" name="phone" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Joined Date</label>
//                 <input type="date" name="joinedDate" value={form.joinedDate} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Status Matrix</label>
//                 <select name="status" value={form.status} onChange={handleChange}>
//                   <option value="Active">Active</option>
//                   <option value="Remote">Remote</option>
//                   <option value="On Leave">On Leave</option>
//                   <option value="In Office">In Office</option>
//                 </select>
//               </div>
//             </div>
//             <div className="modal-footer-v3">
//               <button className="btn-secondary-v3-modal" onClick={closeModalHandler}>Cancel</button>
//               <button className="btn-primary-v3-modal" onClick={handleSaveMember}>
//                 {isEditing ? "Save Changes" : "Create Member"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Team;


// import React, { useState, useContext, useEffect } from "react";
// import "../styles/team.css";
// import { TeamContext } from "../context/TeamContext";
// import { Mail, Phone, Calendar, Edit2, Trash2, Plus, Users, X } from "lucide-react";

// const Team = () => {
//   const { members = [], setMembers } = useContext(TeamContext);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedMember, setSelectedMember] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     role: "",
//     email: "",
//     phone: "",
//     status: "Active",
//     joinedDate: "",
//   });

//   // 📡 Keep Context state seamlessly bound with localStorage pipeline
//   useEffect(() => {
//     if (members) {
//       localStorage.setItem("teamMembers", JSON.stringify(members));
//     }
//   }, [members]);

//   // Listen to external cross-tab or global state changes for data integrity
//   useEffect(() => {
//     const handleStorageChange = (e) => {
//       if (e.key === "teamMembers" && e.newValue) {
//         setMembers(JSON.parse(e.newValue));
//       }
//     };
//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, [setMembers]);

//   // 🌟 Expanded 6-Color Premium Solid Corporate Palette
//   const AVATAR_THEMES = [
//     { bg: "#1e40af", text: "#ffffff", border: "#1d4ed8" }, 
//     { bg: "#b45309", text: "#ffffff", border: "#d97706" }, 
//     { bg: "#065f46", text: "#ffffff", border: "#047857" }, 
//     { bg: "#be123c", text: "#ffffff", border: "#e11d48" }, 
//     { bg: "#c2410c", text: "#ffffff", border: "#ea580c" }, 
//     { bg: "#5b21b6", text: "#ffffff", border: "#6d28d9" }, 
//   ];

//   const getAvatarStyle = (id) => {
//     const index = id ? Math.abs(id) % AVATAR_THEMES.length : 0;
//     return AVATAR_THEMES[index];
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSaveMember = () => {
//     if (!form.name || !form.email) return;

//     if (isEditing) {
//       const updatedMembers = members.map((m) =>
//         m.id === selectedMember.id ? { ...m, ...form } : m
//       );
//       setMembers(updatedMembers);
//       setSelectedMember({ ...selectedMember, ...form });
//     } else {
//       const newMember = {
//         id: Date.now(),
//         ...form,
//       };
//       setMembers([...members, newMember]);
//     }
//     closeModalHandler();
//   };

//   const handleEditClick = () => {
//     setIsEditing(true);
//     setForm({
//       name: selectedMember.name,
//       role: selectedMember.role,
//       email: selectedMember.email,
//       phone: selectedMember.phone,
//       status: selectedMember.status,
//       joinedDate: selectedMember.joinedDate || "",
//     });
//     setShowModal(true);
//   };

//   const handleDeleteClick = (id) => {
//     const confirmDelete = window.confirm("Are you sure you want to remove this member?");
//     if (confirmDelete) {
//       const filteredMembers = members.filter((m) => m.id !== id);
//       setMembers(filteredMembers);
//       setSelectedMember(null);
//     }
//   };

//   const closeModalHandler = () => {
//     setShowModal(false);
//     setIsEditing(false);
//     setForm({ name: "", role: "", email: "", phone: "", status: "Active", joinedDate: "" });
//   };

//   const getInitials = (member) =>
//     member.name?.split(" ").map((n) => n[0]).join("").toUpperCase();

//   const getStatusClass = (status) => status.toLowerCase().replace(" ", "-");

//   return (
//     <div className="team-container-v3">
//       {/* HEADER SECTION */}
//       <div className="top-header-team">
//         <div className="header-title-block">
//           <div className="icon-badge-core">
//             <Users size={22} />
//           </div>
//           <div>
//             <h1>Teams & Roles</h1>
//             <p className="sub-text-telemetry">Manage workspace access, operational roles, and sync status</p>
//           </div>
//         </div>
//         <button className="btn-primary-action" onClick={() => setShowModal(true)}>
//           <Plus size={16} /> Add Member
//         </button>
//       </div>

//       {/* CORE CARDS GRID */}
//       <div className="team-grid-layout">
//         {members.map((member) => {
//           const avatarStyle = getAvatarStyle(member.id);
//           return (
//             <div
//               key={member.id}
//               className={`team-card-v3 ${selectedMember?.id === member.id ? "row-focused-active" : ""}`}
//               onClick={() => setSelectedMember(member)}
//             >
//               <div 
//                 className="avatar-initials-circle"
//                 style={{ 
//                   backgroundColor: avatarStyle.bg, 
//                   color: avatarStyle.text,
//                   border: `2px solid ${avatarStyle.border}` 
//                 }}
//               >
//                 {getInitials(member)}
//               </div>
//               <h3>{member.name}</h3>
//               <p className="role-text-label">{member.role}</p>
//               <span className={`status-pill-v3 ${getStatusClass(member.status)}`}>
//                 <span className="status-dot"></span>
//                 {member.status}
//               </span>
//             </div>
//           );
//         })}
//       </div>

//       {/* PREMIUM SLIDING SIDE DRAWER */}
//       {selectedMember && (
//         <>
//           <div className="profile-drawer-overlay" onClick={() => setSelectedMember(null)} />
//           <div className="profile-drawer-panel">
//             <div className="drawer-header-panel">
//               <div className="drawer-user-meta">
//                 <div 
//                   className="drawer-avatar-large"
//                   style={{
//                     backgroundColor: getAvatarStyle(selectedMember.id).bg,
//                     color: getAvatarStyle(selectedMember.id).text,
//                     border: `2px solid ${getAvatarStyle(selectedMember.id).border}`
//                   }}
//                 >
//                   {getInitials(selectedMember)}
//                 </div>
//                 <div>
//                   <h2>{selectedMember.name}</h2>
//                   <p className="drawer-subtitle">{selectedMember.role}</p>
//                 </div>
//               </div>
//               <button className="close-btn-premium" onClick={() => setSelectedMember(null)}>
//                 <X size={16} />
//               </button>
//             </div>

//             <div className="drawer-body-content">
//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Contact & Meta Vectors</span>
//                 <div className="telemetry-data-list">
//                   <div className="meta-info-item-v3 email-accent">
//                     <Mail size={16} />
//                     <div>
//                       <label>Email Address</label>
//                       <span>{selectedMember.email}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 phone-accent">
//                     <Phone size={16} />
//                     <div>
//                       <label>Contact Line</label>
//                       <span>{selectedMember.phone || "Not Provided"}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 calendar-accent">
//                     <Calendar size={16} />
//                     <div>
//                       <label>Joined Date</label>
//                       <span>{selectedMember.joinedDate || "N/A"}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Operational Status</span>
//                 <span className={`status-pill-v3 large-pill ${getStatusClass(selectedMember.status)}`}>
//                   <span className="status-dot"></span>
//                   {selectedMember.status}
//                 </span>
//               </div>
//             </div>

//             <div className="drawer-footer-panel">
//               <div className="control-action-dual-row">
//                 <button className="btn-secondary-v3 delete-action" onClick={() => handleDeleteClick(selectedMember.id)}>
//                   <Trash2 size={14} /> Delete Member
//                 </button>
//                 <button className="btn-primary-v3 edit-action-highlight" onClick={handleEditClick}>
//                   <Edit2 size={14} /> Edit Details
//                 </button>
//               </div>
//             </div>
//           </div>
//         </>
//       )}

//       {/* DIALOG MODAL LAYOUT */}
//       {showModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3">
//             <div className="modal-header-v3">
//               <h3>{isEditing ? "Edit Member Details" : "Add New Member"}</h3>
//             </div>
//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3">
//                 <label>Full Name</label>
//                 <input type="text" name="name" placeholder="e.g. Adit Sharma" value={form.name} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Role</label>
//                 <input type="text" name="role" placeholder="e.g. AI Engineer" value={form.role} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Email Address</label>
//                 <input type="email" name="email" placeholder="name@company.com" value={form.email} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Phone Number</label>
//                 <input type="text" name="phone" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Joined Date</label>
//                 <input type="date" name="joinedDate" value={form.joinedDate} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Status Matrix</label>
//                 <select name="status" value={form.status} onChange={handleChange}>
//                   <option value="Active">Active</option>
//                   <option value="Remote">Remote</option>
//                   <option value="On Leave">On Leave</option>
//                   <option value="In Office">In Office</option>
//                 </select>
//               </div>
//             </div>
//             <div className="modal-footer-v3">
//               <button className="btn-secondary-v3-modal" onClick={closeModalHandler}>Cancel</button>
//               <button className="btn-primary-v3-modal" onClick={handleSaveMember}>
//                 {isEditing ? "Save Changes" : "Create Member"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Team;   


// import React, { useState, useContext, useEffect } from "react";
// import "../styles/team.css";
// import { TeamContext } from "../context/TeamContext";
// import { Mail, Phone, Calendar, Edit2, Trash2, Plus, Users, X } from "lucide-react";

// const Team = () => {
//   const { members = [], setMembers } = useContext(TeamContext);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedMember, setSelectedMember] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     role: "",
//     email: "",
//     phone: "",
//     status: "Active",
//     joinedDate: "",
//   });

//   // 📡 Strict Save: Local storage tabhi override hoga jab actual data length hogi
//   useEffect(() => {
//     if (members && members.length > 0) {
//       localStorage.setItem("teamMembers", JSON.stringify(members));
//     }
//   }, [members]);

//   // Cross-tab synchronization logic
//   useEffect(() => {
//     const handleStorageChange = (e) => {
//       if (e.key === "teamMembers" && e.newValue) {
//         try {
//           setMembers(JSON.parse(e.newValue));
//         } catch (err) {
//           console.error("Error parsing localStorage change:", err);
//         }
//       }
//     };
//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, [setMembers]);

//   // Premium Corporate Color Palette
//   const AVATAR_THEMES = [
//     { bg: "#1e40af", text: "#ffffff", border: "#1d4ed8" }, 
//     { bg: "#b45309", text: "#ffffff", border: "#d97706" }, 
//     { bg: "#065f46", text: "#ffffff", border: "#047857" }, 
//     { bg: "#be123c", text: "#ffffff", border: "#e11d48" }, 
//     { bg: "#c2410c", text: "#ffffff", border: "#ea580c" }, 
//     { bg: "#5b21b6", text: "#ffffff", border: "#6d28d9" }, 
//   ];

//   const getAvatarStyle = (id) => {
//     if (!id) return AVATAR_THEMES[0];
//     const index = Math.abs(Number(id)) % AVATAR_THEMES.length;
//     return AVATAR_THEMES[isNaN(index) ? 0 : index] || AVATAR_THEMES[0];
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSaveMember = () => {
//     if (!form.name || !form.email) return;

//     if (isEditing) {
//       const updatedMembers = members.map((m) =>
//         m.id === selectedMember.id ? { ...m, ...form } : m
//       );
//       setMembers(updatedMembers);
//       setSelectedMember({ ...selectedMember, ...form });
//     } else {
//       const newMember = {
//         id: Date.now(),
//         ...form,
//       };
//       setMembers([...members, newMember]);
//     }
//     closeModalHandler();
//   };

//   const handleEditClick = () => {
//     if (!selectedMember) return;
//     setIsEditing(true);
//     setForm({
//       name: selectedMember.name || "",
//       role: selectedMember.role || "",
//       email: selectedMember.email || "",
//       phone: selectedMember.phone || "",
//       status: selectedMember.status || "Active",
//       joinedDate: selectedMember.joinedDate || "",
//     });
//     setShowModal(true);
//   };

//   const handleDeleteClick = (id) => {
//     if (!id) return;
//     const confirmDelete = window.confirm("Are you sure you want to remove this member?");
//     if (confirmDelete) {
//       const filteredMembers = members.filter((m) => m.id !== id);
//       setMembers(filteredMembers);
//       setSelectedMember(null);
//       if (filteredMembers.length === 0) {
//         localStorage.removeItem("teamMembers");
//       }
//     }
//   };

//   const closeModalHandler = () => {
//     setShowModal(false);
//     setIsEditing(false);
//     setForm({ name: "", role: "", email: "", phone: "", status: "Active", joinedDate: "" });
//   };

//   const getInitials = (member) => {
//     if (!member || !member.name) return "??";
//     return member.name.trim().split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
//   };

//   const getStatusClass = (status) => {
//     if (!status) return "active";
//     return status.toLowerCase().replace(" ", "-");
//   };

//   const drawerAvatarStyle = selectedMember ? getAvatarStyle(selectedMember.id) : AVATAR_THEMES[0];

//   return (
//     <div className="team-container-v3">
//       {/* HEADER */}
//       <div className="top-header-team">
//         <div className="header-title-block">
//           <div className="icon-badge-core">
//             <Users size={22} />
//           </div>
//           <div>
//             <h1>Teams & Roles</h1>
//             <p className="sub-text-telemetry">Manage workspace access, operational roles, and sync status</p>
//           </div>
//         </div>
//         <button className="btn-primary-action" onClick={() => setShowModal(true)}>
//           <Plus size={16} /> Add Member
//         </button>
//       </div>

//       {/* CARDS GRID */}
//       <div className="team-grid-layout">
//         {members && members.length > 0 ? (
//           members.map((member) => {
//             if (!member) return null;
//             const avatarStyle = getAvatarStyle(member.id);
//             return (
//               <div
//                 key={member.id}
//                 className={`team-card-v3 ${selectedMember?.id === member.id ? "row-focused-active" : ""}`}
//                 onClick={() => setSelectedMember(member)}
//               >
//                 <div 
//                   className="avatar-initials-circle"
//                   style={{ 
//                     backgroundColor: avatarStyle.bg, 
//                     color: avatarStyle.text,
//                     border: `2px solid ${avatarStyle.border}` 
//                   }}
//                 >
//                   {getInitials(member)}
//                 </div>
//                 <h3>{member.name || "Unnamed Member"}</h3>
//                 <p className="role-text-label">{member.role || "No Role Assigned"}</p>
//                 <span className={`status-pill-v3 ${getStatusClass(member.status)}`}>
//                   <span className="status-dot"></span>
//                   {member.status || "Active"}
//                 </span>
//               </div>
//             );
//           })
//         ) : (
//           <div className="no-records-fallback" style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", color: "#64748b" }}>
//             <p>No team members deployed. Click 'Add Member' to spin up access records.</p>
//           </div>
//         )}
//       </div>

//       {/* PREMIUM SLIDING SIDE DRAWER */}
//       {selectedMember && (
//         <>
//           <div className="profile-drawer-overlay" onClick={() => setSelectedMember(null)} />
//           <div className="profile-drawer-panel">
//             <div className="drawer-header-panel">
//               <div className="drawer-user-meta">
//                 <div 
//                   className="drawer-avatar-large"
//                   style={{
//                     backgroundColor: drawerAvatarStyle.bg,
//                     color: drawerAvatarStyle.text,
//                     border: `2px solid ${drawerAvatarStyle.border}`
//                   }}
//                 >
//                   {getInitials(selectedMember)}
//                 </div>
//                 <div>
//                   <h2>{selectedMember.name || "Unnamed Member"}</h2>
//                   <p className="drawer-subtitle">{selectedMember.role || "No Role Assigned"}</p>
//                 </div>
//               </div>
//               <button className="close-btn-premium" onClick={() => setSelectedMember(null)}>
//                 <X size={16} />
//               </button>
//             </div>

//             <div className="drawer-body-content">
//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Contact & Meta Vectors</span>
//                 <div className="telemetry-data-list">
//                   <div className="meta-info-item-v3 email-accent">
//                     <Mail size={16} />
//                     <div>
//                       <label>Email Address</label>
//                       <span>{selectedMember.email || "Not Provided"}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 phone-accent">
//                     <Phone size={16} />
//                     <div>
//                       <label>Contact Line</label>
//                       <span>{selectedMember.phone || "Not Provided"}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 calendar-accent">
//                     <Calendar size={16} />
//                     <div>
//                       <label>Joined Date</label>
//                       <span>{selectedMember.joinedDate || "N/A"}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Operational Status</span>
//                 <span className={`status-pill-v3 large-pill ${getStatusClass(selectedMember.status)}`}>
//                   <span className="status-dot"></span>
//                   {selectedMember.status || "Active"}
//                 </span>
//               </div>
//             </div>

//             <div className="drawer-footer-panel">
//               <div className="control-action-dual-row">
//                 <button className="btn-secondary-v3 delete-action" onClick={() => handleDeleteClick(selectedMember.id)}>
//                   <Trash2 size={14} /> Delete Member
//                 </button>
//                 <button className="btn-primary-v3 edit-action-highlight" onClick={handleEditClick}>
//                   <Edit2 size={14} /> Edit Details
//                 </button>
//               </div>
//             </div>
//           </div>
//         </>
//       )}

//       {/* DIALOG MODAL LAYOUT */}
//       {showModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3">
//             <div className="modal-header-v3">
//               <h3>{isEditing ? "Edit Member Details" : "Add New Member"}</h3>
//             </div>
//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3">
//                 <label>Full Name</label>
//                 <input type="text" name="name" placeholder="e.g. Adit Sharma" value={form.name} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Role</label>
//                 <input type="text" name="role" placeholder="e.g. AI Engineer" value={form.role} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Email Address</label>
//                 <input type="email" name="email" placeholder="name@company.com" value={form.email} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Phone Number</label>
//                 <input type="text" name="phone" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Joined Date</label>
//                 <input type="date" name="joinedDate" value={form.joinedDate} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Status Matrix</label>
//                 <select name="status" value={form.status} onChange={handleChange}>
//                   <option value="Active">Active</option>
//                   <option value="Remote">Remote</option>
//                   <option value="On Leave">On Leave</option>
//                   <option value="In Office">In Office</option>
//                 </select>
//               </div>
//             </div>
//             <div className="modal-footer-v3">
//               <button className="btn-secondary-v3-modal" onClick={closeModalHandler}>Cancel</button>
//               <button className="btn-primary-v3-modal" onClick={handleSaveMember}>
//                 {isEditing ? "Save Changes" : "Create Member"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Team;




// import React, { useState, useContext, useEffect } from "react";
// import "../styles/team.css";
// import { TeamContext } from "../context/TeamContext";
// import { Mail, Phone, Calendar, Edit2, Trash2, Plus, Users, X } from "lucide-react";

// const Team = () => {
//   const { members = [], setMembers } = useContext(TeamContext);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedMember, setSelectedMember] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     role: "",
//     email: "",
//     phone: "",
//     status: "Active",
//     joinedDate: "",
//   });

//   // 📡 Keep Context state bound with localStorage
//   // useEffect(() => {
//   //   if (members && members.length > 0) {
//   //     localStorage.setItem("teamMembers", JSON.stringify(members));
//   //   }
//   // }, [members]);

//   // 📡 Keep Context state bound with localStorage (Unrestricted for edits)
//   useEffect(() => {
//     if (members) {
//       localStorage.setItem("teamMembers", JSON.stringify(members));
//     }
//   }, [members]);

//   // Listen to external storage events
//   useEffect(() => {
//     const handleStorageChange = (e) => {
//       if (e.key === "teamMembers" && e.newValue) {
//         try {
//           setMembers(JSON.parse(e.newValue));
//         } catch (err) {
//           console.error("Error parsing localStorage teamMembers:", err);
//         }
//       }
//     };
//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, [setMembers]);

//   const AVATAR_THEMES = [
//     { bg: "#1e40af", text: "#ffffff", border: "#1d4ed8" }, 
//     { bg: "#b45309", text: "#ffffff", border: "#d97706" }, 
//     { bg: "#065f46", text: "#ffffff", border: "#047857" }, 
//     { bg: "#be123c", text: "#ffffff", border: "#e11d48" }, 
//     { bg: "#c2410c", text: "#ffffff", border: "#ea580c" }, 
//     { bg: "#5b21b6", text: "#ffffff", border: "#6d28d9" }, 
//   ];

//   // 🔥 CRITICAL CRASH RECTIFICATION: Safe avatar engine wrapper
//   const getAvatarStyle = (id) => {
//     if (!id) return AVATAR_THEMES[0];
//     const hash = typeof id === "string" ? id.charCodeAt(0) : Number(id);
//     const index = Math.abs(hash || 0) % AVATAR_THEMES.length;
//     return AVATAR_THEMES[index] || AVATAR_THEMES[0];
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // const handleSaveMember = () => {
//   //   if (!form.name || !form.email) return;

//   //   if (isEditing) {
//   //     const updatedMembers = members.map((m) =>
//   //       m.id === selectedMember.id ? { ...m, ...form } : m
//   //     );
//   //     setMembers(updatedMembers);
//   //     setSelectedMember({ ...selectedMember, ...form });
//   //   } else {
//   //     const newMember = {
//   //       id: Date.now(),
//   //       ...form,
//   //     };
//   //     setMembers([...members, newMember]);
//   //   }
//   //   closeModalHandler();
//   // };


//   const handleSaveMember = () => {
//     if (!form.name || !form.email) return;

//     if (isEditing) {
//       // 1. Array map karke update karo
//       const updatedMembers = members.map((m) =>
//         m.id === selectedMember.id ? { ...m, ...form } : m
//       );
      
//       // 2. State update karo
//       setMembers(updatedMembers);
      
//       // 3. 🎯 CRITICAL FIX: Drawer ke andar ka content real-time update ho sake
//       setSelectedMember({ ...selectedMember, ...form });
      
//       // 4. 🎯 FORCE SYNC: Bina wait kiye explicitly local storage mein save karo
//       localStorage.setItem("teamMembers", JSON.stringify(updatedMembers));
//     } else {
//       const newMember = {
//         id: Date.now(),
//         ...form,
//       };
//       const updatedMembers = [...members, newMember];
//       setMembers(updatedMembers);
//       localStorage.setItem("teamMembers", JSON.stringify(updatedMembers));
//     }
//     closeModalHandler();
//   };

//   const handleEditClick = () => {
//     if (!selectedMember) return;
//     setIsEditing(true);
//     setForm({
//       name: selectedMember.name || "",
//       role: selectedMember.role || "",
//       email: selectedMember.email || "",
//       phone: selectedMember.phone || "",
//       status: selectedMember.status || "Active",
//       joinedDate: selectedMember.joinedDate || "",
//     });
//     setShowModal(true);
//   };

//   const handleDeleteClick = (id) => {
//     if (!id) return;
//     const confirmDelete = window.confirm("Are you sure you want to remove this member?");
//     if (confirmDelete) {
//       const filteredMembers = members.filter((m) => m.id !== id);
//       setMembers(filteredMembers);
//       setSelectedMember(null);
//     }
//   };

//   const closeModalHandler = () => {
//     setShowModal(false);
//     setIsEditing(false);
//     setForm({ name: "", role: "", email: "", phone: "", status: "Active", joinedDate: "" });
//   };

//   const getInitials = (member) => {
//     if (!member || !member.name) return "??";
//     return member.name.trim().split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
//   };

//   const getStatusClass = (status) => {
//     if (!status) return "active";
//     return status.toLowerCase().replace(" ", "-");
//   };

//   const drawerAvatarStyle = selectedMember ? getAvatarStyle(selectedMember.id) : AVATAR_THEMES[0];

//   return (
//     <div className="team-container-v3">
//       {/* HEADER SECTION */}
//       <div className="top-header-team">
//         <div className="header-title-block">
//           <div className="icon-badge-core">
//             <Users size={22} />
//           </div>
//           <div>
//             <h1>Teams & Roles</h1>
//             <p className="sub-text-telemetry">Manage workspace access, operational roles, and sync status</p>
//           </div>
//         </div>
//         <button className="btn-primary-action" onClick={() => setShowModal(true)}>
//           <Plus size={16} /> Add Member
//         </button>
//       </div>

//       {/* CORE CARDS GRID */}
//       <div className="team-grid-layout">
//         {members && members.length > 0 ? (
//           members.map((member) => {
//             if (!member) return null;
//             const avatarStyle = getAvatarStyle(member.id);
//             return (
//               <div
//                 key={member.id}
//                 className={`team-card-v3 ${selectedMember?.id === member.id ? "row-focused-active" : ""}`}
//                 onClick={() => setSelectedMember(member)}
//               >
//                 <div 
//                   className="avatar-initials-circle"
//                   style={{ 
//                     backgroundColor: avatarStyle.bg, 
//                     color: avatarStyle.text,
//                     border: `2px solid ${avatarStyle.border}` 
//                   }}
//                 >
//                   {getInitials(member)}
//                 </div>
//                 <h3>{member.name || "Unnamed Member"}</h3>
//                 <p className="role-text-label">{member.role || "No Role Assigned"}</p>
//                 <span className={`status-pill-v3 ${getStatusClass(member.status)}`}>
//                   <span className="status-dot"></span>
//                   {member.status || "Active"}
//                 </span>
//               </div>
//             );
//           })
//         ) : (
//           <div className="no-records-fallback" style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", color: "#64748b" }}>
//             <p>No team members deployed. Click 'Add Member' to spin up access records.</p>
//           </div>
//         )}
//       </div>

//       {/* PREMIUM SLIDING SIDE DRAWER */}
//       {selectedMember && (
//         <>
//           <div className="profile-drawer-overlay" onClick={() => setSelectedMember(null)} />
//           <div className="profile-drawer-panel">
//             <div className="drawer-header-panel">
//               <div className="drawer-user-meta">
//                 <div 
//                   className="drawer-avatar-large"
//                   style={{
//                     backgroundColor: drawerAvatarStyle.bg,
//                     color: drawerAvatarStyle.text,
//                     border: `2px solid ${drawerAvatarStyle.border}`
//                   }}
//                 >
//                   {getInitials(selectedMember)}
//                 </div>
//                 <div>
//                   <h2>{selectedMember.name || "Unnamed Member"}</h2>
//                   <p className="drawer-subtitle">{selectedMember.role || "No Role Assigned"}</p>
//                 </div>
//               </div>
//               <button className="close-btn-premium" onClick={() => setSelectedMember(null)}>
//                 <X size={16} />
//               </button>
//             </div>

//             <div className="drawer-body-content">
//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Contact & Meta Vectors</span>
//                 <div className="telemetry-data-list">
//                   <div className="meta-info-item-v3 email-accent">
//                     <Mail size={16} />
//                     <div>
//                       <label>Email Address</label>
//                       <span>{selectedMember.email || "Not Provided"}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 phone-accent">
//                     <Phone size={16} />
//                     <div>
//                       <label>Contact Line</label>
//                       <span>{selectedMember.phone || "Not Provided"}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 calendar-accent">
//                     <Calendar size={16} />
//                     <div>
//                       <label>Joined Date</label>
//                       <span>{selectedMember.joinedDate || "N/A"}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Operational Status</span>
//                 <span className={`status-pill-v3 large-pill ${getStatusClass(selectedMember.status)}`}>
//                   <span className="status-dot"></span>
//                   {selectedMember.status || "Active"}
//                 </span>
//               </div>
//             </div>

//             <div className="drawer-footer-panel">
//               <div className="control-action-dual-row">
//                 <button className="btn-secondary-v3 delete-action" onClick={() => handleDeleteClick(selectedMember.id)}>
//                   <Trash2 size={14} /> Delete Member
//                 </button>
//                 <button className="btn-primary-v3 edit-action-highlight" onClick={handleEditClick}>
//                   <Edit2 size={14} /> Edit Details
//                 </button>
//               </div>
//             </div>
//           </div>
//         </>
//       )}

//       {/* DIALOG MODAL LAYOUT */}
//       {showModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3">
//             <div className="modal-header-v3">
//               <h3>{isEditing ? "Edit Member Details" : "Add New Member"}</h3>
//             </div>
//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3">
//                 <label>Full Name</label>
//                 <input type="text" name="name" placeholder="e.g. Adit Sharma" value={form.name} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Role</label>
//                 <input type="text" name="role" placeholder="e.g. AI Engineer" value={form.role} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Email Address</label>
//                 <input type="email" name="email" placeholder="name@company.com" value={form.email} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Phone Number</label>
//                 <input type="text" name="phone" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Joined Date</label>
//                 <input type="date" name="joinedDate" value={form.joinedDate} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Status Matrix</label>
//                 <select name="status" value={form.status} onChange={handleChange}>
//                   <option value="Active">Active</option>
//                   <option value="Remote">Remote</option>
//                   <option value="On Leave">On Leave</option>
//                   <option value="In Office">In Office</option>
//                 </select>
//               </div>
//             </div>
//             <div className="modal-footer-v3">
//               <button className="btn-secondary-v3-modal" onClick={closeModalHandler}>Cancel</button>
//               <button className="btn-primary-v3-modal" onClick={handleSaveMember}>
//                 {isEditing ? "Save Changes" : "Create Member"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Team;




// import React, { useState, useContext, useEffect } from "react";
// import "../styles/team.css";
// import { TeamContext } from "../context/TeamContext";
// import { Mail, Phone, Calendar, Edit2, Trash2, Plus, Users, X } from "lucide-react";

// const Team = () => {
//   const { members = [], setMembers } = useContext(TeamContext);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedMember, setSelectedMember] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     role: "",
//     email: "",
//     phone: "",
//     status: "Active",
//     joinedDate: "",
//   });

//   // 📡 Keep Context state bound with localStorage
//   useEffect(() => {
//     if (members) {
//       localStorage.setItem("teamMembers", JSON.stringify(members));
//     }
//   }, [members]);

//   // Listen to external storage events
//   useEffect(() => {
//     const handleStorageChange = (e) => {
//       if (e.key === "teamMembers" && e.newValue) {
//         try {
//           setMembers(JSON.parse(e.newValue));
//         } catch (err) {
//           console.error("Error parsing localStorage teamMembers:", err);
//         }
//       }
//     };
//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, [setMembers]);

//   const AVATAR_THEMES = [
//     { bg: "#1e40af", text: "#ffffff", border: "#1d4ed8" }, 
//     { bg: "#b45309", text: "#ffffff", border: "#d97706" }, 
//     { bg: "#065f46", text: "#ffffff", border: "#047857" }, 
//     { bg: "#be123c", text: "#ffffff", border: "#e11d48" }, 
//     { bg: "#c2410c", text: "#ffffff", border: "#ea580c" }, 
//     { bg: "#5b21b6", text: "#ffffff", border: "#6d28d9" }, 
//   ];

//   // 🔥 CRITICAL SAFE AVATAR WRAPPER
//   const getAvatarStyle = (id) => {
//     if (!id) return AVATAR_THEMES[0];
//     const hash = typeof id === "string" ? id.charCodeAt(0) : Number(id);
//     const index = Math.abs(hash || 0) % AVATAR_THEMES.length;
//     return AVATAR_THEMES[index] || AVATAR_THEMES[0];
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // 🎯 FIXED SAVE/EDIT OPERATIONS WITH SAFETY Vector
//   const handleSaveMember = () => {
//     if (!form.name || !form.email) return;

//     if (isEditing && selectedMember) {
//       const targetId = selectedMember.id;
      
//       const updatedMembers = members.map((m) =>
//         m.id === targetId ? { ...m, ...form } : m
//       );
      
//       // State aur local storage pehle sync karo
//       setMembers(updatedMembers);
//       localStorage.setItem("teamMembers", JSON.stringify(updatedMembers));
      
//       // Drawer view data safely re-route karo
//       setSelectedMember({ id: targetId, ...form });
//     } else {
//       const newMember = {
//         id: Date.now(),
//         ...form,
//       };
//       const updatedMembers = [...members, newMember];
//       setMembers(updatedMembers);
//       localStorage.setItem("teamMembers", JSON.stringify(updatedMembers));
//     }
//     closeModalHandler();
//   };

//   const handleEditClick = () => {
//     if (!selectedMember) return;
//     setIsEditing(true);
//     setForm({
//       name: selectedMember.name || "",
//       role: selectedMember.role || "",
//       email: selectedMember.email || "",
//       phone: selectedMember.phone || "",
//       status: selectedMember.status || "Active",
//       joinedDate: selectedMember.joinedDate || "",
//     });
//     setShowModal(true);
//   };

//   const handleDeleteClick = (id) => {
//     if (!id) return;
//     const confirmDelete = window.confirm("Are you sure you want to remove this member?");
//     if (confirmDelete) {
//       const filteredMembers = members.filter((m) => m.id !== id);
//       setMembers(filteredMembers);
//       localStorage.setItem("teamMembers", JSON.stringify(filteredMembers));
//       setSelectedMember(null);
//     }
//   };

//   const closeModalHandler = () => {
//     setShowModal(false);
//     setIsEditing(false);
//     setForm({ name: "", role: "", email: "", phone: "", status: "Active", joinedDate: "" });
//   };

//   const getInitials = (member) => {
//     if (!member || !member.name) return "??";
//     return member.name.trim().split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
//   };

//   const getStatusClass = (status) => {
//     if (!status) return "active";
//     return status.toLowerCase().replace(" ", "-");
//   };

//   const drawerAvatarStyle = selectedMember ? getAvatarStyle(selectedMember.id) : AVATAR_THEMES[0];

//   return (
//     <div className="team-container-v3">
//       {/* HEADER SECTION */}
//       <div className="top-header-team">
//         <div className="header-title-block">
//           <div className="icon-badge-core">
//             <Users size={22} />
//           </div>
//           <div>
//             <h1>Teams & Roles</h1>
//             <p className="sub-text-telemetry">Manage workspace access, operational roles, and sync status</p>
//           </div>
//         </div>
//         <button className="btn-primary-action" onClick={() => setShowModal(true)}>
//           <Plus size={16} /> Add Member
//         </button>
//       </div>

//       {/* CORE CARDS GRID (100% Matches your Screenshot-3 structure) */}
//       <div className="team-grid-layout">
//         {members && members.length > 0 ? (
//           members.map((member) => {
//             if (!member) return null;
//             const avatarStyle = getAvatarStyle(member.id);
//             // Safety Check for runtime crash protection
//             const isFocused = selectedMember && selectedMember.id === member.id;
            
//             return (
//               <div
//                 key={member.id}
//                 className={`team-card-v3 ${isFocused ? "row-focused-active" : ""}`}
//                 onClick={() => setSelectedMember(member)}
//               >
//                 <div 
//                   className="avatar-initials-circle"
//                   style={{ 
//                     backgroundColor: avatarStyle.bg, 
//                     color: avatarStyle.text,
//                     border: `2px solid ${avatarStyle.border}` 
//                   }}
//                 >
//                   {getInitials(member)}
//                 </div>
//                 <h3>{member.name || "Unnamed Member"}</h3>
//                 <p className="role-text-label">{member.role || "No Role Assigned"}</p>
//                 <span className={`status-pill-v3 ${getStatusClass(member.status)}`}>
//                   <span className="status-dot"></span>
//                   {member.status || "Active"}
//                 </span>
//               </div>
//             );
//           })
//         ) : (
//           <div className="no-records-fallback" style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", color: "#64748b" }}>
//             <p>No team members deployed. Click 'Add Member' to spin up access records.</p>
//           </div>
//         )}
//       </div>

//       {/* PREMIUM SLIDING SIDE DRAWER */}
//       {selectedMember && (
//         <>
//           <div className="profile-drawer-overlay" onClick={() => setSelectedMember(null)} />
//           <div className="profile-drawer-panel">
//             <div className="drawer-header-panel">
//               <div className="drawer-user-meta">
//                 <div 
//                   className="drawer-avatar-large"
//                   style={{
//                     backgroundColor: drawerAvatarStyle.bg,
//                     color: drawerAvatarStyle.text,
//                     border: `2px solid ${drawerAvatarStyle.border}`
//                   }}
//                 >
//                   {getInitials(selectedMember)}
//                 </div>
//                 <div>
//                   <h2>{selectedMember.name || "Unnamed Member"}</h2>
//                   <p className="drawer-subtitle">{selectedMember.role || "No Role Assigned"}</p>
//                 </div>
//               </div>
//               <button className="close-btn-premium" onClick={() => setSelectedMember(null)}>
//                 <X size={16} />
//               </button>
//             </div>

//             <div className="drawer-body-content">
//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Contact & Meta Vectors</span>
//                 <div className="telemetry-data-list">
//                   <div className="meta-info-item-v3 email-accent">
//                     <Mail size={16} />
//                     <div>
//                       <label>Email Address</label>
//                       <span>{selectedMember.email || "Not Provided"}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 phone-accent">
//                     <Phone size={16} />
//                     <div>
//                       <label>Contact Line</label>
//                       <span>{selectedMember.phone || "Not Provided"}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 calendar-accent">
//                     <Calendar size={16} />
//                     <div>
//                       <label>Joined Date</label>
//                       <span>{selectedMember.joinedDate || "N/A"}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Operational Status</span>
//                 <span className={`status-pill-v3 large-pill ${getStatusClass(selectedMember.status)}`}>
//                   <span className="status-dot"></span>
//                   {selectedMember.status || "Active"}
//                 </span>
//               </div>
//             </div>

//             <div className="drawer-footer-panel">
//               <div className="control-action-dual-row">
//                 <button className="btn-secondary-v3 delete-action" onClick={() => handleDeleteClick(selectedMember.id)}>
//                   <Trash2 size={14} /> Delete Member
//                 </button>
//                 <button className="btn-primary-v3 edit-action-highlight" onClick={handleEditClick}>
//                   <Edit2 size={14} /> Edit Details
//                 </button>
//               </div>
//             </div>
//           </div>
//         </>
//       )}

//       {/* DIALOG MODAL LAYOUT */}
//       {showModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3">
//             <div className="modal-header-v3">
//               <h3>{isEditing ? "Edit Member Details" : "Add New Member"}</h3>
//             </div>
//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3">
//                 <label>Full Name</label>
//                 <input type="text" name="name" placeholder="e.g. Adit Sharma" value={form.name} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Role</label>
//                 <input type="text" name="role" placeholder="e.g. AI Engineer" value={form.role} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Email Address</label>
//                 <input type="email" name="email" placeholder="name@company.com" value={form.email} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Phone Number</label>
//                 <input type="text" name="phone" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Joined Date</label>
//                 <input type="date" name="joinedDate" value={form.joinedDate} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Status Matrix</label>
//                 <select name="status" value={form.status} onChange={handleChange}>
//                   <option value="Active">Active</option>
//                   <option value="Remote">Remote</option>
//                   <option value="On Leave">On Leave</option>
//                   <option value="In Office">In Office</option>
//                 </select>
//               </div>
//             </div>
//             <div className="modal-footer-v3">
//               <button className="btn-secondary-v3-modal" onClick={closeModalHandler}>Cancel</button>
//               <button className="btn-primary-v3-modal" onClick={handleSaveMember}>
//                 {isEditing ? "Save Changes" : "Create Member"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Team;




// import React, { useState, useContext, useEffect } from "react";
// import "../styles/team.css";
// import { TeamContext } from "../context/TeamContext";
// import { Mail, Phone, Calendar, Edit2, Trash2, Plus, Users, X } from "lucide-react";

// const Team = () => {
//   const { members = [], setMembers } = useContext(TeamContext);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedMember, setSelectedMember] = useState(null);
//   const [isEditing, setIsEditing] = useState(false);

//   const [form, setForm] = useState({
//     name: "",
//     role: "",
//     email: "",
//     phone: "",
//     status: "Active",
//     joinedDate: "",
//   });

//   // 📡 PRO-FIX 1: Safe Initialization & Guarded Sync
//   useEffect(() => {
//     // Agar array empty nahi hai tabhi save karo, par empty array ko tabhi bypass karo jab localStorage me pehle se data ho
//     if (members && members.length > 0) {
//       localStorage.setItem("teamMembers", JSON.stringify(members));
//     }
//   }, [members]);

//   // Listen to external storage events
//   useEffect(() => {
//     const handleStorageChange = (e) => {
//       if (e.key === "teamMembers" && e.newValue) {
//         try {
//           setMembers(JSON.parse(e.newValue));
//         } catch (err) {
//           console.error("Error parsing localStorage teamMembers:", err);
//         }
//       }
//     };
//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, [setMembers]);

//   const AVATAR_THEMES = [
//     { bg: "#1e40af", text: "#ffffff", border: "#1d4ed8" }, 
//     { bg: "#b45309", text: "#ffffff", border: "#d97706" }, 
//     { bg: "#065f46", text: "#ffffff", border: "#047857" }, 
//     { bg: "#be123c", text: "#ffffff", border: "#e11d48" }, 
//     { bg: "#c2410c", text: "#ffffff", border: "#ea580c" }, 
//     { bg: "#5b21b6", text: "#ffffff", border: "#6d28d9" }, 
//   ];

//   const getAvatarStyle = (id) => {
//     if (!id) return AVATAR_THEMES[0];
//     const hash = typeof id === "string" ? id.charCodeAt(0) : Number(id);
//     const index = Math.abs(hash || 0) % AVATAR_THEMES.length;
//     return AVATAR_THEMES[index] || AVATAR_THEMES[0];
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // 🎯 PRO-FIX 2: Fail-Safe Edit/Save Logic with Direct Target References

// // 🎯 STRICT TYPE-SAFE SAVE/EDIT OPERATION
//   const handleSaveMember = () => {
//     if (!form.name || !form.email) return;

//     // 🔥 Ab hum direct form ke andar ki saved ID se check karenge, selectedMember ke jhanjhat se mukti!
//     if (isEditing && form.id) {
//       const targetId = form.id;
      
//       const updatedMembers = members.map((m) =>
//         String(m.id) === String(targetId) ? { ...form, id: targetId } : m
//       );
      
//       setMembers(updatedMembers);
//       localStorage.setItem("teamMembers", JSON.stringify(updatedMembers));
//       setSelectedMember({ ...form, id: targetId });
//     } else {
//       // Naya member fresh ID ke sath create karo
//       const newMember = {
//         ...form,
//         id: Date.now(), 
//       };
//       const updatedMembers = [...members, newMember];
//       setMembers(updatedMembers);
//       localStorage.setItem("teamMembers", JSON.stringify(updatedMembers));
//     }
//     closeModalHandler();
//   };

//   // const handleSaveMember = () => {
//   //   if (!form.name || !form.email) return;

//   //   if (isEditing && selectedMember) {
//   //     const targetId = selectedMember.id;
      
//   //     // Strict ID overwrite matching
//   //     const updatedMembers = members.map((m) =>
//   //       m.id === targetId ? { ...m, ...form, id: targetId } : m
//   //     );
      
//   //     setMembers(updatedMembers);
//   //     localStorage.setItem("teamMembers", JSON.stringify(updatedMembers));
      
//   //     // Drawer profile update reflecting new form values
//   //     setSelectedMember({ ...form, id: targetId });
//   //   } else {
//   //     const newMember = {
//   //       id: Date.now(), 
//   //       ...form,
//   //     };
//   //     const updatedMembers = [...members, newMember];
//   //     setMembers(updatedMembers);
//   //     localStorage.setItem("teamMembers", JSON.stringify(updatedMembers));
//   //   }
//   //   closeModalHandler();
//   // };

//   // const handleEditClick = () => {
//   //   if (!selectedMember) return;
//   //   setIsEditing(true);
//   //   setForm({
//   //     name: selectedMember.name || "",
//   //     role: selectedMember.role || "",
//   //     email: selectedMember.email || "",
//   //     phone: selectedMember.phone || "",
//   //     status: selectedMember.status || "Active",
//   //     joinedDate: selectedMember.joinedDate || "",
//   //   });
//   //   setShowModal(true);
//   // };

//   const handleEditClick = () => {
//     if (!selectedMember) return;
//     setIsEditing(true);
//     setForm({
//       id: selectedMember.id, // 🔥 YEH LINE SABSE CRITICAL HAI - ID ko form ke andar explicitly ghusao!
//       name: selectedMember.name || "",
//       role: selectedMember.role || "",
//       email: selectedMember.email || "",
//       phone: selectedMember.phone || "",
//       status: selectedMember.status || "Active",
//       joinedDate: selectedMember.joinedDate || "",
//     });
//     setShowModal(true);
//   };

//   const handleDeleteClick = (id) => {
//     if (!id) return;
//     const confirmDelete = window.confirm("Are you sure you want to remove this member?");
//     if (confirmDelete) {
//       const filteredMembers = members.filter((m) => m.id !== id);
//       setMembers(filteredMembers);
//       localStorage.setItem("teamMembers", JSON.stringify(filteredMembers));
//       setSelectedMember(null);
//     }
//   };

//   const closeModalHandler = () => {
//     setShowModal(false);
//     setIsEditing(false);
//     setForm({ name: "", role: "", email: "", phone: "", status: "Active", joinedDate: "" });
//   };

//   const getInitials = (member) => {
//     if (!member || !member.name) return "??";
//     return member.name.trim().split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
//   };

//   const getStatusClass = (status) => {
//     if (!status) return "active";
//     return status.toLowerCase().replace(" ", "-");
//   };

//   const drawerAvatarStyle = selectedMember ? getAvatarStyle(selectedMember.id) : AVATAR_THEMES[0];

//   return (
//     <div className="team-container-v3">
//       {/* HEADER SECTION */}
//       <div className="top-header-team">
//         <div className="header-title-block">
//           <div className="icon-badge-core">
//             <Users size={22} />
//           </div>
//           <div>
//             <h1>Teams & Roles</h1>
//             <p className="sub-text-telemetry">Manage workspace access, operational roles, and sync status</p>
//           </div>
//         </div>
//         <button className="btn-primary-action" onClick={() => { setIsEditing(false); setShowModal(true); }}>
//           <Plus size={16} /> Add Member
//         </button>
//       </div>

//       {/* CORE CARDS GRID */}
//       <div className="team-grid-layout">
//         {members && members.length > 0 ? (
//           members.map((member) => {
//             if (!member) return null;
//             const avatarStyle = getAvatarStyle(member.id);
//             const isFocused = selectedMember && selectedMember.id === member.id;
            
//             return (
//               <div
//                 key={member.id}
//                 className={`team-card-v3 ${isFocused ? "row-focused-active" : ""}`}
//                 onClick={() => setSelectedMember(member)}
//               >
//                 <div 
//                   className="avatar-initials-circle"
//                   style={{ 
//                     backgroundColor: avatarStyle.bg, 
//                     color: avatarStyle.text,
//                     border: `2px solid ${avatarStyle.border}` 
//                   }}
//                 >
//                   {getInitials(member)}
//                 </div>
//                 <h3>{member.name || "Unnamed Member"}</h3>
//                 <p className="role-text-label">{member.role || "No Role Assigned"}</p>
//                 <span className={`status-pill-v3 ${getStatusClass(member.status)}`}>
//                   <span className="status-dot"></span>
//                   {member.status || "Active"}
//                 </span>
//               </div>
//             );
//           })
//         ) : (
//           <div className="no-records-fallback" style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", color: "#64748b" }}>
//             <p>No team members deployed. Click 'Add Member' to spin up access records.</p>
//           </div>
//         )}
//       </div>

//       {/* PREMIUM SLIDING SIDE DRAWER */}
//       {selectedMember && (
//         <>
//           <div className="profile-drawer-overlay" onClick={() => setSelectedMember(null)} />
//           <div className="profile-drawer-panel">
//             <div className="drawer-header-panel">
//               <div className="drawer-user-meta">
//                 <div 
//                   className="drawer-avatar-large"
//                   style={{
//                     backgroundColor: drawerAvatarStyle.bg,
//                     color: drawerAvatarStyle.text,
//                     border: `2px solid ${drawerAvatarStyle.border}`
//                   }}
//                 >
//                   {getInitials(selectedMember)}
//                 </div>
//                 <div>
//                   <h2>{selectedMember.name || "Unnamed Member"}</h2>
//                   <p className="drawer-subtitle">{selectedMember.role || "No Role Assigned"}</p>
//                 </div>
//               </div>
//               <button className="close-btn-premium" onClick={() => setSelectedMember(null)}>
//                 <X size={16} />
//               </button>
//             </div>

//             <div className="drawer-body-content">
//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Contact & Meta Vectors</span>
//                 <div className="telemetry-data-list">
//                   <div className="meta-info-item-v3 email-accent">
//                     <Mail size={16} />
//                     <div>
//                       <label>Email Address</label>
//                       <span>{selectedMember.email || "Not Provided"}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 phone-accent">
//                     <Phone size={16} />
//                     <div>
//                       <label>Contact Line</label>
//                       <span>{selectedMember.phone || "Not Provided"}</span>
//                     </div>
//                   </div>
//                   <div className="meta-info-item-v3 calendar-accent">
//                     <Calendar size={16} />
//                     <div>
//                       <label>Joined Date</label>
//                       <span>{selectedMember.joinedDate || "N/A"}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Operational Status</span>
//                 <span className={`status-pill-v3 large-pill ${getStatusClass(selectedMember.status)}`}>
//                   <span className="status-dot"></span>
//                   {selectedMember.status || "Active"}
//                 </span>
//               </div>
//             </div>

//             <div className="drawer-footer-panel">
//               <div className="control-action-dual-row">
//                 <button className="btn-secondary-v3 delete-action" onClick={() => handleDeleteClick(selectedMember.id)}>
//                   <Trash2 size={14} /> Delete Member
//                 </button>
//                 <button className="btn-primary-v3 edit-action-highlight" onClick={handleEditClick}>
//                   <Edit2 size={14} /> Edit Details
//                 </button>
//               </div>
//             </div>
//           </div>
//         </>
//       )}

//       {/* DIALOG MODAL LAYOUT */}
//       {showModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3">
//             <div className="modal-header-v3">
//               <h3>{isEditing ? "Edit Member Details" : "Add New Member"}</h3>
//             </div>
//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3">
//                 <label>Full Name</label>
//                 <input type="text" name="name" placeholder="e.g. Adit Sharma" value={form.name} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Role</label>
//                 <input type="text" name="role" placeholder="e.g. AI Engineer" value={form.role} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Email Address</label>
//                 <input type="email" name="email" placeholder="name@company.com" value={form.email} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Phone Number</label>
//                 <input type="text" name="phone" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Joined Date</label>
//                 <input type="date" name="joinedDate" value={form.joinedDate} onChange={handleChange} />
//               </div>
//               <div className="input-field-group-v3">
//                 <label>Status Matrix</label>
//                 <select name="status" value={form.status} onChange={handleChange}>
//                   <option value="Active">Active</option>
//                   <option value="Remote">Remote</option>
//                   <option value="On Leave">On Leave</option>
//                   <option value="In Office">In Office</option>
//                 </select>
//               </div>
//             </div>
//             <div className="modal-footer-v3">
//               <button className="btn-secondary-v3-modal" onClick={closeModalHandler}>Cancel</button>
//               <button className="btn-primary-v3-modal" onClick={handleSaveMember}>
//                 {isEditing ? "Save Changes" : "Create Member"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Team;














import { useState, useContext, useEffect } from "react";
import axios from "axios";
import "../styles/team.css";
import { TeamContext } from "../context/TeamContext";
import { AuthContext } from "../context/AuthContext";
import { Mail, Phone, Calendar, Edit2, Trash2, Plus, Users, X, Copy, Check, ShieldCheck, Building2, KeyRound } from "lucide-react";
import { API_URL } from "../config";


const EMPTY_FORM = {
  name: "",
  jobTitle: "",
  department: "",
  email: "",
  phone: "",
  status: "Active",
  joinedDate: "",
};

// Other pages (Tasks, Huddle, Attendance, Payroll) read `role` from the shared team list
const toTeamMember = (member) => ({ ...member, role: member.jobTitle || member.department });

// Short, stable ID from the database id, e.g. "EMP-9A0D7C"
const memberCode = (member) => `EMP-${String(member.id).slice(-6).toUpperCase()}`;

const timeAgo = (value) => {
  const minutes = Math.round((Date.now() - new Date(value)) / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return days < 30 ? `${days}d ago` : new Date(value).toLocaleDateString("en-IN", { dateStyle: "medium" });
};

const updatedLabel = (member) =>
  member.updatedAt
    ? `Last updated: ${timeAgo(member.updatedAt)}`
    : `Added: ${new Date(member.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}`;

const Team = () => {
  const { members = [], setMembers } = useContext(TeamContext);
  const { authHeaders } = useContext(AuthContext);
  const [showModal, setShowModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [loadError, setLoadError] = useState("");
  // 🔑 Login details shown to the admin once, right after create / reset
  const [credentials, setCredentials] = useState(null);

  const [form, setForm] = useState(EMPTY_FORM);

  // 🔄 Members are real staff logins stored in the database
  useEffect(() => {
    axios.get(`${API_URL}/departments`).then((res) => setDepartments(res.data));
    axios
      .get(`${API_URL}/admin/staff`, authHeaders())
      .then((res) => setMembers(res.data.map(toTeamMember)))
      .catch((err) => setLoadError(err.response?.data?.message || "Failed to load team members"));
  }, [authHeaders, setMembers]);

  const AVATAR_THEMES = [
    { bg: "linear-gradient(135deg, #ff7e5f, #f97316)", text: "#ffffff" },
    { bg: "linear-gradient(135deg, #a855f7, #6366f1)", text: "#ffffff" },
    { bg: "linear-gradient(135deg, #3b82f6, #1d4ed8)", text: "#ffffff" },
    { bg: "linear-gradient(135deg, #f59e0b, #d97706)", text: "#ffffff" },
    { bg: "linear-gradient(135deg, #10b981, #047857)", text: "#ffffff" },
    { bg: "linear-gradient(135deg, #ec4899, #be123c)", text: "#ffffff" },
  ];

  const getAvatarStyle = (id) => {
    if (!id) return AVATAR_THEMES[0];
    const hash = typeof id === "string" ? id.charCodeAt(0) : Number(id);
    const index = Math.abs(hash || 0) % AVATAR_THEMES.length;
    return AVATAR_THEMES[index] || AVATAR_THEMES[0];
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCopy = (text, fieldName) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSaveMember = async () => {
    if (!form.name || !form.email || !form.department) {
      setFormError("Name, email and department are required.");
      return;
    }

    setSaving(true);
    setFormError("");

    try {
      if (isEditing && form.id) {
        const res = await axios.put(`${API_URL}/admin/staff/${form.id}`, form, authHeaders());
        const updated = toTeamMember(res.data);
        setMembers(members.map((m) => (String(m.id) === String(updated.id) ? updated : m)));
        setSelectedMember(updated);
      } else {
        // Backend generates a random password; the member changes it on first login
        const res = await axios.post(`${API_URL}/admin/staff`, form, authHeaders());
        setMembers([...members, toTeamMember(res.data.member)]);
        setCredentials({ name: res.data.member.name, email: res.data.member.email, password: res.data.tempPassword });
      }
      closeModalHandler();
    } catch (err) {
      setFormError(err.response?.data?.message || "Failed to save member");
    }

    setSaving(false);
  };

  const handleEditClick = () => {
    if (!selectedMember) return;
    setIsEditing(true);
    setForm({
      id: selectedMember.id,
      name: selectedMember.name || "",
      jobTitle: selectedMember.jobTitle || "",
      department: selectedMember.department || "",
      email: selectedMember.email || "",
      phone: selectedMember.phone || "",
      status: selectedMember.status || "Active",
      joinedDate: selectedMember.joinedDate || "",
    });
    setShowModal(true);
  };

  const handleDeleteClick = async (id) => {
    if (!id) return;
    const confirmDelete = window.confirm("Are you sure you want to remove this member? Their login will stop working.");
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}/admin/staff/${id}`, authHeaders());
      setMembers(members.filter((m) => m.id !== id));
      setSelectedMember(null);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to remove member");
    }
  };

  const handleResetPassword = async (member) => {
    const confirmReset = window.confirm(`Generate a new temporary password for ${member.name}? Their current password will stop working.`);
    if (!confirmReset) return;

    try {
      const res = await axios.post(`${API_URL}/admin/staff/${member.id}/reset-password`, {}, authHeaders());
      const updated = toTeamMember(res.data.member);
      setMembers(members.map((m) => (String(m.id) === String(updated.id) ? updated : m)));
      setSelectedMember(updated);
      setCredentials({ name: updated.name, email: updated.email, password: res.data.tempPassword });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to reset password");
    }
  };

  const closeModalHandler = () => {
    setShowModal(false);
    setIsEditing(false);
    setFormError("");
    setForm(EMPTY_FORM);
  };

  const getInitials = (member) => {
    if (!member || !member.name) return "??";
    return member.name.trim().split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };

  const getStatusClass = (status) => {
    if (!status) return "active";
    return status.toLowerCase().replace(/\s+/g, "-");
  };

  const drawerAvatarStyle = selectedMember ? getAvatarStyle(selectedMember.id) : AVATAR_THEMES[0];

  return (
    <div className={`team-container-v3 ${selectedMember ? "drawer-active-blur" : ""}`}>
      {/* HEADER SECTION */}
      <div className="top-header-team">
        <div className="header-title-block">
          <div className="icon-badge-core">
            <Users size={22} />
          </div>
          <div>
            <h1>Teams & Roles</h1>
            <p className="sub-text-telemetry">Manage workspace access, operational roles, and sync status</p>
          </div>
        </div>
        <button className="btn-primary-action" onClick={() => { setIsEditing(false); setShowModal(true); }}>
          <Plus size={16} /> Add Member
        </button>
      </div>

      {loadError && <p className="team-form-error">{loadError}</p>}

      {members.some((m) => m.passwordResetRequestedAt) && (
        <p className="team-reset-banner">
          🔑 {members.filter((m) => m.passwordResetRequestedAt).length} member(s) forgot their password. Open their
          card and click <strong>Reset Password</strong> to give them a new temporary one.
        </p>
      )}

      {/* CORE CARDS GRID */}
      <div className="team-grid-layout">
        {members && members.length > 0 ? (
          members.map((member) => {
            if (!member) return null;
            const avatarStyle = getAvatarStyle(member.id);
            const isFocused = selectedMember && selectedMember.id === member.id;

            return (
              <div
                key={member.id}
                className={`team-card-v3 ${isFocused ? "row-focused-active" : ""}`}
                onClick={() => setSelectedMember(member)}
              >
                <div
                  className="avatar-initials-circle"
                  style={{
                    background: avatarStyle.bg,
                    color: avatarStyle.text,
                  }}
                >
                  {getInitials(member)}
                </div>
                <h3>{member.name || "Unnamed Member"}</h3>
                <p className="role-text-label">{member.jobTitle || "No Role Assigned"}</p>
                {member.department && <p className="team-dept-label">{member.department}</p>}
                {member.passwordResetRequestedAt && <p className="team-reset-flag">🔑 Asked for a password reset</p>}
                <span className={`status-pill-v3 ${getStatusClass(member.status)}`}>
                  <span className="status-dot"></span>
                  {member.status || "Active"}
                </span>
              </div>
            );
          })
        ) : (
          <div className="no-records-fallback" style={{ gridColumn: "1 / -1", textAlign: "center", padding: "40px", color: "#64748b" }}>
            <p>No team members deployed. Click 'Add Member' to spin up access records.</p>
          </div>
        )}
      </div>

      {/* SIDE DRAWER */}
      {selectedMember && (
        <>
          <div className="profile-drawer-overlay" onClick={() => setSelectedMember(null)} />
          <div className="profile-drawer-panel">
            {/* Header */}
            <div className="drawer-header-panel">
              <div className="drawer-user-meta">
                <div
                  className="drawer-avatar-large"
                  style={{
                    background: drawerAvatarStyle.bg,
                    color: drawerAvatarStyle.text,
                  }}
                >
                  {getInitials(selectedMember)}
                </div>
                <div>
                  <h2>{selectedMember.name || "Unnamed Member"}</h2>
                  <p className="drawer-subtitle">{selectedMember.jobTitle || "No Role Assigned"}</p>
                </div>
              </div>
              <button className="close-btn-premium" onClick={() => setSelectedMember(null)}>
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="drawer-body-content">
              {/* CONTACT & META */}
              <div className="drawer-section-card">
                <span className="section-label-v3">CONTACT & META</span>
                <div className="telemetry-data-list">
                  {/* Email */}
                  <div className="meta-info-item-v3 email-accent">
                    <div className="meta-icon-wrapper purple-bg">
                      <Mail size={16} />
                    </div>
                    <div className="meta-info-text">
                      <label>Email Address</label>
                      <span>{selectedMember.email || "Not Provided"}</span>
                    </div>
                    <button className="copy-btn" onClick={() => handleCopy(selectedMember.email, "email")}>
                      {copiedField === "email" ? <Check size={14} color="#16a34a" /> : <Copy size={14} />}
                    </button>
                  </div>

                  {/* Department */}
                  <div className="meta-info-item-v3 calendar-accent">
                    <div className="meta-icon-wrapper orange-bg">
                      <Building2 size={16} />
                    </div>
                    <div className="meta-info-text">
                      <label>Department</label>
                      <span>{selectedMember.department || "Not Assigned"}</span>
                    </div>
                  </div>

                  {/* Contact Line */}
                  <div className="meta-info-item-v3 phone-accent">
                    <div className="meta-icon-wrapper blue-bg">
                      <Phone size={16} />
                    </div>
                    <div className="meta-info-text">
                      <label>Contact Line</label>
                      <span>{selectedMember.phone || "Not Provided"}</span>
                    </div>
                    <button className="copy-btn" onClick={() => handleCopy(selectedMember.phone, "phone")}>
                      {copiedField === "phone" ? <Check size={14} color="#16a34a" /> : <Copy size={14} />}
                    </button>
                  </div>

                  {/* Joined Date */}
                  <div className="meta-info-item-v3 calendar-accent">
                    <div className="meta-icon-wrapper orange-bg">
                      <Calendar size={16} />
                    </div>
                    <div className="meta-info-text">
                      <label>Joined Date</label>
                      <span>{selectedMember.joinedDate || "N/A"}</span>
                    </div>
                    <button className="copy-btn" onClick={() => handleCopy(selectedMember.joinedDate, "joinedDate")}>
                      {copiedField === "joinedDate" ? <Check size={14} color="#16a34a" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* OPERATIONAL STATUS */}
              <div className="drawer-section-card">
                <span className="section-label-v3">OPERATIONAL STATUS</span>
                <div className="status-row-wrapper">
                  <span className={`status-pill-v3 large-pill ${getStatusClass(selectedMember.status)}`}>
                    <span className="status-dot"></span>
                    {selectedMember.status || "Active"}
                  </span>
                  <span className="status-subtext">
                    {selectedMember.mustChangePassword ? "Hasn't logged in yet (on temporary password)" : "Has set their own password"}
                  </span>
                </div>
              </div>

              {/* QUICK ACTIONS */}
              <div className="drawer-section-card no-border">
                <span className="section-label-v3">QUICK ACTIONS</span>
                <div className="control-action-dual-row">
                  <button className="btn-secondary-v3 delete-action" onClick={() => handleDeleteClick(selectedMember.id)}>
                    <Trash2 size={14} /> Delete Member
                  </button>
                  <button className="btn-primary-v3 edit-action-highlight" onClick={handleEditClick}>
                    <Edit2 size={14} /> Edit Details
                  </button>
                </div>
                <button className="btn-secondary-v3 team-reset-btn" onClick={() => handleResetPassword(selectedMember)}>
                  <KeyRound size={14} /> Reset Password
                </button>
                {selectedMember.passwordResetRequestedAt && (
                  <p className="team-reset-flag" style={{ marginTop: "8px" }}>
                    🔑 Asked for a password reset on{" "}
                    {new Date(selectedMember.passwordResetRequestedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Meta Bar */}
            <div className="drawer-footer-panel">
              <div className="member-id-text">
                <ShieldCheck size={14} /> Member ID: {memberCode(selectedMember)}
              </div>
              <div className="last-updated-text">{updatedLabel(selectedMember)}</div>
            </div>
          </div>
        </>
      )}

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay-v3">
          <div className="modal-content-card-v3">
            <div className="modal-header-v3">
              <h3>{isEditing ? "Edit Member Details" : "Add New Member"}</h3>
            </div>
            <div className="modal-form-body-v3">
              <div className="input-field-group-v3">
                <label>Full Name</label>
                <input type="text" name="name" placeholder="e.g. Adit Sharma" value={form.name} onChange={handleChange} />
              </div>
              <div className="input-field-group-v3">
                <label>Role</label>
                <input type="text" name="jobTitle" placeholder="e.g. AI Engineer" value={form.jobTitle} onChange={handleChange} />
              </div>
              <div className="input-field-group-v3">
                <label>Department</label>
                <select name="department" value={form.department} onChange={handleChange}>
                  <option value="" disabled>Select a department</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
              <div className="input-field-group-v3">
                <label>Email Address</label>
                <input type="email" name="email" placeholder="name@company.com" value={form.email} onChange={handleChange} />
              </div>
              <div className="input-field-group-v3">
                <label>Phone Number</label>
                <input type="text" name="phone" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={handleChange} />
              </div>
              <div className="input-field-group-v3">
                <label>Joined Date</label>
                <input type="date" name="joinedDate" value={form.joinedDate} onChange={handleChange} />
              </div>
              <div className="input-field-group-v3">
                <label>Status Matrix</label>
                <select name="status" value={form.status} onChange={handleChange}>
                  <option value="Active">Active</option>
                  <option value="Remote">Remote</option>
                  <option value="On Leave">On Leave</option>
                  <option value="In Office">In Office</option>
                </select>
              </div>
              {!isEditing && (
                <p className="team-form-hint">
                  A random password will be generated. The member sets their own password on first login.
                </p>
              )}
              {formError && <p className="team-form-error">{formError}</p>}
            </div>
            <div className="modal-footer-v3">
              <button className="btn-secondary-v3-modal" onClick={closeModalHandler} disabled={saving}>Cancel</button>
              <button className="btn-primary-v3-modal" onClick={handleSaveMember} disabled={saving}>
                {saving ? "Saving..." : isEditing ? "Save Changes" : "Create Member"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🔑 ONE-TIME LOGIN DETAILS */}
      {credentials && (
        <div className="modal-overlay-v3">
          <div className="modal-content-card-v3">
            <div className="modal-header-v3">
              <h3>Login details for {credentials.name}</h3>
            </div>
            <div className="modal-form-body-v3">
              <p className="team-form-hint">
                Share these with {credentials.name.split(" ")[0]}. They'll sign in on the <strong>Staff login</strong> page
                and be asked to set their own password. This password won't be shown again.
              </p>

              <div className="team-cred-row">
                <div>
                  <label>Login page</label>
                  <span>{window.location.origin}/staff-login</span>
                </div>
                <button className="copy-btn" onClick={() => handleCopy(`${window.location.origin}/staff-login`, "credUrl")}>
                  {copiedField === "credUrl" ? <Check size={14} color="#16a34a" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="team-cred-row">
                <div>
                  <label>Email</label>
                  <span>{credentials.email}</span>
                </div>
                <button className="copy-btn" onClick={() => handleCopy(credentials.email, "credEmail")}>
                  {copiedField === "credEmail" ? <Check size={14} color="#16a34a" /> : <Copy size={14} />}
                </button>
              </div>

              <div className="team-cred-row">
                <div>
                  <label>Temporary password</label>
                  <span className="team-cred-password">{credentials.password}</span>
                </div>
                <button className="copy-btn" onClick={() => handleCopy(credentials.password, "credPassword")}>
                  {copiedField === "credPassword" ? <Check size={14} color="#16a34a" /> : <Copy size={14} />}
                </button>
              </div>
            </div>
            <div className="modal-footer-v3">
              <button className="btn-primary-v3-modal" onClick={() => setCredentials(null)}>Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Team;