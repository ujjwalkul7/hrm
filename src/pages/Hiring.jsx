// import "../styles/hiring.css";
// import React, { useState, useEffect, useRef } from "react";
// import { 
//   Users, Plus, Search, Sparkles, Filter, Settings,
//   MoreVertical, Edit2, Trash2, Briefcase, UserCheck, 
//   RefreshCw, ArrowUpRight, ArrowDownLeft, X, Mail, Phone, FileText, Send, CheckCircle, XCircle
// } from "lucide-react";

// export default function Hiring() {
//   // INITIAL DATA IS COMPLETELY EMPTY FOR MANUAL ENTRIES
//   const [candidates, setCandidates] = useState(() => {
//     const saved = localStorage.getItem("candidates");
//     return saved ? JSON.parse(saved) : [];
//   });

//   // DYNAMIC STAGES SYSTEM
//   const [stages, setStages] = useState(() => {
//     const savedStages = localStorage.getItem("hiring_stages");
//     return savedStages ? JSON.parse(savedStages) : ["Screening", "Round 2", "Final round", "Offer sent", "Offer accepted", "Offer declined"];
//   });

//   const [showModal, setShowModal] = useState(false);
//   const [showSettingsModal, setShowSettingsModal] = useState(false); 
//   const [newStageName, setNewStageName] = useState(""); 
  
//   // NEW: State to track where to insert the new round
//   const [insertAfterStage, setInsertAfterStage] = useState("Screening");

//   const [editIndex, setEditIndex] = useState(null);
//   const [openMenuIndex, setOpenMenuIndex] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [stageFilter, setStageFilter] = useState("All Stages");
  
//   // Drawer States
//   const [selectedCandidateIndex, setSelectedCandidateIndex] = useState(null);
//   const [isSendingOffer, setIsSendingOffer] = useState(false);
  
//   // DRAFT BUFFER STATE FOR SIDE DRAWER
//   const [drawerDraftStage, setDrawerDraftStage] = useState("");

//   const menuRef = useRef();

//   const [form, setForm] = useState({
//     name: "",
//     role: "",
//     interviewer: "",
//     email: "", 
//     phone: ""
//   });

//   const statusMap = {
//     "Offer accepted": "success",  
//     "Offer sent": "review",       
//     "Final round": "draft",       
//     "Round 2": "default",         
//     "Screening": "default",       
//     "Offer declined": "danger",   
//   };

//   useEffect(() => {
//     localStorage.setItem("candidates", JSON.stringify(candidates));
//   }, [candidates]);

//   useEffect(() => {
//     localStorage.setItem("hiring_stages", JSON.stringify(stages));
//   }, [stages]);

//   useEffect(() => {
//     if (selectedCandidateIndex !== null && candidates[selectedCandidateIndex]) {
//       setDrawerDraftStage(candidates[selectedCandidateIndex].stage);
//     }
//   }, [selectedCandidateIndex, candidates]);

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setOpenMenuIndex(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // UPDATED: Insert Round exactly where user wants it
//   const handleAddCustomStage = () => {
//     if (!newStageName.trim()) return;
//     if (stages.includes(newStageName.trim())) {
//       alert("This round layout already exists!");
//       return;
//     }
    
//     const targetIndex = stages.indexOf(insertAfterStage);
//     const updatedStages = [...stages];

//     if (targetIndex !== -1) {
//       // Insert right after the selected stage
//       updatedStages.splice(targetIndex + 1, 0, newStageName.trim());
//     } else {
//       updatedStages.push(newStageName.trim());
//     }

//     setStages(updatedStages);
//     setInsertAfterStage(newStageName.trim()); // Auto-select the newly added round for consecutive additions
//     setNewStageName("");
//   };

//   const handleRemoveStage = (stageToRemove) => {
//     if (["Screening", "Offer sent", "Offer accepted", "Offer declined"].includes(stageToRemove)) {
//       alert("Systemic root channels (Screening, Offers) cannot be deleted. You can strike out intermediary technical rounds.");
//       return;
//     }
//     if (window.confirm(`Are you sure you want to completely strike out '${stageToRemove}' from your workflow sequence?`)) {
//       const updatedStages = stages.filter(s => s !== stageToRemove);
//       setStages(updatedStages);
      
//       const updatedCandidates = candidates.map(c => {
//         if (c.stage === stageToRemove) {
//           return { ...c, stage: "Screening" };
//         }
//         return c;
//       });
//       setCandidates(updatedCandidates);
//     }
//   };

//   const handleStageTransitionDraft = (direction) => {
//     const currentStageIndex = stages.indexOf(drawerDraftStage);
//     let nextStageIndex = currentStageIndex;

//     const frozenStages = ["Final round", "Offer sent", "Offer accepted", "Offer declined"];

//     if (direction === "promote") {
//       if (frozenStages.includes(drawerDraftStage) && drawerDraftStage !== "Final round") return; 
//       if (currentStageIndex < stages.length - 1) nextStageIndex++;
//     } else if (direction === "demote" && currentStageIndex > 0) {
//       if (["Offer sent", "Offer accepted", "Offer declined"].includes(drawerDraftStage)) return;
//       nextStageIndex--;
//     }

//     if (nextStageIndex !== currentStageIndex) {
//       setDrawerDraftStage(stages[nextStageIndex]);
//     }
//   };

//   const handleCommitDrawerChanges = () => {
//     if (selectedCandidateIndex !== null) {
//       const updated = [...candidates];
//       updated[selectedCandidateIndex] = {
//         ...updated[selectedCandidateIndex],
//         stage: drawerDraftStage
//       };
//       setCandidates(updated);
//       setSelectedCandidateIndex(null); 
//       alert("Pipeline stage updated and saved successfully!");
//     }
//   };

//   const handleGenerateAndSendOfferDraft = () => {
//     setIsSendingOffer(true);
//     setTimeout(() => {
//       setDrawerDraftStage("Offer sent");
//       setIsSendingOffer(false);
      
//       const updated = [...candidates];
//       updated[selectedCandidateIndex] = { 
//         ...updated[selectedCandidateIndex], 
//         stage: "Offer sent" 
//       };
//       setCandidates(updated);
//       setSelectedCandidateIndex(null);
//       alert(`Offer letter dispatched successfully! Pipeline synced.`);
//     }, 1200);
//   };

//   const handleSetOfferResponse = (status) => {
//     setDrawerDraftStage(status);
//     const updated = [...candidates];
//     updated[selectedCandidateIndex] = { 
//       ...updated[selectedCandidateIndex], 
//       stage: status 
//     };
//     setCandidates(updated);
//     setSelectedCandidateIndex(null);
//     alert(`Candidate status marked as ${status} successfully! Decision is now locked.`);
//   };

//   const handleEdit = (index) => {
//     setForm(candidates[index]);
//     setEditIndex(index);
//     setShowModal(true);
//     setOpenMenuIndex(null);
//   };

//   const handleDelete = (index) => {
//     if(window.confirm("Are you sure you want to remove this candidate pipeline?")) {
//       const updated = candidates.filter((_, i) => i !== index);
//       setCandidates(updated);
//       if (selectedCandidateIndex === index) setSelectedCandidateIndex(null);
//     }
//     setOpenMenuIndex(null);
//   };

//   const filteredCandidates = candidates.filter(candidate => {
//     const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                           candidate.role.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesFilter = stageFilter === "All Stages" || candidate.stage === stageFilter;
//     return matchesSearch && matchesFilter;
//   });

//   const activeProfile = selectedCandidateIndex !== null ? candidates[selectedCandidateIndex] : null;

//   return (
//     <div className="hiring-container-v3">
      
//       {/* HEADER */}
//       <div className="top-header-pipeline">
//         <div className="header-title-block">
//           <div className="icon-badge-core"><Users size={18} /></div>
//           <div>
//             <h1>Hiring Pipeline</h1>
//             <p className="sub-text-telemetry">Click on any candidate name to manage stages and dispatch offer documents.</p>
//           </div>
//         </div>
        
//         <div className="actions-cluster-v3">
//           <button className="btn-ai-sparkle" onClick={() => setShowSettingsModal(true)} style={{ background: '#ffffff', color: '#0f172a', border: '1.5px solid #0f172a' }}>
//             <Settings size={14} /> Configure Rounds
//           </button>
//           <button className="btn-ai-sparkle">
//             <Sparkles size={14} /> Ask AI Engine
//           </button>
//           <button 
//             className="btn-primary-action"
//             onClick={() => {
//               setForm({ name: "", role: "", interviewer: "", email: "", phone: "" });
//               setEditIndex(null);
//               setShowModal(true);
//             }}
//           >
//             <Plus size={16} /> Add Candidate
//           </button>
//         </div>
//       </div>

//       {/* FILTER BAR */}
//       <div className="workflow-filter-row">
//         <div className="search-input-wrapper">
//           <Search size={16} className="search-icon-inside" />
//           <input 
//             type="text" 
//             placeholder="Search candidate or target role..." 
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>

//         <div className="filter-dropdown-wrapper">
//           <Filter size={15} style={{ color: "#64748b" }} />
//           <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
//             <option>All Stages</option>
//             {stages.map((stage) => (
//               <option key={stage} value={stage}>{stage}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* MAIN TABLE */}
//       <div className="card table-card-v3">
//         <table className="doc-table-v3">
//           <thead>
//             <tr>
//               <th>CANDIDATE NAME</th>
//               <th>TARGET ROLE</th>
//               <th>PIPELINE STAGE</th>
//               <th>INTERVIEWER LOCK</th>
//               <th style={{ textAlign: "right", paddingRight: "24px" }}>ACTIONS</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredCandidates.length > 0 ? (
//               filteredCandidates.map((c, i) => {
//                 const actualIndex = candidates.findIndex(cand => cand.name === c.name && cand.role === c.role);
//                 const operationalIndex = actualIndex !== -1 ? actualIndex : i;
//                 const isLastRows = i >= filteredCandidates.length - 2 && filteredCandidates.length > 2;

//                 return (
//                   <tr key={operationalIndex} className={`pipeline-row-interactive ${selectedCandidateIndex === operationalIndex ? "row-focused-active" : ""}`}>
                    
//                     <td>
//                       <div className="candidate-identity-cell" onClick={() => setSelectedCandidateIndex(operationalIndex)}>
//                         <div className="avatar-initials">
//                           {c.name.split(" ").map(n => n[0]).join("")}
//                         </div>
//                         <span className="candidate-primary-name click-trigger-profile">{c.name}</span>
//                       </div>
//                     </td>
                    
//                     <td>
//                       <div className="role-cell-block">
//                         <Briefcase size={14} style={{ color: "#94a3b8" }} />
//                         <span>{c.role}</span>
//                       </div>
//                     </td>

//                     <td>
//                       <span className={`status-pill-v3 ${statusMap[c.stage] || "default"}`}>
//                         <span className="status-dot"></span>
//                         {c.stage}
//                       </span>
//                     </td>

//                     <td>
//                       <div className="interviewer-cell-block">
//                         <UserCheck size={14} style={{ color: "#4f46e5" }} />
//                         <span>{c.interviewer || "Not Assigned"}</span>
//                       </div>
//                     </td>

//                     <td style={{ position: "relative", textAlign: "right", paddingRight: "20px" }}>
//                       <button
//                         className="menu-trigger-dots-v3"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setOpenMenuIndex(openMenuIndex === i ? null : i);
//                         }}
//                       >
//                         <MoreVertical size={16} />
//                       </button>

//                       {openMenuIndex === i && (
//                         <div className={`dropdown-panel-v3 ${isLastRows ? "open-upwards" : ""}`} ref={menuRef}>
//                           <div className="dropdown-item-v3" onClick={() => handleEdit(operationalIndex)}>
//                             <Edit2 size={13} /> Edit Profile
//                           </div>
//                           <div className="dropdown-item-v3 delete-action-v3" onClick={() => handleDelete(operationalIndex)}>
//                             <Trash2 size={13} /> Remove Record
//                           </div>
//                         </div>
//                       )}
//                     </td>

//                   </tr>
//                 );
//               })
//             ) : (
//               <tr>
//                 <td colSpan="5" className="empty-state-placeholder-v3">
//                   <RefreshCw size={24} className="spin-icon-empty" />
//                   <p>No active pipeline records deployed. Click 'Add Candidate' to populate entries manually.</p>
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* PROFILE SIDE PANEL DRAWER */}
//       {activeProfile && (
//         <div className="profile-drawer-overlay" onClick={() => setSelectedCandidateIndex(null)}>
//           <div className="profile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            
//             <div className="drawer-header-panel">
//               <div className="drawer-user-meta">
//                 <div className="drawer-avatar-large">
//                   {activeProfile.name.split(" ").map(n => n[0]).join("")}
//                 </div>
//                 <div>
//                   <h2>{activeProfile.name}</h2>
//                   <p className="drawer-subtitle">{activeProfile.role}</p>
//                 </div>
//               </div>
//               <button className="btn-close-drawer" onClick={() => setSelectedCandidateIndex(null)}>
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="drawer-body-content">
//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Current Pipeline Matrix</span>
//                 <div className="drawer-current-stage-banner">
//                   <span className={`status-pill-v3 ${statusMap[drawerDraftStage] || "default"}`}>
//                     <span className="status-dot"></span>
//                     {drawerDraftStage} 
//                   </span>
//                 </div>

//                 {drawerDraftStage === "Final round" ? (
//                   <div className="offer-generator-container">
//                     <div className="offer-notice-banner">
//                       <FileText size={16} className="notice-icon" />
//                       <p>Candidate cleared final checks. Ready for systemic offer generation.</p>
//                     </div>
//                     <button 
//                       className="btn-generate-offer-primary"
//                       disabled={isSendingOffer}
//                       onClick={handleGenerateAndSendOfferDraft}
//                     >
//                       {isSendingOffer ? <>Building Assets...</> : <><Send size={14} /> Generate & Send Offer Letter</>}
//                     </button>
//                     <button 
//                       className="btn-drawer-action demote-btn"
//                       style={{ marginTop: "12px", width: "100%" }}
//                       onClick={() => handleStageTransitionDraft("demote")}
//                     >
//                       <ArrowDownLeft size={14} /> Rollback
//                     </button>
//                   </div>
//                 ) : drawerDraftStage === "Offer sent" ? (
//                   <div className="offer-management-card">
//                     <div className="offer-status-alert">
//                       <div className="pulse-indicator-purple">
//                         <Send size={15} />
//                       </div>
//                       <div className="alert-text-block">
//                         <h4>Offer Document Dispatched</h4>
//                         <p>Awaiting manual execution updates from the candidate's response track.</p>
//                       </div>
//                     </div>
                    
//                     <div className="action-button-split-grid">
//                       <button 
//                         className="action-btn-status accept" 
//                         onClick={() => handleSetOfferResponse("Offer accepted")}
//                       >
//                         <CheckCircle size={14} /> Accepted
//                       </button>
//                       <button 
//                         className="action-btn-status decline" 
//                         onClick={() => handleSetOfferResponse("Offer declined")}
//                       >
//                         <XCircle size={14} /> Declined
//                       </button>
//                     </div>
//                   </div>
//                 ) : drawerDraftStage === "Offer accepted" || drawerDraftStage === "Offer declined" ? (
//                   <div className={`offer-final-lock-card ${drawerDraftStage === "Offer accepted" ? "lock-accepted" : "lock-declined"}`}>
//                     <div className="lock-icon-wrapper">
//                       {drawerDraftStage === "Offer accepted" ? <CheckCircle size={18} /> : <XCircle size={18} />}
//                     </div>
//                     <div className="lock-text-block">
//                       <h4>Pipeline Decision Finalized</h4>
//                       <p>This profile sequence has been securely logged as <strong>{drawerDraftStage === "Offer accepted" ? "ACCEPTED" : "DECLINED"}</strong>.</p>
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="pipeline-action-buttons-grid">
//                     <button 
//                       className="btn-drawer-action demote-btn"
//                       disabled={stages.indexOf(drawerDraftStage) === 0}
//                       onClick={() => handleStageTransitionDraft("demote")}
//                     >
//                       <ArrowDownLeft size={16} /> Demote
//                     </button>
//                     <button 
//                       className="btn-drawer-action promote-btn"
//                       onClick={() => handleStageTransitionDraft("promote")}
//                     >
//                       Promote  <ArrowUpRight size={16} />
//                     </button>
//                   </div>
//                 )}
//               </div>

