// import { useState, useContext } from "react";
// import "../styles/layout.css";
// import "../styles/huddle.css";
// import { TeamContext } from "../context/TeamContext";

// export default function Huddle() {
//   const { members } = useContext(TeamContext);

//   const [meetLink, setMeetLink] = useState("");
//   const [meetingStarted, setMeetingStarted] = useState(false);
//   const [showSchedule, setShowSchedule] = useState(false);

//   // schedule states
//   const [title, setTitle] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [repeat, setRepeat] = useState("Once");

//   // participants
//   const [selectedParticipants, setSelectedParticipants] = useState([]);

//   // 🚀 START MEETING
//   const startHuddle = () => {
//     const url = "https://meet.google.com/new";
//     window.open(url, "_blank");
//     setMeetingStarted(true);
//   };

//   // 📩 SEND INVITE
//   const handleSendInvite = () => {
//     if (!title || !date || !time) {
//       alert("Please fill all required fields");
//       return;
//     }

//     console.log({
//       title,
//       date,
//       time,
//       repeat,
//       participants: selectedParticipants.map((p) => p.email),
//     });

//     alert("Invite Sent (demo)");

//     // reset
//     setTitle("");
//     setDate("");
//     setTime("");
//     setRepeat("Once");
//     setSelectedParticipants([]);
//     setShowSchedule(false);
//   };

//   return (
//     <>
//       {/* HEADER */}
//       <div className="top-header">
//         <h1>{showSchedule ? "Schedule Meeting" : "Daily Huddle"}</h1>

//         <div className="header">
//           {!showSchedule ? (
//             <>
//               <button className="btn primary" onClick={startHuddle}>
//                 Start Huddle
//               </button>

//               <button
//                 className="btn primary"
//                 onClick={() => setShowSchedule(true)}
//               >
//                 Schedule
//               </button>
//             </>
//           ) : (
//             <button className="btn" onClick={() => setShowSchedule(false)}>
//               ← Back
//             </button>
//           )}
//         </div>
//       </div>

//       {/* SCHEDULE UI */}
//       {showSchedule ? (
//         <div className="card">
//           {/* Title */}
//           <input
//             type="text"
//             placeholder="Title - Purpose of the meeting"
//             className="input"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//           />

//           {/* Date & Time */}
//           <div className="schedule-row">
//             <input
//               type="date"
//               className="input"
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//             />

//             <input
//               type="time"
//               className="input"
//               value={time}
//               onChange={(e) => setTime(e.target.value)}
//             />
//           </div>

//           {/* Repeat */}
//           <div className="repeat-row">
//             {["Once", "Weekly", "Mon-Fri", "Daily"].map((item) => (
//               <button
//                 key={item}
//                 className={`repeat-btn ${
//                   repeat === item ? "active" : ""
//                 }`}
//                 onClick={() => setRepeat(item)}
//               >
//                 {item}
//               </button>
//             ))}
//           </div>

//           {/* 👥 PARTICIPANTS */}
//           <div className="participants-container">

//             {/* Dropdown */}
//             <select
//               className="input"
//               value=""
//               onChange={(e) => {
//                 const selected = members.find(
//                   (m) => m.email === e.target.value
//                 );

//                 if (
//                   selected &&
//                   !selectedParticipants.some((p) => p.id === selected.id)
//                 ) {
//                   setSelectedParticipants([
//                     ...selectedParticipants,
//                     selected,
//                   ]);
//                 }
//               }}
//             >
//               <option value="" disabled>
//                 Add participants
//               </option>

//               {members.map((m) => (
//                 <option key={m.id} value={m.email}>
//                   {m.name} ({m.role}) - {m.email}
//                 </option>
//               ))}
//             </select>

//             {/* Selected Chips */}
//             <div className="chips">
//               {selectedParticipants.map((p) => (
//                 <div key={p.id} className="chip">
//                   {p.name}
//                   <span
//                     className="remove-chip"
//                     onClick={() =>
//                       setSelectedParticipants(
//                         selectedParticipants.filter(
//                           (x) => x.id !== p.id
//                         )
//                       )
//                     }
//                   >
//                     ✕
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Submit */}
//           <div style={{ display: "flex", justifyContent: "flex-end" }}>
//             <button className="btn primary" onClick={handleSendInvite}>
//               Send Invite
//             </button>
//           </div>
//         </div>
//       ) : (
//         <>
//           {/* Meeting Started Banner */}
//           {meetingStarted && (
//             <div className="meeting-banner">
//               ✅ Meeting started — share link with team
//             </div>
//           )}