//               <div className="drawer-section-card telemetry-data-list">
//                 <span className="section-label-v3">Contact & Meta Vectors</span>
                
//                 <div className="meta-info-item-v3">
//                   <Mail size={15} />
//                   <div>
//                     <label>Email Address</label>
//                     <span>{activeProfile.email || "not.provided@company.com"}</span>
//                   </div>
//                 </div>

//                 <div className="meta-info-item-v3">
//                   <Phone size={15} />
//                   <div>
//                     <label>Contact Line</label>
//                     <span>{activeProfile.phone || "Not Provided"}</span>
//                   </div>
//                 </div>

//                 <div className="meta-info-item-v3">
//                   <UserCheck size={15} />
//                   <div>
//                     <label>Lead Evaluator Lock</label>
//                     <span>{activeProfile.interviewer || "Unassigned Operations"}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="drawer-footer-panel control-action-dual-row">
//               <button className="btn-secondary-v3" style={{ flex: 1 }} onClick={() => setSelectedCandidateIndex(null)}>
//                 Close Panel
//               </button>
//               {!(["Offer sent", "Offer accepted", "Offer declined"].includes(drawerDraftStage)) && (
//                 <button 
//                   className="btn-primary-v3" 
//                   style={{ flex: 2 }} 
//                   onClick={handleCommitDrawerChanges}
//                   disabled={drawerDraftStage === activeProfile.stage}
//                 >
//                   Save Pipeline Sync
//                 </button>
//               )}
//             </div>

//           </div>
//         </div>
//       )}

//       {/* DYNAMIC SETTINGS MODAL FOR CREATING/STRIKING ROUNDS (WITH FLEXIBLE INSERTION) */}
//       {showSettingsModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3" style={{ maxWidth: '600px' }}>
//             <div className="modal-header-v3">
//               <h3>Configure Custom Interview Rounds</h3>
//               <p>Add new evaluations between any specific stages or strike out existing ones dynamically.</p>
//             </div>
            
//             <div className="modal-form-body-v3">
//               {/* Add Stage Control - WITH INSERT AFTER OPTION */}
//               <div className="input-field-group-v3" style={{ display: 'flex', gap: '12px', flexDirection: 'row', alignItems: 'flex-end', flexWrap: 'wrap' }}>
//                 <div style={{ flex: '2', minWidth: '200px' }}>
//                   <label>Create New Round Name</label>
//                   <input 
//                     type="text" 
//                     placeholder="e.g. HR Fitment, Background Check" 
//                     value={newStageName}
//                     onChange={(e) => setNewStageName(e.target.value)}
//                   />
//                 </div>
                
//                 <div style={{ flex: '1.5', minWidth: '150px' }}>
//                   <label>Insert After Stage</label>
//                   <select 
//                     style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1.5px solid #e2e8f0', fontSize: '13px', outline: 'none' }}
//                     value={insertAfterStage}
//                     onChange={(e) => setInsertAfterStage(e.target.value)}
//                   >
//                     {/* Hide system terminal states from the insertion dropdown to prevent logic breaks */}
//                     {stages
//                       .filter(s => !["Offer sent", "Offer accepted", "Offer declined"].includes(s))
//                       .map(stage => (
//                         <option key={stage} value={stage}>{stage}</option>
//                     ))}
//                   </select>
//                 </div>

//                 <button className="btn-primary-v3" onClick={handleAddCustomStage} style={{ height: '41px', padding: '0 20px', marginBottom: '1px' }}>
//                   Add
//                 </button>
//               </div>

//               {/* Active Pipeline Sequence Grid */}
//               <div style={{ marginTop: '24px' }}>
//                 <label className="section-label-v3" style={{ marginBottom: '10px', display: 'block' }}>Active Workflow Sequence</label>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '250px', overflowY: 'auto', paddingRight: '6px' }}>
//                   {stages.map((stage, index) => {
//                     const isSystemic = ["Screening", "Offer sent", "Offer accepted", "Offer declined"].includes(stage);
//                     return (
//                       <div key={stage} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: '#f8fafc', border: '1.5px solid #0f172a', borderRadius: '8px' }}>
//                         <span style={{ fontSize: '14px', fontWeight: '600' }}>
//                           {index + 1}. {stage} {isSystemic && <small style={{ color: '#64748b', fontWeight: 'normal', marginLeft: '6px' }}>(System Core)</small>}
//                         </span>
//                         {!isSystemic && (
//                           <button 
//                             style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center' }} 
//                             onClick={() => handleRemoveStage(stage)}
//                             title="Strike out this round"
//                           >
//                             <Trash2 size={16} />
//                           </button>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>

//             <div className="modal-footer-v3">
//               <button className="btn-primary-v3" style={{ width: '100%' }} onClick={() => setShowSettingsModal(false)}>
//                 Finish Configuration
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT & CREATE MODAL ARCHITECTURE */}
//       {showModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3">
//             <div className="modal-header-v3">
//               <h3>{editIndex !== null ? "Modify Profile Specifications" : "Onboard New Candidate"}</h3>
//               <p>Configure fundamental identifiers.</p>
//             </div>

//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3">
//                 <label>Candidate Full Name</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Karan Joshi"
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Target Role Designation</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Frontend Developer"
//                   value={form.role}
//                   onChange={(e) => setForm({ ...form, role: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Corporate/Personal Email Address</label>
//                 <input
//                   type="email"
//                   placeholder="e.g. candidate.name@domain.com"
//                   value={form.email}
//                   onChange={(e) => setForm({ ...form, email: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Mobile Contact Vector</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. +91 98765 43210"
//                   value={form.phone}
//                   onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Assigned Lead Interviewer</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Vikram T."
//                   value={form.interviewer}
//                   onChange={(e) => setForm({ ...form, interviewer: e.target.value })}
//                 />
//               </div>
//             </div>

//             <div className="modal-footer-v3">
//               <button onClick={() => setShowModal(false)} className="btn-secondary-v3">Cancel</button>
//               <button
//                 className="btn-primary-v3"
//                 onClick={() => {
//                   if(!form.name || !form.role || !form.email) {
//                     alert("Name, Role, and Email fields are mandatory.");
//                     return;
//                   }
//                   if (editIndex !== null) {
//                     const updated = [...candidates];
//                     updated[editIndex] = { ...form, stage: candidates[editIndex].stage };
//                     setCandidates(updated);
//                   } else {
//                     const newCand = { ...form, stage: "Screening" };
//                     setCandidates([...candidates, newCand]);
//                   }
//                   setShowModal(false);
//                 }}
//               >
//                 {editIndex !== null ? "Save Structure" : "Deploy Candidate"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }




// import "../styles/hiring.css";
// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom"; // 👈 Router context navigation support layer
// import { 
//   Users, Plus, Search, Sparkles, Filter, Settings,
//   MoreVertical, Edit2, Trash2, Briefcase, UserCheck, 
//   RefreshCw, ArrowUpRight, ArrowDownLeft, X, Mail, Phone, FileText, Send, CheckCircle, XCircle
// } from "lucide-react";

// export default function Hiring() {
//   const navigate = useNavigate(); // 👈 Initialized navigation hook execution layer

//   // INITIAL DATA IS COMPLETELY EMPTY FOR MANUAL ENTRIES
//   const [candidates, setCandidates] = useState(() => {
//     const saved = localStorage.getItem("candidates");
//     return saved ? JSON.parse(saved) : [];
//   });

//   // DYNAMIC STAGES SYSTEM
//   const [stages, setStages] = useState(() => {
//     const savedStages = localStorage.getItem("hiring_stages");
//     return savedStages ? JSON.parse(savedStages) : ["Screening", "Round 2", "Final round", "Offer sent", "Offer accepted", "Offer declined"];
//   });

//   const [showModal, setShowModal] = useState(false);
//   const [showSettingsModal, setShowSettingsModal] = useState(false); 
//   const [newStageName, setNewStageName] = useState(""); 
  
//   // NEW: State to track where to insert the new round
//   const [insertAfterStage, setInsertAfterStage] = useState("Screening");

//   const [editIndex, setEditIndex] = useState(null);
//   const [openMenuIndex, setOpenMenuIndex] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [stageFilter, setStageFilter] = useState("All Stages");
  
//   // Drawer States
//   const [selectedCandidateIndex, setSelectedCandidateIndex] = useState(null);
//   const [isSendingOffer, setIsSendingOffer] = useState(false);
  
//   // DRAFT BUFFER STATE FOR SIDE DRAWER
//   const [drawerDraftStage, setDrawerDraftStage] = useState("");

//   const menuRef = useRef();

//   const [form, setForm] = useState({
//     name: "",
//     role: "",
//     interviewer: "",
//     email: "", 
//     phone: ""
//   });

//   const statusMap = {
//     "Offer accepted": "success",  
//     "Offer sent": "review",       
//     "Final round": "draft",       
//     "Round 2": "default",         
//     "Screening": "default",       
//     "Offer declined": "danger",   
//   };

//   useEffect(() => {
//     localStorage.setItem("candidates", JSON.stringify(candidates));
//   }, [candidates]);

//   useEffect(() => {
//     localStorage.setItem("hiring_stages", JSON.stringify(stages));
//   }, [stages]);

//   useEffect(() => {
//     if (selectedCandidateIndex !== null && candidates[selectedCandidateIndex]) {
//       setDrawerDraftStage(candidates[selectedCandidateIndex].stage);
//     }
//   }, [selectedCandidateIndex, candidates]);

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setOpenMenuIndex(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // UPDATED: Insert Round exactly where user wants it
//   const handleAddCustomStage = () => {
//     if (!newStageName.trim()) return;
//     if (stages.includes(newStageName.trim())) {
//       alert("This round layout already exists!");
//       return;
//     }
    
//     const targetIndex = stages.indexOf(insertAfterStage);
//     const updatedStages = [...stages];

//     if (targetIndex !== -1) {
//       // Insert right after the selected stage
//       updatedStages.splice(targetIndex + 1, 0, newStageName.trim());
//     } else {
//       updatedStages.push(newStageName.trim());
//     }

//     setStages(updatedStages);
//     setInsertAfterStage(newStageName.trim()); // Auto-select the newly added round for consecutive additions
//     setNewStageName("");
//   };

//   const handleRemoveStage = (stageToRemove) => {
//     if (["Screening", "Offer sent", "Offer accepted", "Offer declined"].includes(stageToRemove)) {
//       alert("Systemic root channels (Screening, Offers) cannot be deleted. You can strike out intermediary technical rounds.");
//       return;
//     }
//     if (window.confirm(`Are you sure you want to completely strike out '${stageToRemove}' from your workflow sequence?`)) {
//       const updatedStages = stages.filter(s => s !== stageToRemove);
//       setStages(updatedStages);
      
//       const updatedCandidates = candidates.map(c => {
//         if (c.stage === stageToRemove) {
//           return { ...c, stage: "Screening" };
//         }
//         return c;
//       });
//       setCandidates(updatedCandidates);
//     }
//   };

//   const handleStageTransitionDraft = (direction) => {
//     const currentStageIndex = stages.indexOf(drawerDraftStage);
//     let nextStageIndex = currentStageIndex;

//     const frozenStages = ["Final round", "Offer sent", "Offer accepted", "Offer declined"];

//     if (direction === "promote") {
//       if (frozenStages.includes(drawerDraftStage) && drawerDraftStage !== "Final round") return; 
//       if (currentStageIndex < stages.length - 1) nextStageIndex++;
//     } else if (direction === "demote" && currentStageIndex > 0) {
//       if (["Offer sent", "Offer accepted", "Offer declined"].includes(drawerDraftStage)) return;
//       nextStageIndex--;
//     }

//     if (nextStageIndex !== currentStageIndex) {
//       setDrawerDraftStage(stages[nextStageIndex]);
//     }
//   };

//   const handleCommitDrawerChanges = () => {
//     if (selectedCandidateIndex !== null) {
//       const updated = [...candidates];
//       updated[selectedCandidateIndex] = {
//         ...updated[selectedCandidateIndex],
//         stage: drawerDraftStage
//       };
//       setCandidates(updated);
//       setSelectedCandidateIndex(null); 
//       alert("Pipeline stage updated and saved successfully!");
//     }
//   };

//   // 🔥 UPDATED: Dynamic Routing Redirection to Templates Page directly!
//   const handleGenerateAndSendOfferDraft = () => {
//     if (selectedCandidateIndex === null || !activeProfile) return;

//     // Compiling parameters payload package data matrix
//     const candidatePayload = {
//       name: activeProfile.name,
//       role: activeProfile.role,
//       email: activeProfile.email,
//       phone: activeProfile.phone || ""
//     };

//     // Close the slider drawer layout first
//     setSelectedCandidateIndex(null);

//     // Redirect smoothly to templates engine
//     navigate("/templates", {
//       state: {
//         intent: "generate_offer_letter",
//         candidate: candidatePayload
//       }
//     });
//   };

//   const handleSetOfferResponse = (status) => {
//     setDrawerDraftStage(status);
//     const updated = [...candidates];
//     updated[selectedCandidateIndex] = { 
//       ...updated[selectedCandidateIndex], 
//       stage: status 
//     };
//     setCandidates(updated);
//     setSelectedCandidateIndex(null);
//     alert(`Candidate status marked as ${status} successfully! Decision is now locked.`);
//   };

//   const handleEdit = (index) => {
//     setForm(candidates[index]);
//     setEditIndex(index);
//     setShowModal(true);
//     setOpenMenuIndex(null);
//   };

//   const handleDelete = (index) => {
//     if(window.confirm("Are you sure you want to remove this candidate pipeline?")) {
//       const updated = candidates.filter((_, i) => i !== index);
//       setCandidates(updated);
//       if (selectedCandidateIndex === index) setSelectedCandidateIndex(null);
//     }
//     setOpenMenuIndex(null);
//   };

//   const filteredCandidates = candidates.filter(candidate => {
//     const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                           candidate.role.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesFilter = stageFilter === "All Stages" || candidate.stage === stageFilter;
//     return matchesSearch && matchesFilter;
//   });

//   const activeProfile = selectedCandidateIndex !== null ? candidates[selectedCandidateIndex] : null;

//   return (
//     <div className="hiring-container-v3">
      
//       {/* HEADER */}
//       <div className="top-header-pipeline">
//         <div className="header-title-block">
//           <div className="icon-badge-core"><Users size={18} /></div>
//           <div>
//             <h1>Hiring Pipeline</h1>
//             <p className="sub-text-telemetry">Click on any candidate name to manage stages and dispatch offer documents.</p>
//           </div>
//         </div>
        
//         <div className="actions-cluster-v3">
//           <button className="btn-ai-sparkle" onClick={() => setShowSettingsModal(true)} style={{ background: '#ffffff', color: '#0f172a', border: '1.5px solid #0f172a' }}>
//             <Settings size={14} /> Configure Rounds
//           </button>
//           <button className="btn-ai-sparkle">
//             <Sparkles size={14} /> Ask AI Engine
//           </button>
//           <button 
//             className="btn-primary-action"
//             onClick={() => {
//               setForm({ name: "", role: "", interviewer: "", email: "", phone: "" });
//               setEditIndex(null);
//               setShowModal(true);
//             }}
//           >
//             <Plus size={16} /> Add Candidate
//           </button>
//         </div>
//       </div>

//       {/* FILTER BAR */}
//       <div className="workflow-filter-row">
//         <div className="search-input-wrapper">
//           <Search size={16} className="search-icon-inside" />
//           <input 
//             type="text" 
//             placeholder="Search candidate or target role..." 
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>

//         <div className="filter-dropdown-wrapper">
//           <Filter size={15} style={{ color: "#64748b" }} />
//           <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
//             <option>All Stages</option>
//             {stages.map((stage) => (
//               <option key={stage} value={stage}>{stage}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* MAIN TABLE */}
//       <div className="card table-card-v3">
//         <table className="doc-table-v3">
//           <thead>
//             <tr>
//               <th>CANDIDATE NAME</th>
//               <th>TARGET ROLE</th>
//               <th>PIPELINE STAGE</th>
//               <th>INTERVIEWER LOCK</th>
//               <th style={{ textAlign: "right", paddingRight: "24px" }}>ACTIONS</th>
//             </tr>
//           </thead>

//           <tbody>
//             {filteredCandidates.length > 0 ? (
//               filteredCandidates.map((c, i) => {
//                 const actualIndex = candidates.findIndex(cand => cand.name === c.name && cand.role === c.role);
//                 const operationalIndex = actualIndex !== -1 ? actualIndex : i;
//                 const isLastRows = i >= filteredCandidates.length - 2 && filteredCandidates.length > 2;

//                 return (
//                   <tr key={operationalIndex} className={`pipeline-row-interactive ${selectedCandidateIndex === operationalIndex ? "row-focused-active" : ""}`}>
                    
//                     <td>
//                       <div className="candidate-identity-cell" onClick={() => setSelectedCandidateIndex(operationalIndex)}>
//                         <div className="avatar-initials">
//                           {c.name.split(" ").map(n => n[0]).join("")}
//                         </div>
//                         <span className="candidate-primary-name click-trigger-profile">{c.name}</span>
//                       </div>
//                     </td>
                    
//                     <td>
//                       <div className="role-cell-block">
//                         <Briefcase size={14} style={{ color: "#94a3b8" }} />
//                         <span>{c.role}</span>
//                       </div>
//                     </td>

//                     <td>
//                       <span className={`status-pill-v3 ${statusMap[c.stage] || "default"}`}>
//                         <span className="status-dot"></span>
//                         {c.stage}
//                       </span>
//                     </td>

//                     <td>
//                       <div className="interviewer-cell-block">
//                         <UserCheck size={14} style={{ color: "#4f46e5" }} />
//                         <span>{c.interviewer || "Not Assigned"}</span>
//                       </div>
//                     </td>

//                     <td style={{ position: "relative", textAlign: "right", paddingRight: "20px" }}>
//                       <button
//                         className="menu-trigger-dots-v3"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setOpenMenuIndex(openMenuIndex === i ? null : i);
//                         }}
//                       >
//                         <MoreVertical size={16} />
//                       </button>

//                       {openMenuIndex === i && (
//                         <div className={`dropdown-panel-v3 ${isLastRows ? "open-upwards" : ""}`} ref={menuRef}>
//                           <div className="dropdown-item-v3" onClick={() => handleEdit(operationalIndex)}>
//                             <Edit2 size={13} /> Edit Profile
//                           </div>
//                           <div className="dropdown-item-v3 delete-action-v3" onClick={() => handleDelete(operationalIndex)}>
//                             <Trash2 size={13} /> Remove Record
//                           </div>
//                         </div>
//                       )}
//                     </td>

//                   </tr>
//                 );
//               })
//             ) : (
//               <tr>
//                 <td colSpan="5" className="empty-state-placeholder-v3">
//                   <RefreshCw size={24} className="spin-icon-empty" />
//                   <p>No active pipeline records deployed. Click 'Add Candidate' to populate entries manually.</p>
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* PROFILE SIDE PANEL DRAWER */}
//       {activeProfile && (
//         <div className="profile-drawer-overlay" onClick={() => setSelectedCandidateIndex(null)}>
//           <div className="profile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            
//             <div className="drawer-header-panel">
//               <div className="drawer-user-meta">
//                 <div className="drawer-avatar-large">
//                   {activeProfile.name.split(" ").map(n => n[0]).join("")}
//                 </div>
//                 <div>
//                   <h2>{activeProfile.name}</h2>
//                   <p className="drawer-subtitle">{activeProfile.role}</p>
//                 </div>
//               </div>
//               <button className="btn-close-drawer" onClick={() => setSelectedCandidateIndex(null)}>
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="drawer-body-content">
//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Current Pipeline Matrix</span>
//                 <div className="drawer-current-stage-banner">
//                   <span className={`status-pill-v3 ${statusMap[drawerDraftStage] || "default"}`}>
//                     <span className="status-dot"></span>
//                     {drawerDraftStage} 
//                   </span>
//                 </div>

//                 {drawerDraftStage === "Final round" ? (
//                   <div className="offer-generator-container">
//                     <div className="offer-notice-banner">
//                       <FileText size={16} className="notice-icon" />
//                       <p>Candidate cleared final checks. Ready for systemic offer generation.</p>
//                     </div>
//                     <button 
//                       className="btn-generate-offer-primary"
//                       disabled={isSendingOffer}
//                       onClick={handleGenerateAndSendOfferDraft}
//                     >
//                       {isSendingOffer ? <>Building Assets...</> : <><Send size={14} /> Generate & Send Offer Letter</>}
//                     </button>
//                     <button 
//                       className="btn-drawer-action demote-btn"
//                       style={{ marginTop: "12px", width: "100%" }}
//                       onClick={() => handleStageTransitionDraft("demote")}
//                     >
//                       <ArrowDownLeft size={14} /> Rollback
//                     </button>
//                   </div>
//                 ) : drawerDraftStage === "Offer sent" ? (
//                   <div className="offer-management-card">
//                     <div className="offer-status-alert">
//                       <div className="pulse-indicator-purple">
//                         <Send size={15} />
//                       </div>
//                       <div className="alert-text-block">
//                         <h4>Offer Document Dispatched</h4>
//                         <p>Awaiting manual execution updates from the candidate's response track.</p>
//                       </div>
//                     </div>
                    
//                     <div className="action-button-split-grid">
//                       <button 
//                         className="action-btn-status accept" 
//                         onClick={() => handleSetOfferResponse("Offer accepted")}
//                       >
//                         <CheckCircle size={14} /> Accepted
//                       </button>
//                       <button 
//                         className="action-btn-status decline" 
//                         onClick={() => handleSetOfferResponse("Offer declined")}
//                       >
//                         <XCircle size={14} /> Declined
//                       </button>
//                     </div>
//                   </div>
//                 ) : drawerDraftStage === "Offer accepted" || drawerDraftStage === "Offer declined" ? (
//                   <div className={`offer-final-lock-card ${drawerDraftStage === "Offer accepted" ? "lock-accepted" : "lock-declined"}`}>
//                     <div className="lock-icon-wrapper">
//                       {drawerDraftStage === "Offer accepted" ? <CheckCircle size={18} /> : <XCircle size={18} />}
//                     </div>
//                     <div className="lock-text-block">
//                       <h4>Pipeline Decision Finalized</h4>
//                       <p>This profile sequence has been securely logged as <strong>{drawerDraftStage === "Offer accepted" ? "ACCEPTED" : "DECLINED"}</strong>.</p>
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="pipeline-action-buttons-grid">
//                     <button 
//                       className="btn-drawer-action demote-btn"
//                       disabled={stages.indexOf(drawerDraftStage) === 0}
//                       onClick={() => handleStageTransitionDraft("demote")}
//                     >
//                       <ArrowDownLeft size={16} /> Demote
//                     </button>
//                     <button 
//                       className="btn-drawer-action promote-btn"
//                       onClick={() => handleStageTransitionDraft("promote")}
//                     >
//                       Promote  <ArrowUpRight size={16} />
//                     </button>
//                   </div>
//                 )}
//               </div>

//               <div className="drawer-section-card telemetry-data-list">
//                 <span className="section-label-v3">Contact & Meta Vectors</span>
                
//                 <div className="meta-info-item-v3">
//                   <Mail size={15} />
//                   <div>
//                     <label>Email Address</label>
//                     <span>{activeProfile.email || "not.provided@company.com"}</span>
//                   </div>
//                 </div>

//                 <div className="meta-info-item-v3">
//                   <Phone size={15} />
//                   <div>
//                     <label>Contact Line</label>
//                     <span>{activeProfile.phone || "Not Provided"}</span>
//                   </div>
//                 </div>

//                 <div className="meta-info-item-v3">
//                   <UserCheck size={15} />
//                   <div>
//                     <label>Lead Evaluator Lock</label>
//                     <span>{activeProfile.interviewer || "Unassigned Operations"}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="drawer-footer-panel control-action-dual-row">
//               <button className="btn-secondary-v3" style={{ flex: 1 }} onClick={() => setSelectedCandidateIndex(null)}>
//                 Close Panel
//               </button>
//               {!(["Offer sent", "Offer accepted", "Offer declined"].includes(drawerDraftStage)) && (
//                 <button 
//                   className="btn-primary-v3" 
//                   style={{ flex: 2 }} 
//                   onClick={handleCommitDrawerChanges}
//                   disabled={drawerDraftStage === activeProfile.stage}
//                 >
//                   Save Pipeline Sync
//                 </button>
//               )}
//             </div>

//           </div>
//         </div>
//       )}

//       {/* DYNAMIC SETTINGS MODAL FOR CREATING/STRIKING ROUNDS (WITH FLEXIBLE INSERTION) */}
//       {showSettingsModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3" style={{ maxWidth: '600px' }}>
//             <div className="modal-header-v3">
//               <h3>Configure Custom Interview Rounds</h3>
//               <p>Add new evaluations between any specific stages or strike out existing ones dynamically.</p>
//             </div>
            
//             <div className="modal-form-body-v3">
//               {/* Add Stage Control - WITH INSERT AFTER OPTION */}
//               <div className="input-field-group-v3" style={{ display: 'flex', gap: '12px', flexDirection: 'row', alignItems: 'flex-end', flexWrap: 'wrap' }}>
//                 <div style={{ flex: '2', minWidth: '200px' }}>
//                   <label>Create New Round Name</label>
//                   <input 
//                     type="text" 
//                     placeholder="e.g. HR Fitment, Background Check" 
//                     value={newStageName}
//                     onChange={(e) => setNewStageName(e.target.value)}
//                   />
//                 </div>
                
//                 <div style={{ flex: '1.5', minWidth: '150px' }}>
//                   <label>Insert After Stage</label>
//                   <select 
//                     style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1.5px solid #e2e8f0', fontSize: '13px', outline: 'none' }}
//                     value={insertAfterStage}
//                     onChange={(e) => setInsertAfterStage(e.target.value)}
//                   >
//                     {/* Hide system terminal states from the insertion dropdown to prevent logic breaks */}
//                     {stages
//                       .filter(s => !["Offer sent", "Offer accepted", "Offer declined"].includes(s))
//                       .map(stage => (
//                         <option key={stage} value={stage}>{stage}</option>
//                     ))}
//                   </select>
//                 </div>

//                 <button className="btn-primary-v3" onClick={handleAddCustomStage} style={{ height: '41px', padding: '0 20px', marginBottom: '1px' }}>
//                   Add
//                 </button>
//               </div>

//               {/* Active Pipeline Sequence Grid */}
//               <div style={{ marginTop: '24px' }}>
//                 <label className="section-label-v3" style={{ marginBottom: '10px', display: 'block' }}>Active Workflow Sequence</label>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '250px', overflowY: 'auto', paddingRight: '6px' }}>
//                   {stages.map((stage, index) => {
//                     const isSystemic = ["Screening", "Offer sent", "Offer accepted", "Offer declined"].includes(stage);
//                     return (
//                       <div key={stage} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: '#f8fafc', border: '1.5px solid #0f172a', borderRadius: '8px' }}>
//                         <span style={{ fontSize: '14px', fontWeight: '600' }}>
//                           {index + 1}. {stage} {isSystemic && <small style={{ color: '#64748b', fontWeight: 'normal', marginLeft: '6px' }}>(System Core)</small>}
//                         </span>
//                         {!isSystemic && (
//                           <button 
//                             style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', display: 'flex', alignItems: 'center' }} 
//                             onClick={() => handleRemoveStage(stage)}
//                             title="Strike out this round"
//                           >
//                             <Trash2 size={16} />
//                           </button>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>

//             <div className="modal-footer-v3">
//               <button className="btn-primary-v3" style={{ width: '100%' }} onClick={() => setShowSettingsModal(false)}>
//                 Finish Configuration
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT & CREATE MODAL ARCHITECTURE */}
//       {showModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3">
//             <div className="modal-header-v3">
//               <h3>{editIndex !== null ? "Modify Profile Specifications" : "Onboard New Candidate"}</h3>
//               <p>Configure fundamental identifiers.</p>
//             </div>

//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3">
//                 <label>Candidate Full Name</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Karan Joshi"
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Target Role Designation</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Frontend Developer"
//                   value={form.role}
//                   onChange={(e) => setForm({ ...form, role: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Corporate/Personal Email Address</label>
//                 <input
//                   type="email"
//                   placeholder="e.g. candidate.name@domain.com"
//                   value={form.email}
//                   onChange={(e) => setForm({ ...form, email: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Mobile Contact Vector</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. +91 98765 43210"
//                   value={form.phone}
//                   onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Assigned Lead Interviewer</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Vikram T."
//                   value={form.interviewer}
//                   onChange={(e) => setForm({ ...form, interviewer: e.target.value })}
//                 />
//               </div>
//             </div>

//             <div className="modal-footer-v3">
//               <button onClick={() => setShowModal(false)} className="btn-secondary-v3">Cancel</button>
//               <button
//                 className="btn-primary-v3"
//                 onClick={() => {
//                   if(!form.name || !form.role || !form.email) {
//                     alert("Name, Role, and Email fields are mandatory.");
//                     return;
//                   }
//                   if (editIndex !== null) {
//                     const updated = [...candidates];
//                     updated[editIndex] = { ...form, stage: candidates[editIndex].stage };
//                     setCandidates(updated);
//                   } else {
//                     const newCand = { ...form, stage: "Screening" };
//                     setCandidates([...candidates, newCand]);
//                   }
//                   setShowModal(false);
//                 }}
//               >
//                 {editIndex !== null ? "Save Structure" : "Deploy Candidate"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }






// import "../styles/hiring.css";
// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { 
//   Users, Plus, Search, Sparkles, Filter, Settings,
//   MoreVertical, Edit2, Trash2, Briefcase, UserCheck, 
//   RefreshCw, ArrowUpRight, ArrowDownLeft, X, Mail, Phone, FileText, Send, CheckCircle, XCircle
// } from "lucide-react";

// export default function Hiring() {
//   const navigate = useNavigate();

//   // INITIAL DATA
//   const [candidates, setCandidates] = useState(() => {
//     const saved = localStorage.getItem("candidates");
//     return saved ? JSON.parse(saved) : [];
//   });

//   // DYNAMIC STAGES SYSTEM
//   const [stages, setStages] = useState(() => {
//     const savedStages = localStorage.getItem("hiring_stages");
//     return savedStages ? JSON.parse(savedStages) : ["Screening", "Round 2", "Final round", "Offer sent", "Offer accepted", "Offer declined"];
//   });