//           {/* Join Meeting */}
//           <div className="card">
//             <h3>Join / Add Meeting</h3>

//             <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
//               <input
//                 type="text"
//                 placeholder="Paste Google Meet link..."
//                 value={meetLink}
//                 onChange={(e) => setMeetLink(e.target.value)}
//                 className="input"
//               />

//               <button
//                 className="btn"
//                 onClick={() =>
//                   meetLink && window.open(meetLink, "_blank")
//                 }
//               >
//                 Join
//               </button>
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   );
// }









// import { useState, useContext, useEffect } from "react";
// import "../styles/layout.css";
// import "../styles/huddle.css";
// import { TeamContext } from "../context/TeamContext";

// export default function Huddle() {
//   const { members } = useContext(TeamContext);

//   const [meetLink, setMeetLink] = useState("");
//   const [meetingStarted, setMeetingStarted] = useState(false);
//   const [showSchedule, setShowSchedule] = useState(false);

//   // schedule states
//   const [title, setTitle] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [repeat, setRepeat] = useState("Once");

//   // participants
//   const [selectedParticipants, setSelectedParticipants] = useState([]);
  
//   // 📅 Live state for upcoming meetings inside Huddle page bottom layout
//   const [localMeetings, setLocalMeetings] = useState([]);

//   // Load existing meetings for the bottom list view stream
//   const loadMeetingsStream = () => {
//     const saved = localStorage.getItem("launchos_meetings");
//     if (saved) {
//       try { setLocalMeetings(JSON.parse(saved)); } catch (e) { setLocalMeetings([]); }
//     }
//   };

//   useEffect(() => {
//     loadMeetingsStream();
//   }, [showSchedule]); // Reload when view toggles back

//   // 🚀 START MEETING
//   const startHuddle = () => {
//     const url = "https://meet.google.com/new";
//     window.open(url, "_blank");
//     setMeetingStarted(true);
//   };

//   // 📩 SEND INVITE (Connected to LocalStorage stream)
//   const handleSendInvite = () => {
//     if (!title || !date || !time) {
//       alert("Please fill all required fields");
//       return;
//     }

//     // Participants format handler to parse custom strings cleanly on Dashboard card
//     const participantNames = selectedParticipants.length > 0 
//       ? selectedParticipants.map(p => p.name).join(", ") 
//       : "All Team";

//     const newMeetingData = {
//       title,
//       date,
//       time,
//       frequency: repeat,
//       participants: participantNames,
//       createdAt: new Date().getTime()
//     };

//     // Pull current stream array, append new payload, step up back to disk
//     const existingMeets = JSON.parse(localStorage.getItem("launchos_meetings") || "[]");
//     const updatedMeetsList = [newMeetingData, ...existingMeets];
//     localStorage.setItem("launchos_meetings", JSON.stringify(updatedMeetsList));

//     alert("Invite Sent and Synced to Dashboard!");

//     // Reset components back to base matrix state
//     setTitle("");
//     setDate("");
//     setTime("");
//     setRepeat("Once");
//     setSelectedParticipants([]);
//     setShowSchedule(false);
//   };

//   return (
//     <>
//       {/* HEADER */}
//       <div className="top-header">
//         <h1>{showSchedule ? "Schedule Meeting" : "Daily Huddle"}</h1>

//         <div className="header">
//           {!showSchedule ? (
//             <>
//               <button className="btn primary" onClick={startHuddle} style={{ marginRight: "10px" }}>
//                 Start Huddle
//               </button>

//               <button
//                 className="btn primary"
//                 onClick={() => setShowSchedule(true)}
//               >
//                 Schedule
//               </button>
//             </>
//           ) : (
//             <button className="btn" onClick={() => setShowSchedule(false)}>
//               ← Back
//             </button>
//           )}
//         </div>
//       </div>

//       {/* SCHEDULE UI */}
//       {showSchedule ? (
//         <div className="card">
//           {/* Title */}
//           <input
//             type="text"
//             placeholder="Title - Purpose of the meeting"
//             className="input"
//             style={{ marginBottom: "16px", width: "100%", padding: "12px", boxSizing: "border-box" }}
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//           />

//           {/* Date & Time */}
//           <div className="schedule-row" style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
//             <input
//               type="date"
//               className="input"
//               style={{ flex: 1, padding: "12px" }}
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//             />

//             <input
//               type="time"
//               className="input"
//               style={{ flex: 1, padding: "12px" }}
//               value={time}
//               onChange={(e) => setTime(e.target.value)}
//             />
//           </div>

//           {/* Repeat */}
//           <div className="repeat-row" style={{ display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
//             {["Once", "Weekly", "Mon-Fri", "Daily"].map((item) => (
//               <button
//                 key={item}
//                 className={`repeat-btn ${
//                   repeat === item ? "active" : ""
//                 }`}
//                 style={{
//                   padding: "8px 16px",
//                   border: "1px solid #e2e8f0",
//                   borderRadius: "6px",
//                   background: repeat === item ? "#4f46e5" : "#fff",
//                   color: repeat === item ? "#fff" : "#1e293b",
//                   cursor: "pointer"
//                 }}
//                 onClick={() => setRepeat(item)}
//               >
//                 {item}
//               </button>
//             ))}
//           </div>

//           {/* 👥 PARTICIPANTS */}
//           <div className="participants-container" style={{ marginBottom: "16px" }}>
//             {/* Dropdown */}
//             <select
//               className="input"
//               style={{ width: "100%", padding: "12px", marginBottom: "12px" }}
//               value=""
//               onChange={(e) => {
//                 const selected = members.find(
//                   (m) => m.email === e.target.value
//                 );

//                 if (
//                   selected &&
//                   !selectedParticipants.some((p) => p.id === selected.id)
//                 ) {
//                   setSelectedParticipants([
//                     ...selectedParticipants,
//                     selected,
//                   ]);
//                 }
//               }}
//             >
//               <option value="" disabled>
//                 Add participants
//               </option>

//               {members && members.map((m) => (
//                 <option key={m.id} value={m.email}>
//                   {m.name} ({m.role}) - {m.email}
//                 </option>
//               ))}
//             </select>

//             {/* Selected Chips */}
//             <div className="chips" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
//               {selectedParticipants.map((p) => (
//                 <div key={p.id} className="chip" style={{ background: "#f1f5f9", padding: "6px 12px", borderRadius: "20px", display: "flex", alignItems: "center", gap: "6px", fontSize: "13px" }}>
//                   {p.name}
//                   <span
//                     className="remove-chip"
//                     style={{ cursor: "pointer", color: "#ef4444", fontWeight: "bold" }}
//                     onClick={() =>
//                       setSelectedParticipants(
//                         selectedParticipants.filter(
//                           (x) => x.id !== p.id
//                         )
//                       )
//                     }
//                   >
//                     ✕
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Submit */}
//           <div style={{ display: "flex", justifyContent: "flex-end" }}>
//             <button className="btn primary" onClick={handleSendInvite}>
//               Send Invite
//             </button>
//           </div>
//         </div>
//       ) : (
//         <>
//           {/* Meeting Started Banner */}
//           {meetingStarted && (
//             <div className="meeting-banner" style={{ background: "#d1fae5", color: "#065f46", padding: "12px", borderRadius: "8px", marginBottom: "16px", fontWeight: "500" }}>
//               ✅ Meeting started — share link with team
//             </div>
//           )}

//           {/* Join Meeting */}
//           <div className="card">
//             <h3>Join / Add Meeting</h3>

//             <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
//               <input
//                 type="text"
//                 placeholder="Paste Google Meet link..."
//                 value={meetLink}
//                 onChange={(e) => setMeetLink(e.target.value)}
//                 className="input"
//                 style={{ flex: 1, padding: "12px" }}
//               />

//               <button
//                 className="btn"
//                 onClick={() =>
//                   meetLink && window.open(meetLink, "_blank")
//                 }
//               >
//                 Join
//               </button>
//             </div>
//           </div>

//           {/* 📅 LIVE STREAM: Upcoming Scheduled Meetings on Huddle page bottom row */}
//           <div className="card" style={{ marginTop: "20px" }}>
//             <h3>Upcoming Scheduled Meetings</h3>
//             <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
//               {localMeetings.length > 0 ? (
//                 localMeetings.map((meet, index) => (
//                   <div key={index} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
//                     <div>
//                       <h4 style={{ margin: "0 0 4px 0", fontSize: "14px", color: "#1e293b" }}>{meet.title}</h4>
//                       <p style={{ margin: "0", fontSize: "12px", color: "#64748b" }}>👥 {meet.participants}</p>
//                     </div>
//                     <div style={{ textAlign: "right" }}>
//                       <span style={{ background: "#4f46e5", color: "#fff", padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "bold" }}>{meet.time}</span>
//                       <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>{meet.date} ({meet.frequency})</div>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <p style={{ fontSize: "13px", color: "#64748b", textAlign: "center", margin: "10px 0" }}>No upcoming meetings scheduled yet.</p>
//               )}
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   );
// }