//   const [showModal, setShowModal] = useState(false);
//   const [showSettingsModal, setShowSettingsModal] = useState(false); 
//   const [newStageName, setNewStageName] = useState(""); 
//   const [insertAfterStage, setInsertAfterStage] = useState("Screening");

//   const [editIndex, setEditIndex] = useState(null);
//   const [openMenuIndex, setOpenMenuIndex] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [stageFilter, setStageFilter] = useState("All Stages");
  
//   // Drawer States
//   const [selectedCandidateIndex, setSelectedCandidateIndex] = useState(null);
//   const [isSendingOffer, setIsSendingOffer] = useState(false);
//   const [drawerDraftStage, setDrawerDraftStage] = useState("");

//   const menuRef = useRef();

//   const [form, setForm] = useState({
//     name: "",
//     role: "",
//     interviewer: "",
//     email: "", 
//     phone: ""
//   });

//   const statusMap = {
//     "Offer accepted": "success",  
//     "Offer sent": "review",       
//     "Final round": "draft",       
//     "Round 2": "default",         
//     "Screening": "default",       
//     "Offer declined": "danger",   
//   };

//   useEffect(() => {
//     localStorage.setItem("candidates", JSON.stringify(candidates));
//   }, [candidates]);

//   useEffect(() => {
//     localStorage.setItem("hiring_stages", JSON.stringify(stages));
//   }, [stages]);