// import { useState, useContext, useEffect } from "react";
// import "../styles/layout.css";
// import "../styles/huddle.css";
// import { TeamContext } from "../context/TeamContext";

// export default function Huddle() {
//   const { members } = useContext(TeamContext);

//   const [meetLink, setMeetLink] = useState("");
//   const [meetingStarted, setMeetingStarted] = useState(false);
//   const [showSchedule, setShowSchedule] = useState(false);

//   // schedule states
//   const [title, setTitle] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [repeat, setRepeat] = useState("Once");

//   // participants
//   const [selectedParticipants, setSelectedParticipants] = useState([]);
  
//   // 📅 Live state for upcoming meetings inside Huddle page bottom layout
//   const [localMeetings, setLocalMeetings] = useState(() => {
//     try {
//       const saved = localStorage.getItem("launchos_meetings");
//       return saved ? JSON.parse(saved) : [];
//     } catch (e) {
//       return [];
//     }
//   });

//   // 📡 Real-time Telemetry Pipeline (Dono tabs/components ko aaps mein jod ke rakhega live)
//   useEffect(() => {
//     const syncMeetingsStream = () => {
//       const saved = localStorage.getItem("launchos_meetings");
//       if (saved) {
//         try {
//           setLocalMeetings(JSON.parse(saved));
//         } catch (e) {
//           setLocalMeetings([]);
//         }
//       } else {
//         setLocalMeetings([]);
//       }
//     };

//     window.addEventListener("storage", syncMeetingsStream);
//     const livePoll = setInterval(syncMeetingsStream, 1000); // 1-second dynamic heartbeat poll

//     return () => {
//       window.removeEventListener("storage", syncMeetingsStream);
//       clearInterval(livePoll);
//     };
//   }, []);

//   // 🚀 START MEETING
//   const startHuddle = () => {
//     const url = "https://meet.google.com/new";
//     window.open(url, "_blank");
//     setMeetingStarted(true);
//   };

//   // 📩 SEND INVITE (Connected to LocalStorage stream)
//   const handleSendInvite = () => {
//     if (!title.trim() || !date || !time) {
//       alert("Please fill all required fields (Title, Date, and Time)!");
//       return;
//     }

//     // Participants format handler to parse custom strings cleanly on Dashboard card
//     const participantNames = selectedParticipants.length > 0 
//       ? selectedParticipants.map(p => p.name).join(", ") 
//       : "All Team";

//     const newMeetingData = {
//       id: Date.now(), // Unique ID for safe filters
//       title: title.trim(),
//       date,
//       time,
//       frequency: repeat,
//       participants: participantNames,
//       createdAt: new Date().getTime()
//     };

//     // Pull current stream array, append naye payload, push safely to disk
//     let existingMeets = [];
//     try {
//       const saved = localStorage.getItem("launchos_meetings");
//       existingMeets = saved ? JSON.parse(saved) : [];
//     } catch (e) {
//       existingMeets = [];
//     }

//     const updatedMeetsList = [newMeetingData, ...existingMeets];
//     localStorage.setItem("launchos_meetings", JSON.stringify(updatedMeetsList));
//     setLocalMeetings(updatedMeetsList); // Immediate state refresh push

//     alert("Invite Sent and Synced to Dashboard!");

//     // Reset components back to base matrix state
//     setTitle("");
//     setDate("");
//     setTime("");
//     setRepeat("Once");
//     setSelectedParticipants([]);
//     setShowSchedule(false);
//   };

//   return (
//     <>
//       {/* HEADER */}
//       <div className="top-header">
//         <h1>{showSchedule ? "Schedule Meeting" : "Daily Huddle"}</h1>

//         <div className="header">
//           {!showSchedule ? (
//             <>
//               <button className="btn primary" onClick={startHuddle} style={{ marginRight: "10px" }}>
//                 Start Huddle
//               </button>

//               <button
//                 className="btn primary"
//                 onClick={() => setShowSchedule(true)}
//               >
//                 Schedule
//               </button>
//             </>
//           ) : (
//             <button className="btn" onClick={() => setShowSchedule(false)}>
//               ← Back
//             </button>
//           )}
//         </div>
//       </div>

//       {/* SCHEDULE UI */}
//       {showSchedule ? (
//         <div className="card">
//           {/* Title */}
//           <input
//             type="text"
//             placeholder="Title - Purpose of the meeting"
//             className="input"
//             style={{ marginBottom: "16px", width: "100%", padding: "12px", boxSizing: "border-box" }}
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//           />

//           {/* Date & Time */}
//           <div className="schedule-row" style={{ display: "flex", gap: "16px", marginBottom: "16px" }}>
//             <input
//               type="date"
//               className="input"
//               style={{ flex: 1, padding: "12px" }}
//               value={date}
//               onChange={(e) => setDate(e.target.value)}
//             />

//             <input
//               type="time"
//               className="input"
//               style={{ flex: 1, padding: "12px" }}
//               value={time}
//               onChange={(e) => setTime(e.target.value)}
//             />
//           </div>

//           {/* Repeat */}
//           <div className="repeat-row" style={{ display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
//             {["Once", "Weekly", "Mon-Fri", "Daily"].map((item) => (
//               <button
//                 key={item}
//                 className={`repeat-btn ${repeat === item ? "active" : ""}`}
//                 style={{
//                   padding: "8px 16px",
//                   border: "1px solid #e2e8f0",
//                   borderRadius: "6px",
//                   background: repeat === item ? "#4f46e5" : "#fff",
//                   color: repeat === item ? "#fff" : "#1e293b",
//                   cursor: "pointer"
//                 }}
//                 onClick={() => setRepeat(item)}
//               >
//                 {item}
//               </button>
//             ))}
//           </div>

//           {/* 👥 PARTICIPANTS */}
//           <div className="participants-container" style={{ marginBottom: "16px" }}>
//             {/* Dropdown */}
//             <select
//               className="input"
//               style={{ width: "100%", padding: "12px", marginBottom: "12px" }}
//               value=""
//               onChange={(e) => {
//                 const selected = members.find(
//                   (m) => m.email === e.target.value
//                 );

//                 // Type-safe id check via String casting wrapper
//                 if (
//                   selected &&
//                   !selectedParticipants.some((p) => String(p.id) === String(selected.id))
//                 ) {
//                   setSelectedParticipants([
//                     ...selectedParticipants,
//                     selected,
//                   ]);
//                 }
//               }}
//             >
//               <option value="" disabled>
//                 Add participants
//               </option>

//               {members && members.map((m) => (
//                 <option key={m.id} value={m.email}>
//                   {m.name} ({m.role}) - {m.email}
//                 </option>
//               ))}
//             </select>

//             {/* Selected Chips */}
//             <div className="chips" style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
//               {selectedParticipants.map((p) => (
//                 <div key={p.id} className="chip" style={{ background: "#f1f5f9", padding: "6px 12px", borderRadius: "20px", display: "flex", alignItems: "center", gap: "6px", fontSize: "13px" }}>
//                   {p.name}
//                   <span
//                     className="remove-chip"
//                     style={{ cursor: "pointer", color: "#ef4444", fontWeight: "bold" }}
//                     onClick={() =>
//                       setSelectedParticipants(
//                         selectedParticipants.filter(
//                           (x) => String(x.id) !== String(p.id)
//                         )
//                       )
//                     }
//                   >
//                     ✕
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Submit */}
//           <div style={{ display: "flex", justifyContent: "flex-end" }}>
//             <button className="btn primary" onClick={handleSendInvite}>
//               Send Invite
//             </button>
//           </div>
//         </div>
//       ) : (
//         <>
//           {/* Meeting Started Banner */}
//           {meetingStarted && (
//             <div className="meeting-banner" style={{ background: "#d1fae5", color: "#065f46", padding: "12px", borderRadius: "8px", marginBottom: "16px", fontWeight: "500" }}>
//               ✅ Meeting started — share link with team
//             </div>
//           )}

//           {/* Join Meeting */}
//           <div className="card">
//             <h3>Join / Add Meeting</h3>

//             <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
//               <input
//                 type="text"
//                 placeholder="Paste Google Meet link..."
//                 value={meetLink}
//                 onChange={(e) => setMeetLink(e.target.value)}
//                 className="input"
//                 style={{ flex: 1, padding: "12px" }}
//               />