//   useEffect(() => {
//     if (selectedCandidateIndex !== null && candidates[selectedCandidateIndex]) {
//       setDrawerDraftStage(candidates[selectedCandidateIndex].stage);
//     }
//   }, [selectedCandidateIndex, candidates]);

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setOpenMenuIndex(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleAddCustomStage = () => {
//     if (!newStageName.trim()) return;
//     if (stages.includes(newStageName.trim())) {
//       alert("This round layout already exists!");
//       return;
//     }
    
//     const targetIndex = stages.indexOf(insertAfterStage);
//     const updatedStages = [...stages];

//     if (targetIndex !== -1) {
//       updatedStages.splice(targetIndex + 1, 0, newStageName.trim());
//     } else {
//       updatedStages.push(newStageName.trim());
//     }

//     setStages(updatedStages);
//     setInsertAfterStage(newStageName.trim());
//     setNewStageName("");
//   };

//   const handleRemoveStage = (stageToRemove) => {
//     if (["Screening", "Offer sent", "Offer accepted", "Offer declined"].includes(stageToRemove)) {
//       alert("Systemic root channels (Screening, Offers) cannot be deleted.");
//       return;
//     }
//     if (window.confirm(`Are you sure you want to strike out '${stageToRemove}'?`)) {
//       const updatedStages = stages.filter(s => s !== stageToRemove);
//       setStages(updatedStages);
      
//       const updatedCandidates = candidates.map(c => {
//         if (c.stage === stageToRemove) {
//           return { ...c, stage: "Screening" };
//         }
//         return c;
//       });
//       setCandidates(updatedCandidates);
//     }
//   };

//   const handleStageTransitionDraft = (direction) => {
//     const currentStageIndex = stages.indexOf(drawerDraftStage);
//     let nextStageIndex = currentStageIndex;

//     const frozenStages = ["Final round", "Offer sent", "Offer accepted", "Offer declined"];

//     if (direction === "promote") {
//       if (frozenStages.includes(drawerDraftStage) && drawerDraftStage !== "Final round") return; 
//       if (currentStageIndex < stages.length - 1) nextStageIndex++;
//     } else if (direction === "demote" && currentStageIndex > 0) {
//       if (["Offer sent", "Offer accepted", "Offer declined"].includes(drawerDraftStage)) return;
//       nextStageIndex--;
//     }

//     if (nextStageIndex !== currentStageIndex) {
//       setDrawerDraftStage(stages[nextStageIndex]);
//     }
//   };

//   const handleCommitDrawerChanges = () => {
//     if (selectedCandidateIndex !== null) {
//       const updated = [...candidates];
//       updated[selectedCandidateIndex] = {
//         ...updated[selectedCandidateIndex],
//         stage: drawerDraftStage
//       };
//       setCandidates(updated);
//       setSelectedCandidateIndex(null); 
//       alert("Pipeline stage updated successfully!");
//     }
//   };

//   const handleGenerateAndSendOfferDraft = () => {
//     if (selectedCandidateIndex === null || !activeProfile) return;

//     const candidatePayload = {
//       name: activeProfile.name,
//       role: activeProfile.role,
//       email: activeProfile.email,
//       phone: activeProfile.phone || ""
//     };

//     setSelectedCandidateIndex(null);

//     navigate("/templates", {
//       state: {
//         intent: "generate_offer_letter",
//         candidate: candidatePayload
//       }
//     });
//   };

//   const handleSetOfferResponse = (status) => {
//     setDrawerDraftStage(status);
//     const updated = [...candidates];
//     updated[selectedCandidateIndex] = { 
//       ...updated[selectedCandidateIndex], 
//       stage: status 
//     };
//     setCandidates(updated);
//     setSelectedCandidateIndex(null);
//     alert(`Candidate status marked as ${status}!`);
//   };

//   const handleEdit = (index) => {
//     setForm(candidates[index]);
//     setEditIndex(index);
//     setShowModal(true);
//     setOpenMenuIndex(null);
//   };

//   const handleDelete = (index) => {
//     if(window.confirm("Are you sure you want to remove this candidate pipeline?")) {
//       const updated = candidates.filter((_, i) => i !== index);
//       setCandidates(updated);
//       if (selectedCandidateIndex === index) setSelectedCandidateIndex(null);
//     }
//     setOpenMenuIndex(null);
//   };

//   const filteredCandidates = candidates.filter(candidate => {
//     const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                           candidate.role.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesFilter = stageFilter === "All Stages" || candidate.stage === stageFilter;
//     return matchesSearch && matchesFilter;
//   });

//   const activeProfile = selectedCandidateIndex !== null ? candidates[selectedCandidateIndex] : null;

//   return (
//     <div className="hiring-container-v3">
      
//       {/* HEADER */}
//       <div className="top-header-pipeline">
//         <div className="header-title-block">
//           <div className="icon-badge-core"><Users size={18} /></div>
//           <div>
//             <h1>Hiring Pipeline</h1>
//             <p className="sub-text-telemetry">Click on any candidate name to manage stages and dispatch offer documents.</p>
//           </div>
//         </div>
        
//         <div className="actions-cluster-v3">
//           <button className="btn-ai-sparkle btn-config" onClick={() => setShowSettingsModal(true)}>
//             <Settings size={14} /> Configure Rounds
//           </button>
//           <button className="btn-ai-sparkle">
//             <Sparkles size={14} /> Ask AI Engine
//           </button>
//           <button 
//             className="btn-primary-action"
//             onClick={() => {
//               setForm({ name: "", role: "", interviewer: "", email: "", phone: "" });
//               setEditIndex(null);
//               setShowModal(true);
//             }}
//           >
//             <Plus size={16} /> Add Candidate
//           </button>
//         </div>
//       </div>

//       {/* FILTER BAR */}
//       <div className="workflow-filter-row">
//         <div className="search-input-wrapper">
//           <Search size={16} className="search-icon-inside" />
//           <input 
//             type="text" 
//             placeholder="Search candidate or target role..." 
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>

//         <div className="filter-dropdown-wrapper">
//           <Filter size={15} style={{ color: "#64748b" }} />
//           <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
//             <option>All Stages</option>
//             {stages.map((stage) => (
//               <option key={stage} value={stage}>{stage}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* TABLE WRAPPER FOR MOBILE SCROLL/CARD SUPPORT */}
//       <div className="card table-card-v3">
//         <div className="table-responsive-wrapper">
//           <table className="doc-table-v3">
//             <thead>
//               <tr>
//                 <th>CANDIDATE NAME</th>
//                 <th>TARGET ROLE</th>
//                 <th>PIPELINE STAGE</th>
//                 <th>INTERVIEWER LOCK</th>
//                 <th style={{ textAlign: "right", paddingRight: "24px" }}>ACTIONS</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filteredCandidates.length > 0 ? (
//                 filteredCandidates.map((c, i) => {
//                   const actualIndex = candidates.findIndex(cand => cand.name === c.name && cand.role === c.role);
//                   const operationalIndex = actualIndex !== -1 ? actualIndex : i;
//                   const isLastRows = i >= filteredCandidates.length - 2 && filteredCandidates.length > 2;

//                   return (
//                     <tr key={operationalIndex} className={`pipeline-row-interactive ${selectedCandidateIndex === operationalIndex ? "row-focused-active" : ""}`}>
                      
//                       {/* CELL 1: Name */}
//                       <td data-label="Candidate">
//                         <div className="candidate-identity-cell" onClick={() => setSelectedCandidateIndex(operationalIndex)}>
//                           <div className="avatar-initials">
//                             {c.name.split(" ").map(n => n[0]).join("")}
//                           </div>
//                           <span className="candidate-primary-name click-trigger-profile">{c.name}</span>
//                         </div>
//                       </td>
                      
//                       {/* CELL 2: Role */}
//                       <td data-label="Target Role">
//                         <div className="role-cell-block">
//                           <Briefcase size={14} style={{ color: "#94a3b8" }} />
//                           <span>{c.role}</span>
//                         </div>
//                       </td>

//                       {/* CELL 3: Stage */}
//                       <td data-label="Pipeline Stage">
//                         <span className={`status-pill-v3 ${statusMap[c.stage] || "default"}`}>
//                           <span className="status-dot"></span>
//                           {c.stage}
//                         </span>
//                       </td>

//                       {/* CELL 4: Interviewer */}
//                       <td data-label="Interviewer">
//                         <div className="interviewer-cell-block">
//                           <UserCheck size={14} style={{ color: "#4f46e5" }} />
//                           <span>{c.interviewer || "Not Assigned"}</span>
//                         </div>
//                       </td>

//                       {/* CELL 5: Actions */}
//                       <td className="actions-cell-v3" style={{ position: "relative" }}>
//                         <button
//                           className="menu-trigger-dots-v3"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             setOpenMenuIndex(openMenuIndex === i ? null : i);
//                           }}
//                         >
//                           <MoreVertical size={16} />
//                         </button>

//                         {openMenuIndex === i && (
//                           <div className={`dropdown-panel-v3 ${isLastRows ? "open-upwards" : ""}`} ref={menuRef}>
//                             <div className="dropdown-item-v3" onClick={() => handleEdit(operationalIndex)}>
//                               <Edit2 size={13} /> Edit Profile
//                             </div>
//                             <div className="dropdown-item-v3 delete-action-v3" onClick={() => handleDelete(operationalIndex)}>
//                               <Trash2 size={13} /> Remove Record
//                             </div>
//                           </div>
//                         )}
//                       </td>

//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan="5" className="empty-state-placeholder-v3">
//                     <RefreshCw size={24} className="spin-icon-empty" />
//                     <p>No active pipeline records deployed. Click 'Add Candidate' to populate entries manually.</p>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* PROFILE SIDE PANEL DRAWER */}
//       {activeProfile && (
//         <div className="profile-drawer-overlay" onClick={() => setSelectedCandidateIndex(null)}>
//           <div className="profile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            
//             <div className="drawer-header-panel">
//               <div className="drawer-user-meta">
//                 <div className="drawer-avatar-large">
//                   {activeProfile.name.split(" ").map(n => n[0]).join("")}
//                 </div>
//                 <div>
//                   <h2>{activeProfile.name}</h2>
//                   <p className="drawer-subtitle">{activeProfile.role}</p>
//                 </div>
//               </div>
//               <button className="btn-close-drawer" onClick={() => setSelectedCandidateIndex(null)}>
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="drawer-body-content">
//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Current Pipeline Matrix</span>
//                 <div className="drawer-current-stage-banner">
//                   <span className={`status-pill-v3 ${statusMap[drawerDraftStage] || "default"}`}>
//                     <span className="status-dot"></span>
//                     {drawerDraftStage} 
//                   </span>
//                 </div>

//                 {drawerDraftStage === "Final round" ? (
//                   <div className="offer-generator-container">
//                     <div className="offer-notice-banner">
//                       <FileText size={16} className="notice-icon" />
//                       <p>Candidate cleared final checks. Ready for systemic offer generation.</p>
//                     </div>
//                     <button 
//                       className="btn-generate-offer-primary"
//                       disabled={isSendingOffer}
//                       onClick={handleGenerateAndSendOfferDraft}
//                     >
//                       {isSendingOffer ? <>Building Assets...</> : <><Send size={14} /> Generate & Send Offer Letter</>}
//                     </button>
//                     <button 
//                       className="btn-drawer-action demote-btn"
//                       style={{ marginTop: "12px", width: "100%" }}
//                       onClick={() => handleStageTransitionDraft("demote")}
//                     >
//                       <ArrowDownLeft size={14} /> Rollback
//                     </button>
//                   </div>
//                 ) : drawerDraftStage === "Offer sent" ? (
//                   <div className="offer-management-card">
//                     <div className="offer-status-alert">
//                       <div className="pulse-indicator-purple">
//                         <Send size={15} />
//                       </div>
//                       <div className="alert-text-block">
//                         <h4>Offer Document Dispatched</h4>
//                         <p>Awaiting manual execution updates from candidate's response track.</p>
//                       </div>
//                     </div>
                    
//                     <div className="action-button-split-grid">
//                       <button 
//                         className="action-btn-status accept" 
//                         onClick={() => handleSetOfferResponse("Offer accepted")}
//                       >
//                         <CheckCircle size={14} /> Accepted
//                       </button>
//                       <button 
//                         className="action-btn-status decline" 
//                         onClick={() => handleSetOfferResponse("Offer declined")}
//                       >
//                         <XCircle size={14} /> Declined
//                       </button>
//                     </div>
//                   </div>
//                 ) : drawerDraftStage === "Offer accepted" || drawerDraftStage === "Offer declined" ? (
//                   <div className={`offer-final-lock-card ${drawerDraftStage === "Offer accepted" ? "lock-accepted" : "lock-declined"}`}>
//                     <div className="lock-icon-wrapper">
//                       {drawerDraftStage === "Offer accepted" ? <CheckCircle size={18} /> : <XCircle size={18} />}
//                     </div>
//                     <div className="lock-text-block">
//                       <h4>Pipeline Decision Finalized</h4>
//                       <p>This profile sequence has been securely logged as <strong>{drawerDraftStage === "Offer accepted" ? "ACCEPTED" : "DECLINED"}</strong>.</p>
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="pipeline-action-buttons-grid">
//                     <button 
//                       className="btn-drawer-action demote-btn"
//                       disabled={stages.indexOf(drawerDraftStage) === 0}
//                       onClick={() => handleStageTransitionDraft("demote")}
//                     >
//                       <ArrowDownLeft size={16} /> Demote
//                     </button>
//                     <button 
//                       className="btn-drawer-action promote-btn"
//                       onClick={() => handleStageTransitionDraft("promote")}
//                     >
//                       Promote  <ArrowUpRight size={16} />
//                     </button>
//                   </div>
//                 )}
//               </div>

//               <div className="drawer-section-card telemetry-data-list">
//                 <span className="section-label-v3">Contact & Meta Vectors</span>
                
//                 <div className="meta-info-item-v3">
//                   <Mail size={15} />
//                   <div>
//                     <label>Email Address</label>
//                     <span>{activeProfile.email || "not.provided@company.com"}</span>
//                   </div>
//                 </div>

//                 <div className="meta-info-item-v3">
//                   <Phone size={15} />
//                   <div>
//                     <label>Contact Line</label>
//                     <span>{activeProfile.phone || "Not Provided"}</span>
//                   </div>
//                 </div>

//                 <div className="meta-info-item-v3">
//                   <UserCheck size={15} />
//                   <div>
//                     <label>Lead Evaluator Lock</label>
//                     <span>{activeProfile.interviewer || "Unassigned Operations"}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="drawer-footer-panel control-action-dual-row">
//               <button className="btn-secondary-v3" style={{ flex: 1 }} onClick={() => setSelectedCandidateIndex(null)}>
//                 Close
//               </button>
//               {!(["Offer sent", "Offer accepted", "Offer declined"].includes(drawerDraftStage)) && (
//                 <button 
//                   className="btn-primary-v3" 
//                   style={{ flex: 2 }} 
//                   onClick={handleCommitDrawerChanges}
//                   disabled={drawerDraftStage === activeProfile.stage}
//                 >
//                   Save Sync
//                 </button>
//               )}
//             </div>

//           </div>
//         </div>
//       )}

//       {/* SETTINGS MODAL */}
//       {showSettingsModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3" style={{ maxWidth: '600px' }}>
//             <div className="modal-header-v3">
//               <h3>Configure Custom Interview Rounds</h3>
//               <p>Add new evaluations between any specific stages or strike out existing ones dynamically.</p>
//             </div>
            
//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3 flex-responsive-row">
//                 <div style={{ flex: '2', minWidth: '180px' }}>
//                   <label>Create New Round Name</label>
//                   <input 
//                     type="text" 
//                     placeholder="e.g. HR Fitment" 
//                     value={newStageName}
//                     onChange={(e) => setNewStageName(e.target.value)}
//                   />
//                 </div>
                
//                 <div style={{ flex: '1.5', minWidth: '140px' }}>
//                   <label>Insert After Stage</label>
//                   <select 
//                     style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1.5px solid #e2e8f0', fontSize: '13px' }}
//                     value={insertAfterStage}
//                     onChange={(e) => setInsertAfterStage(e.target.value)}
//                   >
//                     {stages
//                       .filter(s => !["Offer sent", "Offer accepted", "Offer declined"].includes(s))
//                       .map(stage => (
//                         <option key={stage} value={stage}>{stage}</option>
//                       ))}
//                   </select>
//                 </div>

//                 <button className="btn-primary-v3" onClick={handleAddCustomStage} style={{ height: '41px', padding: '0 20px' }}>
//                   Add
//                 </button>
//               </div>

//               <div style={{ marginTop: '24px' }}>
//                 <label className="section-label-v3" style={{ marginBottom: '10px', display: 'block' }}>Active Workflow Sequence</label>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '250px', overflowY: 'auto' }}>
//                   {stages.map((stage, index) => {
//                     const isSystemic = ["Screening", "Offer sent", "Offer accepted", "Offer declined"].includes(stage);
//                     return (
//                       <div key={stage} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
//                         <span style={{ fontSize: '14px', fontWeight: '600' }}>
//                           {index + 1}. {stage} {isSystemic && <small style={{ color: '#64748b', fontWeight: 'normal', marginLeft: '6px' }}>(Core)</small>}
//                         </span>
//                         {!isSystemic && (
//                           <button 
//                             style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }} 
//                             onClick={() => handleRemoveStage(stage)}
//                           >
//                             <Trash2 size={16} />
//                           </button>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>

//             <div className="modal-footer-v3">
//               <button className="btn-primary-v3" style={{ width: '100%' }} onClick={() => setShowSettingsModal(false)}>
//                 Finish Configuration
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT / ADD MODAL */}
//       {showModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3">
//             <div className="modal-header-v3">
//               <h3>{editIndex !== null ? "Modify Profile" : "Onboard New Candidate"}</h3>
//               <p>Configure fundamental identifiers.</p>
//             </div>

//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3">
//                 <label>Candidate Full Name</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Karan Joshi"
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Target Role Designation</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Frontend Developer"
//                   value={form.role}
//                   onChange={(e) => setForm({ ...form, role: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Email Address</label>
//                 <input
//                   type="email"
//                   placeholder="e.g. candidate@domain.com"
//                   value={form.email}
//                   onChange={(e) => setForm({ ...form, email: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Mobile Contact</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. +91 98765 43210"
//                   value={form.phone}
//                   onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Lead Interviewer</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Vikram T."
//                   value={form.interviewer}
//                   onChange={(e) => setForm({ ...form, interviewer: e.target.value })}
//                 />
//               </div>
//             </div>

//             <div className="modal-footer-v3">
//               <button onClick={() => setShowModal(false)} className="btn-secondary-v3">Cancel</button>
//               <button
//                 className="btn-primary-v3"
//                 onClick={() => {
//                   if(!form.name || !form.role || !form.email) {
//                     alert("Name, Role, and Email fields are mandatory.");
//                     return;
//                   }
//                   if (editIndex !== null) {
//                     const updated = [...candidates];
//                     updated[editIndex] = { ...form, stage: candidates[editIndex].stage };
//                     setCandidates(updated);
//                   } else {
//                     const newCand = { ...form, stage: "Screening" };
//                     setCandidates([...candidates, newCand]);
//                   }
//                   setShowModal(false);
//                 }}
//               >
//                 {editIndex !== null ? "Save Structure" : "Deploy Candidate"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }




// import "../styles/hiring.css";
// import React, { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import { 
//   Users, Plus, Search, Sparkles, Filter, Settings,
//   MoreVertical, Edit2, Trash2, Briefcase, UserCheck, 
//   RefreshCw, ArrowUpRight, ArrowDownLeft, X, Mail, Phone, FileText, Send, CheckCircle, XCircle
// } from "lucide-react";

// export default function Hiring() {
//   const navigate = useNavigate();

//   // INITIAL DATA
//   const [candidates, setCandidates] = useState(() => {
//     const saved = localStorage.getItem("candidates");
//     return saved ? JSON.parse(saved) : [];
//   });

//   // DYNAMIC STAGES SYSTEM
//   const [stages, setStages] = useState(() => {
//     const savedStages = localStorage.getItem("hiring_stages");
//     return savedStages ? JSON.parse(savedStages) : ["Screening", "Round 2", "Final round", "Offer sent", "Offer accepted", "Offer declined"];
//   });

//   const [showModal, setShowModal] = useState(false);
//   const [showSettingsModal, setShowSettingsModal] = useState(false); 
//   const [newStageName, setNewStageName] = useState(""); 
//   const [insertAfterStage, setInsertAfterStage] = useState("Screening");

//   const [editIndex, setEditIndex] = useState(null);
//   const [openMenuIndex, setOpenMenuIndex] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [stageFilter, setStageFilter] = useState("All Stages");
  
//   // Drawer States
//   const [selectedCandidateIndex, setSelectedCandidateIndex] = useState(null);
//   const [isSendingOffer, setIsSendingOffer] = useState(false);
//   const [drawerDraftStage, setDrawerDraftStage] = useState("");

//   const menuRef = useRef();

//   const [form, setForm] = useState({
//     name: "",
//     role: "",
//     interviewer: "",
//     email: "", 
//     phone: ""
//   });

//   const statusMap = {
//     "Offer accepted": "success",  
//     "Offer sent": "review",       
//     "Final round": "draft",       
//     "Round 2": "default",         
//     "Screening": "default",       
//     "Offer declined": "danger",   
//   };

//   useEffect(() => {
//     localStorage.setItem("candidates", JSON.stringify(candidates));
//   }, [candidates]);

//   useEffect(() => {
//     localStorage.setItem("hiring_stages", JSON.stringify(stages));
//   }, [stages]);

//   useEffect(() => {
//     if (selectedCandidateIndex !== null && candidates[selectedCandidateIndex]) {
//       setDrawerDraftStage(candidates[selectedCandidateIndex].stage);
//     }
//   }, [selectedCandidateIndex, candidates]);

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (menuRef.current && !menuRef.current.contains(e.target)) {
//         setOpenMenuIndex(null);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleAddCustomStage = () => {
//     if (!newStageName.trim()) return;
//     if (stages.includes(newStageName.trim())) {
//       alert("This round layout already exists!");
//       return;
//     }
    
//     const targetIndex = stages.indexOf(insertAfterStage);
//     const updatedStages = [...stages];

//     if (targetIndex !== -1) {
//       updatedStages.splice(targetIndex + 1, 0, newStageName.trim());
//     } else {
//       updatedStages.push(newStageName.trim());
//     }

//     setStages(updatedStages);
//     setInsertAfterStage(newStageName.trim());
//     setNewStageName("");
//   };

//   const handleRemoveStage = (stageToRemove) => {
//     if (["Screening", "Offer sent", "Offer accepted", "Offer declined"].includes(stageToRemove)) {
//       alert("Systemic root channels (Screening, Offers) cannot be deleted.");
//       return;
//     }
//     if (window.confirm(`Are you sure you want to strike out '${stageToRemove}'?`)) {
//       const updatedStages = stages.filter(s => s !== stageToRemove);
//       setStages(updatedStages);
      
//       const updatedCandidates = candidates.map(c => {
//         if (c.stage === stageToRemove) {
//           return { ...c, stage: "Screening" };
//         }
//         return c;
//       });
//       setCandidates(updatedCandidates);
//     }
//   };

//   const handleStageTransitionDraft = (direction) => {
//     const currentStageIndex = stages.indexOf(drawerDraftStage);
//     let nextStageIndex = currentStageIndex;

//     const frozenStages = ["Final round", "Offer sent", "Offer accepted", "Offer declined"];

//     if (direction === "promote") {
//       if (frozenStages.includes(drawerDraftStage) && drawerDraftStage !== "Final round") return; 
//       if (currentStageIndex < stages.length - 1) nextStageIndex++;
//     } else if (direction === "demote" && currentStageIndex > 0) {
//       if (["Offer sent", "Offer accepted", "Offer declined"].includes(drawerDraftStage)) return;
//       nextStageIndex--;
//     }

//     if (nextStageIndex !== currentStageIndex) {
//       setDrawerDraftStage(stages[nextStageIndex]);
//     }
//   };

//   const handleCommitDrawerChanges = () => {
//     if (selectedCandidateIndex !== null) {
//       const updated = [...candidates];
//       updated[selectedCandidateIndex] = {
//         ...updated[selectedCandidateIndex],
//         stage: drawerDraftStage
//       };
//       setCandidates(updated);
//       setSelectedCandidateIndex(null); 
//       alert("Pipeline stage updated successfully!");
//     }
//   };

//   /* ─── ⚡ RECTIFIED OFFER GENERATE HANDLER ─── */
//   const handleGenerateAndSendOfferDraft = () => {
//     if (selectedCandidateIndex === null || !activeProfile) return;

//     // 1. Candidate ka stage automatically "Offer sent" par transition karo
//     const updatedCandidates = [...candidates];
//     updatedCandidates[selectedCandidateIndex] = {
//       ...updatedCandidates[selectedCandidateIndex],
//       stage: "Offer sent"
//     };

//     // 2. React state & LocalStorage dono me update sync karo
//     setCandidates(updatedCandidates);
//     localStorage.setItem("candidates", JSON.stringify(updatedCandidates));

//     const candidatePayload = {
//       name: activeProfile.name,
//       role: activeProfile.role,
//       email: activeProfile.email,
//       phone: activeProfile.phone || ""
//     };

//     setSelectedCandidateIndex(null);

//     // 3. Navigation to templates
//     navigate("/templates", {
//       state: {
//         intent: "generate_offer_letter",
//         candidate: candidatePayload
//       }
//     });
//   };

//   const handleSetOfferResponse = (status) => {
//     setDrawerDraftStage(status);
//     const updated = [...candidates];
//     updated[selectedCandidateIndex] = { 
//       ...updated[selectedCandidateIndex], 
//       stage: status 
//     };
//     setCandidates(updated);
//     setSelectedCandidateIndex(null);
//     alert(`Candidate status marked as ${status}!`);
//   };

//   const handleEdit = (index) => {
//     setForm(candidates[index]);
//     setEditIndex(index);
//     setShowModal(true);
//     setOpenMenuIndex(null);
//   };

//   const handleDelete = (index) => {
//     if(window.confirm("Are you sure you want to remove this candidate pipeline?")) {
//       const updated = candidates.filter((_, i) => i !== index);
//       setCandidates(updated);
//       if (selectedCandidateIndex === index) setSelectedCandidateIndex(null);
//     }
//     setOpenMenuIndex(null);
//   };

//   const filteredCandidates = candidates.filter(candidate => {
//     const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                           candidate.role.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesFilter = stageFilter === "All Stages" || candidate.stage === stageFilter;
//     return matchesSearch && matchesFilter;
//   });

//   const activeProfile = selectedCandidateIndex !== null ? candidates[selectedCandidateIndex] : null;

//   return (
//     <div className="hiring-container-v3">
      
//       {/* HEADER */}
//       <div className="top-header-pipeline">
//         <div className="header-title-block">
//           <div className="icon-badge-core"><Users size={18} /></div>
//           <div>
//             <h1>Hiring Pipeline</h1>
//             <p className="sub-text-telemetry">Click on any candidate name to manage stages and dispatch offer documents.</p>
//           </div>
//         </div>
        
//         <div className="actions-cluster-v3">
//           <button className="btn-ai-sparkle btn-config" onClick={() => setShowSettingsModal(true)}>
//             <Settings size={14} /> Configure Rounds
//           </button>
//           <button className="btn-ai-sparkle">
//             <Sparkles size={14} /> Ask AI Engine
//           </button>
//           <button 
//             className="btn-primary-action"
//             onClick={() => {
//               setForm({ name: "", role: "", interviewer: "", email: "", phone: "" });
//               setEditIndex(null);
//               setShowModal(true);
//             }}
//           >
//             <Plus size={16} /> Add Candidate
//           </button>
//         </div>
//       </div>

//       {/* FILTER BAR */}
//       <div className="workflow-filter-row">
//         <div className="search-input-wrapper">
//           <Search size={16} className="search-icon-inside" />
//           <input 
//             type="text" 
//             placeholder="Search candidate or target role..." 
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>

//         <div className="filter-dropdown-wrapper">
//           <Filter size={15} style={{ color: "#64748b" }} />
//           <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
//             <option>All Stages</option>
//             {stages.map((stage) => (
//               <option key={stage} value={stage}>{stage}</option>
//             ))}
//           </select>
//         </div>
//       </div>

//       {/* TABLE WRAPPER FOR MOBILE SCROLL/CARD SUPPORT */}
//       <div className="card table-card-v3">
//         <div className="table-responsive-wrapper">
//           <table className="doc-table-v3">
//             <thead>
//               <tr>
//                 <th>CANDIDATE NAME</th>
//                 <th>TARGET ROLE</th>
//                 <th>PIPELINE STAGE</th>
//                 <th>INTERVIEWER LOCK</th>
//                 <th style={{ textAlign: "right", paddingRight: "24px" }}>ACTIONS</th>
//               </tr>
//             </thead>

//             <tbody>
//               {filteredCandidates.length > 0 ? (
//                 filteredCandidates.map((c, i) => {
//                   const actualIndex = candidates.findIndex(cand => cand.name === c.name && cand.role === c.role);
//                   const operationalIndex = actualIndex !== -1 ? actualIndex : i;
//                   const isLastRows = i >= filteredCandidates.length - 2 && filteredCandidates.length > 2;

//                   return (
//                     <tr key={operationalIndex} className={`pipeline-row-interactive ${selectedCandidateIndex === operationalIndex ? "row-focused-active" : ""}`}>
                      
//                       {/* CELL 1: Name */}
//                       <td data-label="Candidate">
//                         <div className="candidate-identity-cell" onClick={() => setSelectedCandidateIndex(operationalIndex)}>
//                           <div className="avatar-initials">
//                             {c.name.split(" ").map(n => n[0]).join("")}
//                           </div>
//                           <span className="candidate-primary-name click-trigger-profile">{c.name}</span>
//                         </div>
//                       </td>
                      
//                       {/* CELL 2: Role */}
//                       <td data-label="Target Role">
//                         <div className="role-cell-block">
//                           <Briefcase size={14} style={{ color: "#94a3b8" }} />
//                           <span>{c.role}</span>
//                         </div>
//                       </td>

//                       {/* CELL 3: Stage */}
//                       <td data-label="Pipeline Stage">
//                         <span className={`status-pill-v3 ${statusMap[c.stage] || "default"}`}>
//                           <span className="status-dot"></span>
//                           {c.stage}
//                         </span>
//                       </td>

//                       {/* CELL 4: Interviewer */}
//                       <td data-label="Interviewer">
//                         <div className="interviewer-cell-block">
//                           <UserCheck size={14} style={{ color: "#4f46e5" }} />
//                           <span>{c.interviewer || "Not Assigned"}</span>
//                         </div>
//                       </td>

//                       {/* CELL 5: Actions */}
//                       <td className="actions-cell-v3" style={{ position: "relative" }}>
//                         <button
//                           className="menu-trigger-dots-v3"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             setOpenMenuIndex(openMenuIndex === i ? null : i);
//                           }}
//                         >
//                           <MoreVertical size={16} />
//                         </button>

//                         {openMenuIndex === i && (
//                           <div className={`dropdown-panel-v3 ${isLastRows ? "open-upwards" : ""}`} ref={menuRef}>
//                             <div className="dropdown-item-v3" onClick={() => handleEdit(operationalIndex)}>
//                               <Edit2 size={13} /> Edit Profile
//                             </div>
//                             <div className="dropdown-item-v3 delete-action-v3" onClick={() => handleDelete(operationalIndex)}>
//                               <Trash2 size={13} /> Remove Record
//                             </div>
//                           </div>
//                         )}
//                       </td>

//                     </tr>
//                   );
//                 })
//               ) : (
//                 <tr>
//                   <td colSpan="5" className="empty-state-placeholder-v3">
//                     <RefreshCw size={24} className="spin-icon-empty" />
//                     <p>No active pipeline records deployed. Click 'Add Candidate' to populate entries manually.</p>
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* PROFILE SIDE PANEL DRAWER */}
//       {activeProfile && (
//         <div className="profile-drawer-overlay" onClick={() => setSelectedCandidateIndex(null)}>
//           <div className="profile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            
//             <div className="drawer-header-panel">
//               <div className="drawer-user-meta">
//                 <div className="drawer-avatar-large">
//                   {activeProfile.name.split(" ").map(n => n[0]).join("")}
//                 </div>
//                 <div>
//                   <h2>{activeProfile.name}</h2>
//                   <p className="drawer-subtitle">{activeProfile.role}</p>
//                 </div>
//               </div>
//               <button className="btn-close-drawer" onClick={() => setSelectedCandidateIndex(null)}>
//                 <X size={18} />
//               </button>
//             </div>

//             <div className="drawer-body-content">
//               <div className="drawer-section-card">
//                 <span className="section-label-v3">Current Pipeline Matrix</span>
//                 <div className="drawer-current-stage-banner">
//                   <span className={`status-pill-v3 ${statusMap[drawerDraftStage] || "default"}`}>
//                     <span className="status-dot"></span>
//                     {drawerDraftStage} 
//                   </span>
//                 </div>

//                 {drawerDraftStage === "Final round" ? (
//                   <div className="offer-generator-container">
//                     <div className="offer-notice-banner">
//                       <FileText size={16} className="notice-icon" />
//                       <p>Candidate cleared final checks. Ready for systemic offer generation.</p>
//                     </div>
//                     <button 
//                       className="btn-generate-offer-primary"
//                       disabled={isSendingOffer}
//                       onClick={handleGenerateAndSendOfferDraft}
//                     >
//                       {isSendingOffer ? <>Building Assets...</> : <><Send size={14} /> Generate & Send Offer Letter</>}
//                     </button>
//                     <button 
//                       className="btn-drawer-action demote-btn"
//                       style={{ marginTop: "12px", width: "100%" }}
//                       onClick={() => handleStageTransitionDraft("demote")}
//                     >
//                       <ArrowDownLeft size={14} /> Rollback
//                     </button>
//                   </div>
//                 ) : drawerDraftStage === "Offer sent" ? (
//                   <div className="offer-management-card">
//                     <div className="offer-status-alert">
//                       <div className="pulse-indicator-purple">
//                         <Send size={15} />
//                       </div>
//                       <div className="alert-text-block">
//                         <h4>Offer Document Dispatched</h4>
//                         <p>Awaiting manual execution updates from candidate's response track.</p>
//                       </div>
//                     </div>
                    
//                     <div className="action-button-split-grid">
//                       <button 
//                         className="action-btn-status accept" 
//                         onClick={() => handleSetOfferResponse("Offer accepted")}
//                       >
//                         <CheckCircle size={14} /> Accepted
//                       </button>
//                       <button 
//                         className="action-btn-status decline" 
//                         onClick={() => handleSetOfferResponse("Offer declined")}
//                       >
//                         <XCircle size={14} /> Declined
//                       </button>
//                     </div>
//                   </div>
//                 ) : drawerDraftStage === "Offer accepted" || drawerDraftStage === "Offer declined" ? (
//                   <div className={`offer-final-lock-card ${drawerDraftStage === "Offer accepted" ? "lock-accepted" : "lock-declined"}`}>
//                     <div className="lock-icon-wrapper">
//                       {drawerDraftStage === "Offer accepted" ? <CheckCircle size={18} /> : <XCircle size={18} />}
//                     </div>
//                     <div className="lock-text-block">
//                       <h4>Pipeline Decision Finalized</h4>
//                       <p>This profile sequence has been securely logged as <strong>{drawerDraftStage === "Offer accepted" ? "ACCEPTED" : "DECLINED"}</strong>.</p>
//                     </div>
//                   </div>
//                 ) : (
//                   <div className="pipeline-action-buttons-grid">
//                     <button 
//                       className="btn-drawer-action demote-btn"
//                       disabled={stages.indexOf(drawerDraftStage) === 0}
//                       onClick={() => handleStageTransitionDraft("demote")}
//                     >
//                       <ArrowDownLeft size={16} /> Demote
//                     </button>
//                     <button 
//                       className="btn-drawer-action promote-btn"
//                       onClick={() => handleStageTransitionDraft("promote")}
//                     >
//                       Promote  <ArrowUpRight size={16} />
//                     </button>
//                   </div>
//                 )}
//               </div>

//               <div className="drawer-section-card telemetry-data-list">
//                 <span className="section-label-v3">Contact & Meta Vectors</span>
                
//                 <div className="meta-info-item-v3">
//                   <Mail size={15} />
//                   <div>
//                     <label>Email Address</label>
//                     <span>{activeProfile.email || "not.provided@company.com"}</span>
//                   </div>
//                 </div>

//                 <div className="meta-info-item-v3">
//                   <Phone size={15} />
//                   <div>
//                     <label>Contact Line</label>
//                     <span>{activeProfile.phone || "Not Provided"}</span>
//                   </div>
//                 </div>

//                 <div className="meta-info-item-v3">
//                   <UserCheck size={15} />
//                   <div>
//                     <label>Lead Evaluator Lock</label>
//                     <span>{activeProfile.interviewer || "Unassigned Operations"}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             <div className="drawer-footer-panel control-action-dual-row">
//               <button className="btn-secondary-v3" style={{ flex: 1 }} onClick={() => setSelectedCandidateIndex(null)}>
//                 Close
//               </button>
//               {!(["Offer sent", "Offer accepted", "Offer declined"].includes(drawerDraftStage)) && (
//                 <button 
//                   className="btn-primary-v3" 
//                   style={{ flex: 2 }} 
//                   onClick={handleCommitDrawerChanges}
//                   disabled={drawerDraftStage === activeProfile.stage}
//                 >
//                   Save Sync
//                 </button>
//               )}
//             </div>

//           </div>
//         </div>
//       )}

//       {/* SETTINGS MODAL */}
//       {showSettingsModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3" style={{ maxWidth: '600px' }}>
//             <div className="modal-header-v3">
//               <h3>Configure Custom Interview Rounds</h3>
//               <p>Add new evaluations between any specific stages or strike out existing ones dynamically.</p>
//             </div>
            
//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3 flex-responsive-row">
//                 <div style={{ flex: '2', minWidth: '180px' }}>
//                   <label>Create New Round Name</label>
//                   <input 
//                     type="text" 
//                     placeholder="e.g. HR Fitment" 
//                     value={newStageName}
//                     onChange={(e) => setNewStageName(e.target.value)}
//                   />
//                 </div>
                
//                 <div style={{ flex: '1.5', minWidth: '140px' }}>
//                   <label>Insert After Stage</label>
//                   <select 
//                     style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1.5px solid #e2e8f0', fontSize: '13px' }}
//                     value={insertAfterStage}
//                     onChange={(e) => setInsertAfterStage(e.target.value)}
//                   >
//                     {stages
//                       .filter(s => !["Offer sent", "Offer accepted", "Offer declined"].includes(s))
//                       .map(stage => (
//                         <option key={stage} value={stage}>{stage}</option>
//                       ))}
//                   </select>
//                 </div>

//                 <button className="btn-primary-v3" onClick={handleAddCustomStage} style={{ height: '41px', padding: '0 20px' }}>
//                   Add
//                 </button>
//               </div>

//               <div style={{ marginTop: '24px' }}>
//                 <label className="section-label-v3" style={{ marginBottom: '10px', display: 'block' }}>Active Workflow Sequence</label>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '250px', overflowY: 'auto' }}>
//                   {stages.map((stage, index) => {
//                     const isSystemic = ["Screening", "Offer sent", "Offer accepted", "Offer declined"].includes(stage);
//                     return (
//                       <div key={stage} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
//                         <span style={{ fontSize: '14px', fontWeight: '600' }}>
//                           {index + 1}. {stage} {isSystemic && <small style={{ color: '#64748b', fontWeight: 'normal', marginLeft: '6px' }}>(Core)</small>}
//                         </span>
//                         {!isSystemic && (
//                           <button 
//                             style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }} 
//                             onClick={() => handleRemoveStage(stage)}
//                           >
//                             <Trash2 size={16} />
//                           </button>
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             </div>

//             <div className="modal-footer-v3">
//               <button className="btn-primary-v3" style={{ width: '100%' }} onClick={() => setShowSettingsModal(false)}>
//                 Finish Configuration
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT / ADD MODAL */}
//       {showModal && (
//         <div className="modal-overlay-v3">
//           <div className="modal-content-card-v3">
//             <div className="modal-header-v3">
//               <h3>{editIndex !== null ? "Modify Profile" : "Onboard New Candidate"}</h3>
//               <p>Configure fundamental identifiers.</p>
//             </div>

//             <div className="modal-form-body-v3">
//               <div className="input-field-group-v3">
//                 <label>Candidate Full Name</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Karan Joshi"
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Target Role Designation</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Frontend Developer"
//                   value={form.role}
//                   onChange={(e) => setForm({ ...form, role: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Email Address</label>
//                 <input
//                   type="email"
//                   placeholder="e.g. candidate@domain.com"
//                   value={form.email}
//                   onChange={(e) => setForm({ ...form, email: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Mobile Contact</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. +91 98765 43210"
//                   value={form.phone}
//                   onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                 />
//               </div>

//               <div className="input-field-group-v3">
//                 <label>Lead Interviewer</label>
//                 <input
//                   type="text"
//                   placeholder="e.g. Vikram T."
//                   value={form.interviewer}
//                   onChange={(e) => setForm({ ...form, interviewer: e.target.value })}
//                 />
//               </div>
//             </div>

//             <div className="modal-footer-v3">
//               <button onClick={() => setShowModal(false)} className="btn-secondary-v3">Cancel</button>
//               <button
//                 className="btn-primary-v3"
//                 onClick={() => {
//                   if(!form.name || !form.role || !form.email) {
//                     alert("Name, Role, and Email fields are mandatory.");
//                     return;
//                   }
//                   if (editIndex !== null) {
//                     const updated = [...candidates];
//                     updated[editIndex] = { ...form, stage: candidates[editIndex].stage };
//                     setCandidates(updated);
//                   } else {
//                     const newCand = { ...form, stage: "Screening" };
//                     setCandidates([...candidates, newCand]);
//                   }
//                   setShowModal(false);
//                 }}
//               >
//                 {editIndex !== null ? "Save Structure" : "Deploy Candidate"}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }












import { useState, useEffect, useRef, useContext, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Users, Plus, Search, Sparkles, Filter, Settings,
  MoreVertical, Edit2, Trash2, Briefcase, UserCheck,
  RefreshCw, ArrowUpRight, ArrowDownLeft, X, Mail, Phone, FileText, Send, CheckCircle, XCircle, Bell
} from "lucide-react";
import "../styles/hiring.css";
import { AuthContext } from "../context/AuthContext";
import { useWorkspaceList } from "../utils/useWorkspaceList";
import { API_URL } from "../config";


const DEFAULT_STAGES = ["Screening", "Round 2", "Final round", "Offer sent", "Offer accepted", "Offer declined"];
const OFFER_STAGES = ["Offer sent", "Offer accepted", "Offer declined"];
const CORE_STAGES = ["Screening", ...OFFER_STAGES];
const REJECTED = "Rejected";

const isInterviewStage = (stage) => !OFFER_STAGES.includes(stage) && stage !== REJECTED;

const EMPTY_FORM = { name: "", role: "", email: "", phone: "" };
const EMPTY_SCHEDULE = { date: "", time: "", addToHuddle: true, meetLink: "" };

// e.g. "Tue 30 Sep, 10:30"
const formatSchedule = ({ date, time }) => {
  const [y, m, d] = date.split("-").map(Number);
  const day = new Date(y, m - 1, d).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  return time ? `${day}, ${time}` : day;
};

// Only sends a schedule when both date and time are filled in
const scheduleFields = ({ date, time, addToHuddle, meetLink }) =>
  date && time ? { date, time, addToHuddle, meetLink: meetLink || "" } : { date: "", time: "", addToHuddle: false };

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "";