//               <button
//                 className="btn"
//                 onClick={() =>
//                   meetLink && window.open(meetLink, "_blank")
//                 }
//               >
//                 Join
//               </button>
//             </div>
//           </div>

//           {/* 📅 LIVE STREAM: Upcoming Scheduled Meetings */}
//           <div className="card" style={{ marginTop: "20px" }}>
//             <h3>Upcoming Scheduled Meetings</h3>
//             <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
//               {localMeetings.length > 0 ? (
//                 localMeetings.map((meet, index) => (
//                   <div key={index} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", background: "#f8fafc", borderRadius: "8px", border: "1px solid #e2e8f0" }}>
//                     <div>
//                       <h4 style={{ margin: "0 0 4px 0", fontSize: "14px", color: "#1e293b" }}>{meet.title}</h4>
//                       <p style={{ margin: "0", fontSize: "12px", color: "#64748b" }}>👥 {meet.participants}</p>
//                     </div>
//                     <div style={{ textAlign: "right" }}>
//                       <span style={{ background: "#4f46e5", color: "#fff", padding: "2px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "bold" }}>{meet.time}</span>
//                       <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>{meet.date} ({meet.frequency})</div>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <p style={{ fontSize: "13px", color: "#64748b", textAlign: "center", margin: "10px 0" }}>No upcoming meetings scheduled yet.</p>
//               )}
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   );
// }




import { useState, useContext, useEffect } from "react";
import "../styles/huddle.css";
import { TeamContext } from "../context/TeamContext";

export default function Huddle() {
  const { members } = useContext(TeamContext);

  const [meetLink, setMeetLink] = useState("");
  const [meetingStarted, setMeetingStarted] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);

  // schedule states
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [repeat, setRepeat] = useState("Once");

  // participants
  const [selectedParticipants, setSelectedParticipants] = useState([]);

  // 📅 Live state for upcoming meetings inside Huddle page bottom layout
  const [localMeetings, setLocalMeetings] = useState(() => {
    try {
      const saved = localStorage.getItem("launchos_meetings");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // 📡 Real-time Telemetry Pipeline
  useEffect(() => {
    const syncMeetingsStream = () => {
      const saved = localStorage.getItem("launchos_meetings");
      if (saved) {
        try {
          setLocalMeetings(JSON.parse(saved));
        } catch (e) {
          setLocalMeetings([]);
        }
      } else {
        setLocalMeetings([]);
      }
    };

    window.addEventListener("storage", syncMeetingsStream);
    const livePoll = setInterval(syncMeetingsStream, 1000);

    return () => {
      window.removeEventListener("storage", syncMeetingsStream);
      clearInterval(livePoll);
    };
  }, []);

  // 🚀 START MEETING
  const startHuddle = () => {
    const url = "https://meet.google.com/new";
    window.open(url, "_blank");
    setMeetingStarted(true);
  };

  // 📩 SEND INVITE
  const handleSendInvite = () => {
    if (!title.trim() || !date || !time) {
      alert("Please fill all required fields (Title, Date, and Time)!");
      return;
    }

    const participantNames =
      selectedParticipants.length > 0
        ? selectedParticipants.map((p) => p.name).join(", ")
        : "All Team";

    const newMeetingData = {
      id: Date.now(),
      title: title.trim(),
      date,
      time,
      frequency: repeat,
      participants: participantNames,
      createdAt: new Date().getTime(),
    };

    let existingMeets = [];
    try {
      const saved = localStorage.getItem("launchos_meetings");
      existingMeets = saved ? JSON.parse(saved) : [];
    } catch (e) {
      existingMeets = [];
    }

    const updatedMeetsList = [newMeetingData, ...existingMeets];
    localStorage.setItem(
      "launchos_meetings",
      JSON.stringify(updatedMeetsList)
    );
    setLocalMeetings(updatedMeetsList);

    alert("Invite Sent and Synced to Dashboard!");

    setTitle("");
    setDate("");
    setTime("");
    setRepeat("Once");
    setSelectedParticipants([]);
    setShowSchedule(false);
  };

  return (
    <div className="huddle-container">
      {/* HEADER */}
      <div className="top-header">
        <h1>{showSchedule ? "Schedule Meeting" : "Daily Huddle"}</h1>

        <div className="huddle-header-actions">
          {!showSchedule ? (
            <>
              <button className="btn primary" onClick={startHuddle}>
                Start Huddle
              </button>

              <button
                className="btn primary"
                onClick={() => setShowSchedule(true)}
              >
                Schedule
              </button>
            </>
          ) : (
            <button className="btn" onClick={() => setShowSchedule(false)}>
              ← Back
            </button>
          )}
        </div>
      </div>

      {/* SCHEDULE UI */}
      {showSchedule ? (
        <div className="card">
          {/* Title */}
          <input
            type="text"
            placeholder="Title - Purpose of the meeting"
            className="input"
            style={{ marginBottom: "16px", width: "100%" }}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* Date & Time */}
          <div className="schedule-row">
            <input
              type="date"
              className="input"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <input
              type="time"
              className="input"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>

          {/* Repeat */}
          <div className="repeat-row">
            {["Once", "Weekly", "Mon-Fri", "Daily"].map((item) => (
              <button
                key={item}
                className={`repeat-btn ${repeat === item ? "active" : ""}`}
                onClick={() => setRepeat(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {/* 👥 PARTICIPANTS */}
          <div className="participants-container">
            <select
              className="input"
              style={{ width: "100%", marginBottom: "12px" }}
              value=""
              onChange={(e) => {
                const selected = members.find(
                  (m) => m.email === e.target.value
                );

                if (
                  selected &&
                  !selectedParticipants.some(
                    (p) => String(p.id) === String(selected.id)
                  )
                ) {
                  setSelectedParticipants([
                    ...selectedParticipants,
                    selected,
                  ]);
                }
              }}
            >
              <option value="" disabled>
                Add participants
              </option>

              {members &&
                members.map((m) => (
                  <option key={m.id} value={m.email}>
                    {m.name} ({m.role}) - {m.email}
                  </option>
                ))}
            </select>

            {/* Selected Chips */}
            <div className="chips">
              {selectedParticipants.map((p) => (
                <div key={p.id} className="chip">
                  {p.name}
                  <span
                    className="remove-chip"
                    onClick={() =>
                      setSelectedParticipants(
                        selectedParticipants.filter(
                          (x) => String(x.id) !== String(p.id)
                        )
                      )
                    }
                  >
                    ✕
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Submit */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "16px" }}>
            <button className="btn primary" onClick={handleSendInvite}>
              Send Invite
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Meeting Started Banner */}
          {meetingStarted && (
            <div
              className="meeting-banner"
              style={{
                background: "#d1fae5",
                color: "#065f46",
                padding: "12px",
                borderRadius: "8px",
                marginBottom: "16px",
                fontWeight: "500",
              }}
            >
              ✅ Meeting started — share link with team
            </div>
          )}

          {/* Join Meeting */}
          <div className="card">
            <h3>Join / Add Meeting</h3>

            <div className="join-input-group">
              <input
                type="text"
                placeholder="Paste Google Meet link..."
                value={meetLink}
                onChange={(e) => setMeetLink(e.target.value)}
                className="input"
              />

              <button
                className="btn primary"
                onClick={() =>
                  meetLink && window.open(meetLink, "_blank")
                }
              >
                Join
              </button>
            </div>
          </div>

          {/* 📅 LIVE STREAM: Upcoming Scheduled Meetings */}
          <div className="card">
            <h3>Upcoming Scheduled Meetings</h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginTop: "12px",
              }}
            >
              {localMeetings.length > 0 ? (
                localMeetings.map((meet, index) => (
                  <div key={index} className="meeting-item">
                    <div>
                      <h4
                        style={{
                          margin: "0 0 4px 0",
                          fontSize: "14px",
                          color: "#1e293b",
                        }}
                      >
                        {meet.title}
                      </h4>
                      <p
                        style={{
                          margin: "0",
                          fontSize: "12px",
                          color: "#64748b",
                        }}
                      >
                        👥 {meet.participants}
                      </p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <span
                        style={{
                          background: "#4f46e5",
                          color: "#fff",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          fontSize: "12px",
                          fontWeight: "bold",
                        }}
                      >
                        {meet.time}
                      </span>
                      <div
                        style={{
                          fontSize: "11px",
                          color: "#64748b",
                          marginTop: "4px",
                        }}
                      >
                        {meet.date} ({meet.frequency})
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p
                  style={{
                    fontSize: "13px",
                    color: "#64748b",
                    textAlign: "center",
                    margin: "10px 0",
                  }}
                >
                  No upcoming meetings scheduled yet.
                </p>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}