export default function Hiring() {
  const navigate = useNavigate();
  const { authHeaders } = useContext(AuthContext);

  // 1. Candidates (with their interview rounds) and the company's round order
  const [candidates, setCandidates] = useState([]);
  const [staff, setStaff] = useState([]);
  const [loadError, setLoadError] = useState("");
  const [stages, setStages, { error: stagesError }] = useWorkspaceList("hiring_stages", {
    legacyKey: "hiring_stages",
    defaultValue: DEFAULT_STAGES,
  });

  // UI States
  const [showModal, setShowModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [newStageName, setNewStageName] = useState("");
  const [insertAfterStage, setInsertAfterStage] = useState("Screening");

  const [editId, setEditId] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [stageFilter, setStageFilter] = useState("All Stages");

  // Drawer & Candidate States
  const [selectedId, setSelectedId] = useState(null);
  const [isSendingOffer, setIsSendingOffer] = useState(false);
  const [drawerDraftStage, setDrawerDraftStage] = useState("");
  const [assignDraft, setAssignDraft] = useState("");
  // 🗓️ When the current round happens, and whether it goes on the interviewer's Daily huddle
  const [scheduleDraft, setScheduleDraft] = useState(EMPTY_SCHEDULE);
  const [assigning, setAssigning] = useState(false);

  const menuRef = useRef(null);
  const [form, setForm] = useState(EMPTY_FORM);
  // First-round interviewer picked in the Add Candidate form
  const [newInterviewerId, setNewInterviewerId] = useState("");
  const [newSchedule, setNewSchedule] = useState(EMPTY_SCHEDULE);

  const statusMap = {
    "Offer accepted": "success",
    "Offer sent": "review",
    "Final round": "draft",
    "Round 2": "default",
    "Screening": "default",
    "Offer declined": "danger",
    [REJECTED]: "danger",
  };

  const loadCandidates = useCallback(
    () =>
      axios
        .get(`${API_URL}/candidates`, authHeaders())
        .then((res) => setCandidates(res.data))
        .catch((err) => setLoadError(err.response?.data?.message || "Failed to load candidates")),
    [authHeaders]
  );

  // 2. Load; the first time, move candidates this browser saved before they lived on the server
  useEffect(() => {
    axios
      .get(`${API_URL}/candidates`, authHeaders())
      .then(async (res) => {
        let legacy;
        try {
          legacy = JSON.parse(localStorage.getItem("candidates") || "null");
        } catch {
          legacy = null;
        }

        if (res.data.length === 0 && Array.isArray(legacy) && legacy.length > 0) {
          await axios.post(`${API_URL}/candidates/import`, { candidates: legacy }, authHeaders());
          localStorage.removeItem("candidates");
          const reloaded = await axios.get(`${API_URL}/candidates`, authHeaders());
          setCandidates(reloaded.data);
        } else {
          setCandidates(res.data);
        }
      })
      .catch((err) => setLoadError(err.response?.data?.message || "Failed to load candidates"));

    axios
      .get(`${API_URL}/admin/staff`, authHeaders())
      .then((res) => setStaff(res.data))
      .catch(() => {});
  }, [authHeaders]);

  // Handle outside clicks for context menus
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const replaceCandidate = (updated) =>
    setCandidates((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));

  const request = async (call, fallbackMessage) => {
    try {
      const res = await call();
      setLoadError("");
      return res.data;
    } catch (err) {
      alert(err.response?.data?.message || fallbackMessage);
      return null;
    }
  };

  const hasUnseenResult = (c) => c.rounds.some((r) => !r.seenByAdmin);

  // Opening a candidate also marks their new interview results as seen
  const openCandidate = async (candidate) => {
    setSelectedId(candidate.id);
    setDrawerDraftStage(candidate.stage);
    setAssignDraft(candidate.currentRound ? String(candidate.currentRound.interviewerId) : "");
    const round = candidate.currentRound;
    setScheduleDraft(
      round
        ? { date: round.date || "", time: round.time || "", addToHuddle: round.inHuddle || !round.date, meetLink: round.meetLink || "" }
        : EMPTY_SCHEDULE
    );

    if (hasUnseenResult(candidate)) {
      const updated = await request(
        () => axios.post(`${API_URL}/candidates/${candidate.id}/ack`, {}, authHeaders()),
        "Failed to update candidate"
      );
      if (updated) replaceCandidate(updated);
    }
  };

  const dismissResult = async (candidate) => {
    const updated = await request(
      () => axios.post(`${API_URL}/candidates/${candidate.id}/ack`, {}, authHeaders()),
      "Failed to update candidate"
    );
    if (updated) replaceCandidate(updated);
  };

  const closeDrawer = () => setSelectedId(null);

  // 3. Handlers
  const handleAddCustomStage = () => {
    const trimmed = newStageName.trim();
    if (!trimmed) return;
    if (stages.includes(trimmed) || trimmed === REJECTED) {
      alert("This stage layout already exists!");
      return;
    }

    const targetIndex = stages.indexOf(insertAfterStage);
    const updatedStages = [...stages];

    if (targetIndex !== -1) {
      updatedStages.splice(targetIndex + 1, 0, trimmed);
    } else {
      updatedStages.push(trimmed);
    }

    setStages(updatedStages);
    setInsertAfterStage(trimmed);
    setNewStageName("");
  };

  const handleRemoveStage = async (stageToRemove) => {
    if (CORE_STAGES.includes(stageToRemove)) {
      alert("Core systemic stages (Screening, Offers) cannot be deleted.");
      return;
    }
    if (window.confirm(`Are you sure you want to remove stage '${stageToRemove}'? Its candidates move back to Screening.`)) {
      setStages(stages.filter((s) => s !== stageToRemove));
      await request(
        () => axios.post(`${API_URL}/candidates/move-stage`, { from: stageToRemove, to: "Screening" }, authHeaders()),
        "Failed to move candidates"
      );
      loadCandidates();
    }
  };

  const handleStageTransitionDraft = (direction) => {
    const currentStageIndex = stages.indexOf(drawerDraftStage);
    let nextStageIndex = currentStageIndex;

    const frozenStages = ["Final round", ...OFFER_STAGES];

    if (direction === "promote") {
      if (frozenStages.includes(drawerDraftStage) && drawerDraftStage !== "Final round") return;
      if (currentStageIndex < stages.length - 1) nextStageIndex++;
    } else if (direction === "demote" && currentStageIndex > 0) {
      if (OFFER_STAGES.includes(drawerDraftStage)) return;
      nextStageIndex--;
    }

    if (nextStageIndex !== currentStageIndex) {
      setDrawerDraftStage(stages[nextStageIndex]);
    }
  };

  const moveToStage = async (candidate, stage) => {
    const updated = await request(
      () => axios.put(`${API_URL}/candidates/${candidate.id}`, { stage }, authHeaders()),
      "Failed to update stage"
    );
    if (updated) {
      replaceCandidate(updated);
      setDrawerDraftStage(updated.stage);
      setAssignDraft("");
    }
    return updated;
  };

  const handleCommitDrawerChanges = async () => {
    if (activeProfile && (await moveToStage(activeProfile, drawerDraftStage))) closeDrawer();
  };

  const handleGenerateAndSendOfferDraft = async () => {
    if (!activeProfile) return;

    setIsSendingOffer(true);
    const updated = await moveToStage(activeProfile, "Offer sent");
    setIsSendingOffer(false);
    if (!updated) return;

    closeDrawer();
    navigate("/templates", {
      state: {
        intent: "generate_offer_letter",
        candidate: {
          name: updated.name,
          role: updated.role,
          email: updated.email,
          phone: updated.phone || "",
        },
      },
    });
  };

  const handleSetOfferResponse = async (status) => {
    if (activeProfile && (await moveToStage(activeProfile, status))) closeDrawer();
  };

  const handleAssign = async () => {
    if (!activeProfile || !assignDraft) return;
    if (Boolean(scheduleDraft.date) !== Boolean(scheduleDraft.time)) {
      alert("Pick both a date and a time for the interview (or leave both empty).");
      return;
    }

    setAssigning(true);
    const updated = await request(
      () =>
        axios.post(
          `${API_URL}/candidates/${activeProfile.id}/assign`,
          { interviewerId: assignDraft, ...scheduleFields(scheduleDraft) },
          authHeaders()
        ),
      "Failed to assign interviewer"
    );
    setAssigning(false);

    if (updated) {
      replaceCandidate(updated);
      // Show the link Google may have created
      if (updated.currentRound) setScheduleDraft((prev) => ({ ...prev, meetLink: updated.currentRound.meetLink || "" }));
    }
  };

  const handleEdit = (candidate) => {
    setForm({ name: candidate.name, role: candidate.role, email: candidate.email, phone: candidate.phone || "" });
    setEditId(candidate.id);
    setShowModal(true);
    setOpenMenuId(null);
  };

  const handleDelete = async (candidate) => {
    setOpenMenuId(null);
    if (!window.confirm("Are you sure you want to remove this candidate?")) return;

    const done = await request(
      () => axios.delete(`${API_URL}/candidates/${candidate.id}`, authHeaders()),
      "Failed to remove candidate"
    );
    if (done) {
      setCandidates((prev) => prev.filter((c) => c.id !== candidate.id));
      if (selectedId === candidate.id) closeDrawer();
    }
  };

  const handleSaveCandidate = async () => {
    if (!form.name || !form.role || !form.email) {
      alert("Name, Role, and Email fields are mandatory.");
      return;
    }

    const saved = await request(
      () =>
        editId
          ? axios.put(`${API_URL}/candidates/${editId}`, form, authHeaders())
          : axios.post(`${API_URL}/candidates`, form, authHeaders()),
      "Failed to save candidate"
    );
    if (!saved) return;

    if (editId) {
      replaceCandidate(saved);
    } else {
      // New candidate: assign the first round straight away if an interviewer was picked
      let created = saved;
      if (newInterviewerId) {
        const assigned = await request(
          () =>
            axios.post(
              `${API_URL}/candidates/${saved.id}/assign`,
              { interviewerId: newInterviewerId, ...scheduleFields(newSchedule) },
              authHeaders()
            ),
          "Candidate added, but assigning the interviewer failed"
        );
        if (assigned) created = assigned;
      }
      setCandidates((prev) => [...prev, created]);
    }
    setNewInterviewerId("");
    setNewSchedule(EMPTY_SCHEDULE);
    setShowModal(false);
  };

  const filteredCandidates = candidates.filter((candidate) => {
    const matchesSearch =
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = stageFilter === "All Stages" || candidate.stage === stageFilter;
    return matchesSearch && matchesFilter;
  });

  const activeProfile = candidates.find((c) => c.id === selectedId) || null;
  // Last interview round before the offer stages; passing it unlocks the offer letter
  const lastInterviewStage = [...stages].reverse().find(isInterviewStage);

  // 🔔 Results the interviewers recorded that the admin hasn't seen yet
  const newResults = candidates
    .flatMap((c) => c.rounds.filter((r) => !r.seenByAdmin).map((r) => ({ candidate: c, round: r })))
    .sort((a, b) => new Date(b.round.completedAt) - new Date(a.round.completedAt));

  // What the "Interviewer" column says for a candidate
  const interviewerStatus = (c) => {
    if (c.stage === REJECTED) {
      const failed = [...c.rounds].reverse().find((r) => r.result === "Fail");
      return { text: failed ? `Failed ${failed.stage} · ${failed.interviewerName}` : "Rejected", tone: "fail" };
    }
    if (!isInterviewStage(c.stage)) return { text: "—", tone: "" };
    if (c.currentRound) {
      const when = c.currentRound.date ? ` · ${formatSchedule(c.currentRound)}` : "";
      return { text: `${c.currentRound.interviewerName}${when} · awaiting result`, tone: "waiting" };
    }
    if (c.stageResult?.result === "Pass") return { text: "Passed · ready for offer", tone: "pass" };
    return { text: "Needs interviewer", tone: "needs" };
  };

  return (
    <div className="hiring-container-v3">

      {/* HEADER */}
      <div className="top-header-pipeline">
        <div className="header-title-block">
          <div className="icon-badge-core"><Users size={18} /></div>
          <div>
            <h1>Hiring Pipeline</h1>
            <p className="sub-text-telemetry">
              Assign each round to a team member. They record Pass / Fail, and you assign the next round.
            </p>
          </div>
        </div>

        <div className="actions-cluster-v3">
          <button className="btn-ai-sparkle btn-config" onClick={() => setShowSettingsModal(true)}>
            <Settings size={14} /> Configure Rounds
          </button>
          <button className="btn-ai-sparkle">
            <Sparkles size={14} /> Ask AI Engine
          </button>
          <button
            className="btn-primary-action"
            onClick={() => {
              setForm(EMPTY_FORM);
              setNewInterviewerId("");
              setNewSchedule(EMPTY_SCHEDULE);
              setEditId(null);
              setShowModal(true);
            }}
          >
            <Plus size={16} /> Add Candidate
          </button>
        </div>
      </div>

      {(loadError || stagesError) && (
        <p style={{ margin: "0 0 12px", padding: "10px 12px", background: "#fef2f2", color: "#b91c1c", borderRadius: "8px", fontSize: "13px" }}>
          {loadError || stagesError}
        </p>
      )}

      {/* 🔔 NEW INTERVIEW RESULTS */}
      {newResults.length > 0 && (
        <div className="hiring-results-panel">
          <h3><Bell size={15} /> New interview results · {newResults.length}</h3>
          {newResults.map(({ candidate, round }) => {
            const passed = round.result === "Pass";
            const needsNext = passed && isInterviewStage(candidate.stage) && !candidate.currentRound && candidate.stage !== round.stage;
            return (
              <div key={round.id} className="hiring-result-row">
                <div>
                  <strong>{candidate.name}</strong>{" "}
                  <span className={`round-result-pill ${passed ? "pass" : "fail"}`}>{passed ? "Passed" : "Failed"}</span>{" "}
                  {round.stage} with {round.interviewerName}
                  {round.feedback && <span className="hiring-result-feedback">"{round.feedback}"</span>}
                  <span className="hiring-result-next">
                    {!passed
                      ? "Candidate moved to Rejected."
                      : needsNext
                        ? `Now in ${candidate.stage}: assign an interviewer.`
                        : candidate.stage === round.stage
                          ? "Cleared the last round: ready for an offer."
                          : `Now in ${candidate.stage}.`}
                  </span>
                </div>
                <div className="hiring-result-actions">
                  {passed && (
                    <button className="btn-primary-v3" onClick={() => openCandidate(candidate)}>
                      {needsNext ? "Assign next round" : "Open"}
                    </button>
                  )}
                  <button className="btn-secondary-v3" onClick={() => dismissResult(candidate)}>Dismiss</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* FILTER BAR */}
      <div className="workflow-filter-row">
        <div className="search-input-wrapper">
          <Search size={16} className="search-icon-inside" />
          <input
            type="text"
            placeholder="Search candidate or target role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-dropdown-wrapper">
          <Filter size={15} style={{ color: "#64748b" }} />
          <select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
            <option>All Stages</option>
            {[...stages, REJECTED].map((stage) => (
              <option key={stage} value={stage}>{stage}</option>
            ))}
          </select>
        </div>
      </div>

      {/* TABLE DATA */}
      <div className="card table-card-v3">
        <div className="table-responsive-wrapper">
          <table className="doc-table-v3">
            <thead>
              <tr>
                <th>CANDIDATE NAME</th>
                <th>TARGET ROLE</th>
                <th>PIPELINE STAGE</th>
                <th>INTERVIEWER</th>
                <th style={{ textAlign: "right", paddingRight: "24px" }}>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredCandidates.length > 0 ? (
                filteredCandidates.map((c, i) => {
                  const isLastRows = i >= filteredCandidates.length - 2 && filteredCandidates.length > 2;
                  const status = interviewerStatus(c);

                  return (
                    <tr key={c.id} className={`pipeline-row-interactive ${selectedId === c.id ? "row-focused-active" : ""}`}>

                      {/* Name */}
                      <td data-label="Candidate">
                        <div className="candidate-identity-cell" onClick={() => openCandidate(c)}>
                          <div className="avatar-initials">
                            {c.name ? c.name.split(" ").map((n) => n[0]).join("") : "?"}
                          </div>
                          <span className="candidate-primary-name click-trigger-profile">{c.name}</span>
                          {hasUnseenResult(c) && <span className="new-result-dot" title="New interview result" />}
                        </div>
                      </td>

                      {/* Role */}
                      <td data-label="Target Role">
                        <div className="role-cell-block">
                          <Briefcase size={14} style={{ color: "#94a3b8" }} />
                          <span>{c.role}</span>
                        </div>
                      </td>

                      {/* Stage */}
                      <td data-label="Pipeline Stage">
                        <span className={`status-pill-v3 ${statusMap[c.stage] || "default"}`}>
                          <span className="status-dot"></span>
                          {c.stage}
                        </span>
                      </td>

                      {/* Interviewer */}
                      <td data-label="Interviewer">
                        {status.tone === "needs" ? (
                          <button className="assign-inline-btn" onClick={() => openCandidate(c)}>
                            <UserCheck size={14} /> Assign interviewer
                          </button>
                        ) : (
                          <div
                            className={`interviewer-cell-block interviewer-${status.tone} ${status.tone === "waiting" ? "clickable" : ""}`}
                            onClick={status.tone === "waiting" ? () => openCandidate(c) : undefined}
                            title={status.tone === "waiting" ? "Click to reassign" : ""}
                          >
                            <UserCheck size={14} />
                            <span>{status.text}</span>
                          </div>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="actions-cell-v3" style={{ position: "relative" }}>
                        <button
                          className="menu-trigger-dots-v3"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(openMenuId === c.id ? null : c.id);
                          }}
                        >
                          <MoreVertical size={16} />
                        </button>

                        {openMenuId === c.id && (
                          <div className={`dropdown-panel-v3 ${isLastRows ? "open-upwards" : ""}`} ref={menuRef}>
                            {isInterviewStage(c.stage) && (
                              <div className="dropdown-item-v3" onClick={() => { setOpenMenuId(null); openCandidate(c); }}>
                                <UserCheck size={13} /> {c.currentRound ? "Reassign interviewer" : "Assign interviewer"}
                              </div>
                            )}
                            <div className="dropdown-item-v3" onClick={() => handleEdit(c)}>
                              <Edit2 size={13} /> Edit Profile
                            </div>
                            <div className="dropdown-item-v3 delete-action-v3" onClick={() => handleDelete(c)}>
                              <Trash2 size={13} /> Remove Record
                            </div>
                          </div>
                        )}
                      </td>

                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="5" className="empty-state-placeholder-v3">
                    <RefreshCw size={24} className="spin-icon-empty" />
                    <p>No active pipeline records found. Click 'Add Candidate' to add entries.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DRAWER PANEL */}
      {activeProfile && (
        <div className="profile-drawer-overlay" onClick={closeDrawer}>
          <div className="profile-drawer-panel" onClick={(e) => e.stopPropagation()}>

            <div className="drawer-header-panel">
              <div className="drawer-user-meta">
                <div className="drawer-avatar-large">
                  {activeProfile.name ? activeProfile.name.split(" ").map((n) => n[0]).join("") : "?"}
                </div>
                <div>
                  <h2>{activeProfile.name}</h2>
                  <p className="drawer-subtitle">{activeProfile.role}</p>
                </div>
              </div>
              <button className="btn-close-drawer" onClick={closeDrawer}>
                <X size={18} />
              </button>
            </div>

            <div className="drawer-body-content">
              <div className="drawer-section-card">
                <span className="section-label-v3">Current Pipeline Stage</span>
                <div className="drawer-current-stage-banner">
                  <span className={`status-pill-v3 ${statusMap[drawerDraftStage] || "default"}`}>
                    <span className="status-dot"></span>
                    {drawerDraftStage}
                  </span>
                </div>

                {activeProfile.stage === REJECTED ? (
                  <div className="offer-final-lock-card lock-declined">
                    <div className="lock-icon-wrapper"><XCircle size={18} /></div>
                    <div className="lock-text-block">
                      <h4>Rejected</h4>
                      <p>The candidate failed an interview round. See the round history below.</p>
                    </div>
                  </div>
                ) : activeProfile.stage === lastInterviewStage && activeProfile.stageResult?.result === "Pass" ? (
                  <div className="offer-generator-container">
                    <div className="offer-notice-banner">
                      <FileText size={16} className="notice-icon" />
                      <p>Candidate cleared the final round. Ready for offer generation.</p>
                    </div>
                    <button
                      className="btn-generate-offer-primary"
                      disabled={isSendingOffer}
                      onClick={handleGenerateAndSendOfferDraft}
                    >
                      {isSendingOffer ? <>Building Assets...</> : <><Send size={14} /> Generate & Send Offer Letter</>}
                    </button>
                  </div>
                ) : drawerDraftStage === "Offer sent" ? (
                  <div className="offer-management-card">
                    <div className="offer-status-alert">
                      <div className="pulse-indicator-purple">
                        <Send size={15} />
                      </div>
                      <div className="alert-text-block">
                        <h4>Offer Letter Sent</h4>
                        <p>Awaiting response update from candidate.</p>
                      </div>
                    </div>

                    <div className="action-button-split-grid">
                      <button className="action-btn-status accept" onClick={() => handleSetOfferResponse("Offer accepted")}>
                        <CheckCircle size={14} /> Accepted
                      </button>
                      <button className="action-btn-status decline" onClick={() => handleSetOfferResponse("Offer declined")}>
                        <XCircle size={14} /> Declined
                      </button>
                    </div>
                  </div>
                ) : drawerDraftStage === "Offer accepted" || drawerDraftStage === "Offer declined" ? (
                  <div className={`offer-final-lock-card ${drawerDraftStage === "Offer accepted" ? "lock-accepted" : "lock-declined"}`}>
                    <div className="lock-icon-wrapper">
                      {drawerDraftStage === "Offer accepted" ? <CheckCircle size={18} /> : <XCircle size={18} />}
                    </div>
                    <div className="lock-text-block">
                      <h4>Decision Finalized</h4>
                      <p>Status logged as <strong>{drawerDraftStage === "Offer accepted" ? "ACCEPTED" : "DECLINED"}</strong>.</p>
                    </div>
                  </div>
                ) : (
                  <div className="pipeline-action-buttons-grid">
                    <button
                      className="btn-drawer-action demote-btn"
                      disabled={stages.indexOf(drawerDraftStage) === 0}
                      onClick={() => handleStageTransitionDraft("demote")}
                    >
                      <ArrowDownLeft size={16} /> Demote
                    </button>
                    <button className="btn-drawer-action promote-btn" onClick={() => handleStageTransitionDraft("promote")}>
                      Promote <ArrowUpRight size={16} />
                    </button>
                  </div>
                )}
              </div>

              {/* 🎤 ROUND ASSIGNMENT */}
              {isInterviewStage(activeProfile.stage) && !(activeProfile.stageResult?.result === "Pass" && activeProfile.stage === lastInterviewStage) && (
                <div className="drawer-section-card round-assign-box">
                  <span className="section-label-v3">{activeProfile.stage} interviewer</span>
                  {activeProfile.currentRound ? (
                    <p className="round-assign-status waiting">
                      Waiting for <strong>{activeProfile.currentRound.interviewerName}</strong> to record Pass / Fail
                      {activeProfile.currentRound.date
                        ? ` · interview ${formatSchedule(activeProfile.currentRound)}`
                        : ` (assigned ${formatDate(activeProfile.currentRound.assignedAt)})`}
                      .
                    </p>
                  ) : (
                    <p className="round-assign-status needs">No one is assigned to this round yet.</p>
                  )}

                  <label className="round-assign-label">Interviewer</label>
                  <select
                    className="round-assign-input"
                    value={assignDraft}
                    onChange={(e) => setAssignDraft(e.target.value)}
                  >
                    <option value="">Choose a team member…</option>
                    {staff.map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.name}{member.department ? ` (${member.department})` : ""}
                      </option>
                    ))}
                  </select>

                  {/* 🗓️ WHEN */}
                  <div className="round-assign-row">
                    <div>
                      <label className="round-assign-label">Date</label>
                      <input
                        type="date"
                        className="round-assign-input"
                        value={scheduleDraft.date}
                        onChange={(e) => setScheduleDraft({ ...scheduleDraft, date: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="round-assign-label">Time</label>
                      <input
                        type="time"
                        className="round-assign-input"
                        value={scheduleDraft.time}
                        onChange={(e) => setScheduleDraft({ ...scheduleDraft, time: e.target.value })}
                      />
                    </div>
                  </div>

                  <label className="round-assign-check">
                    <input
                      type="checkbox"
                      checked={scheduleDraft.addToHuddle}
                      onChange={(e) => setScheduleDraft({ ...scheduleDraft, addToHuddle: e.target.checked })}
                    />
                    Add to the interviewer's Daily huddle
                  </label>

                  <label className="round-assign-label">Meeting link (optional)</label>
                  <input
                    type="text"
                    className="round-assign-input"
                    placeholder="Paste a Meet link, or leave empty (auto-created if Google is connected)"
                    value={scheduleDraft.meetLink}
                    onChange={(e) => setScheduleDraft({ ...scheduleDraft, meetLink: e.target.value })}
                  />

                  <button
                    className="btn-primary-v3 round-assign-submit"
                    onClick={handleAssign}
                    disabled={!assignDraft || assigning}
                  >
                    {assigning ? "Saving..." : activeProfile.currentRound ? "Save changes" : "Assign interview"}
                  </button>
                </div>
              )}

              {/* 📜 ROUND HISTORY */}
              {activeProfile.rounds.length > 0 && (
                <div className="drawer-section-card round-history">
                  <span className="section-label-v3">Interview rounds</span>
                  {activeProfile.rounds.map((round) => (
                    <div key={round.id} className="round-history-item">
                      <div className="round-history-head">
                        <strong>{round.stage}</strong>
                        <span className={`round-result-pill ${round.result.toLowerCase()}`}>
                          {round.result === "Pending" ? "Awaiting result" : round.result === "Pass" ? "Passed" : "Failed"}
                        </span>
                      </div>
                      <span className="round-history-meta">
                        {round.interviewerName} · {round.date ? `interview ${formatSchedule(round)}` : `assigned ${formatDate(round.assignedAt)}`}
                        {round.inHuddle && " · on Daily huddle"}
                        {round.completedAt && ` · result ${formatDate(round.completedAt)}`}
                      </span>
                      {round.feedback && <p className="round-history-feedback">"{round.feedback}"</p>}
                    </div>
                  ))}
                </div>
              )}

              <div className="drawer-section-card telemetry-data-list">
                <span className="section-label-v3">Contact & Meta Info</span>

                <div className="meta-info-item-v3">
                  <Mail size={15} />
                  <div>
                    <label>Email Address</label>
                    <span>{activeProfile.email || "N/A"}</span>
                  </div>
                </div>

                <div className="meta-info-item-v3">
                  <Phone size={15} />
                  <div>
                    <label>Contact Line</label>
                    <span>{activeProfile.phone || "N/A"}</span>
                  </div>
                </div>

                <div className="meta-info-item-v3">
                  <UserCheck size={15} />
                  <div>
                    <label>Current Interviewer</label>
                    <span>{activeProfile.interviewer || "Unassigned"}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="drawer-footer-panel control-action-dual-row">
              <button className="btn-secondary-v3" style={{ flex: 1 }} onClick={closeDrawer}>
                Close
              </button>
              {!OFFER_STAGES.includes(drawerDraftStage) && activeProfile.stage !== REJECTED && (
                <button
                  className="btn-primary-v3"
                  style={{ flex: 2 }}
                  onClick={handleCommitDrawerChanges}
                  disabled={drawerDraftStage === activeProfile.stage}
                >
                  Save Sync
                </button>
              )}
              {activeProfile.stage === REJECTED && (
                <button
                  className="btn-primary-v3"
                  style={{ flex: 2 }}
                  onClick={() => moveToStage(activeProfile, [...activeProfile.rounds].reverse().find((r) => r.result === "Fail")?.stage || stages[0])}
                >
                  Reopen candidate
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* CONFIGURE ROUNDS MODAL */}
      {showSettingsModal && (
        <div className="modal-overlay-v3" onClick={() => setShowSettingsModal(false)}>
          <div className="modal-content-card-v3" style={{ maxWidth: '600px' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-v3">
              <h3>Configure Custom Interview Rounds</h3>
              <p>Add new evaluations between specific stages or remove existing ones.</p>
            </div>

            <div className="modal-form-body-v3">
              <div className="input-field-group-v3 flex-responsive-row">
                <div style={{ flex: '2', minWidth: '180px' }}>
                  <label>New Stage Name</label>
                  <input
                    type="text"
                    placeholder="e.g. HR Fitment"
                    value={newStageName}
                    onChange={(e) => setNewStageName(e.target.value)}
                  />
                </div>

                <div style={{ flex: '1.5', minWidth: '140px' }}>
                  <label>Insert After Stage</label>
                  <select
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: '1.5px solid #e2e8f0', fontSize: '13px' }}
                    value={insertAfterStage}
                    onChange={(e) => setInsertAfterStage(e.target.value)}
                  >
                    {stages
                      .filter((s) => !OFFER_STAGES.includes(s))
                      .map((stage) => (
                        <option key={stage} value={stage}>{stage}</option>
                      ))}
                  </select>
                </div>

                <button className="btn-primary-v3" onClick={handleAddCustomStage} style={{ height: '41px', padding: '0 20px', alignSelf: 'flex-end' }}>
                  Add
                </button>
              </div>

              <div style={{ marginTop: '24px' }}>
                <label className="section-label-v3" style={{ marginBottom: '10px', display: 'block' }}>Active Workflow Sequence</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '220px', overflowY: 'auto' }}>
                  {stages.map((stage, index) => {
                    const isSystemic = CORE_STAGES.includes(stage);
                    return (
                      <div key={stage} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '500' }}>
                          {index + 1}. {stage} {isSystemic && <small style={{ color: '#64748b', fontWeight: 'normal', marginLeft: '6px' }}>(Core)</small>}
                        </span>
                        {!isSystemic && (
                          <button
                            style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                            onClick={() => handleRemoveStage(stage)}
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="modal-footer-v3">
              <button className="btn-primary-v3" style={{ width: '100%' }} onClick={() => setShowSettingsModal(false)}>
                Finish Configuration
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT / ADD MODAL */}
      {showModal && (
        <div className="modal-overlay-v3" onClick={() => setShowModal(false)}>
          <div className="modal-content-card-v3" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-v3">
              <h3>{editId ? "Modify Candidate Profile" : "Onboard New Candidate"}</h3>
              <p>
                {editId
                  ? "Interviewers are assigned per round from the candidate's panel."
                  : "Optionally pick who interviews the first round now."}
              </p>
            </div>

            <div className="modal-form-body-v3">
              <div className="input-field-group-v3">
                <label>Candidate Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Karan Joshi"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="input-field-group-v3">
                <label>Target Role Designation</label>
                <input
                  type="text"
                  placeholder="e.g. Frontend Developer"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                />
              </div>

              <div className="input-field-group-v3">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. candidate@domain.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="input-field-group-v3">
                <label>Mobile Contact</label>
                <input
                  type="text"
                  placeholder="e.g. +91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              {!editId && (
                <div className="input-field-group-v3">
                  <label>Interviewer for {stages[0] || "Screening"} (optional)</label>
                  <select
                    className="assign-modal-select"
                    value={newInterviewerId}
                    onChange={(e) => setNewInterviewerId(e.target.value)}
                  >
                    <option value="">Assign later</option>
                    {staff.map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.name}{member.department ? ` (${member.department})` : ""}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {!editId && newInterviewerId && (
                <>
                  <div className="input-field-group-v3 flex-responsive-row">
                    <div style={{ flex: 1 }}>
                      <label>Interview date</label>
                      <input
                        type="date"
                        value={newSchedule.date}
                        onChange={(e) => setNewSchedule({ ...newSchedule, date: e.target.value })}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label>Time</label>
                      <input
                        type="time"
                        value={newSchedule.time}
                        onChange={(e) => setNewSchedule({ ...newSchedule, time: e.target.value })}
                      />
                    </div>
                  </div>
                  <label className="round-assign-check">
                    <input
                      type="checkbox"
                      checked={newSchedule.addToHuddle}
                      onChange={(e) => setNewSchedule({ ...newSchedule, addToHuddle: e.target.checked })}
                    />
                    Add to the interviewer's Daily huddle
                  </label>
                </>
              )}
            </div>

            <div className="modal-footer-v3">
              <button onClick={() => setShowModal(false)} className="btn-secondary-v3">Cancel</button>
              <button className="btn-primary-v3" onClick={handleSaveCandidate}>
                {editId ? "Save Changes" : "Deploy Candidate"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
