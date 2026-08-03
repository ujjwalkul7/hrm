// import React from "react";
// import { Link } from "react-router-dom";
// import { 
//   ArrowRight, Users, CheckSquare, BarChart3, ArrowUpRight, 
//   ChevronRight, Zap, Target, ShieldCheck, Mail, MapPin 
// } from "lucide-react";
// import "../styles/landing.css";

// const Landing = () => {
//   return (
//     <div className="landing-page-v3">
      
//       {/* ─── HERO CONTENT ROW ─── */}
//       <section className="hero-split-v3">
//         <div className="hero-left-v3">
//           <div className="version-pill">
//             ⚡ ENGINE BUILD ACTIVE
//           </div>
//           <h1>
//             Let’s work together. <br />
//             <span>Achieve significantly more.</span>
//           </h1>
//           <p>
//             An elite workspace console engineered to collapse engineering alignment syncs. 
//             Plan, collaborate, and monitor team output velocity in one clean, beautiful pipeline.
//           </p>
//           <div className="cta-group-v3">
//             <Link to="/dashboard" className="btn-v3-solid">
//               Get Started Free <ArrowRight size={16} style={{ marginLeft: "6px" }} />
//             </Link>
//             <a href="#features" className="btn-v3-outline">
//               Explore Docs <ChevronRight size={14} />
//             </a>
//           </div>
//         </div>

//         {/* Right Side: Bold Structural Cards Deck */}
//         <div className="hero-right-deck">
          
//           <div className="deck-feature-row">
//             <div className="deck-icon-wrapper">
//               <Zap size={20} />
//             </div>
//             <div className="deck-text-block">
//               <h3>Real-Time Collaboration</h3>
//               <p>No more waiting for updates. Work together on a live canvas with instant feedback loops.</p>
//             </div>
//           </div>

//           <div className="deck-feature-row">
//             <div className="deck-icon-wrapper">
//               <Target size={20} />
//             </div>
//             <div className="deck-text-block">
//               <h3>Effortless Tracking</h3>
//               <p>Track your project milestones and delivery timelines instantly, without any complex setup.</p>
//             </div>
//           </div>

//           <div className="deck-feature-row">
//             <div className="deck-icon-wrapper">
//               <ShieldCheck size={20} />
//             </div>
//             <div className="deck-text-block">
//               <h3>Bank-Grade Security</h3>
//               <p>Your team’s data and activity logs are fully encrypted end-to-end with enterprise security.</p>
//             </div>
//           </div>

//         </div>
//       </section>

//       {/* ─── HIGH-CONTRAST CAPABILITIES GRID ─── */}
//       <section id="features" className="section-wrapper-v3">
//         <h2>Engineered for high-performance units</h2>

//         <div className="grid-v3">
          
//           <div className="card-v3 indigo-box">
//             <div className="icon-box-v3"><Users size={24} /></div>
//             <h3>Synchronized Huddles</h3>
//             <p>Conduce rapid alignment syncs with embedded agendas, active task logs, and prompt action items updated across boards natively.</p>
//           </div>

//           <div className="card-v3 emerald-box">
//             <div className="icon-box-v3"><CheckSquare size={24} /></div>
//             <h3>Agile Task Engine</h3>
//             <p>Maintain complete velocity tracking loops with fine-grained issue assignments, story estimations, and clean cross-dependencies maps.</p>
//           </div>

//           <div className="card-v3 violet-box">
//             <div className="icon-box-v3"><BarChart3 size={24} /></div>
//             <h3>Productive Metrics</h3>
//             <p>Generate systemic velocity profiles, sprint health tracking projections, and data insights over smooth telemetry graphs.</p>
//           </div>

//         </div>
//       </section>

//       {/* ─── FOOTER WITH CONTACT US TARGET BLOCK ─── */}
//       <footer id="contact" className="footer-v3" style={{ display: "flex", justifyContent: "space-between", alignItems: "start", flexWrap: "wrap", gap: "30px" }}>
//         <div>
//           <div>© 2026 TeamFlow Core Inc. Premium Production Build.</div>
//           <div style={{ marginTop: "10px", display: "flex", gap: "15px" }}>
//             <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Terms</a>
//             <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Privacy</a>
//           </div>
//         </div>

//         <div className="contact-details-block" style={{ textAlign: "left" }}>
//           <h4 style={{ margin: "0 0 10px 0", fontSize: "12px", letterSpacing: "0.05em", color: "var(--indigo-primary)" }}>CONTACT INFO</h4>
//           <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", marginBottom: "6px" }}>
//             <Mail size={14} /> <span>support@teamflow.core</span>
//           </div>
//           <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" }}>
//             <MapPin size={14} /> <span>Greater Noida, UP, India</span>
//           </div>
//         </div>
//       </footer>

//     </div>
//   );
// };

// export default Landing;





// import React from "react";
// import { Link } from "react-router-dom";
// import { 
//   ArrowRight, Users, CheckSquare, BarChart3, ChevronRight, 
//   Zap, Target, ShieldCheck 
// } from "lucide-react";
// import "../styles/landing.css";

// const Landing = () => {
//   return (
//     <div className="landing-page-v3">
      
//       {/* ─── HERO CONTENT ROW ─── */}
//       <section className="hero-split-v3">
//         <div className="hero-left-v3">
//           <div className="version-pill">
//             ⚡ ENGINE BUILD ACTIVE
//           </div>
//           <h1>
//             Let’s work together. <br />
//             <span>Achieve significantly more.</span>
//           </h1>
//           <p>
//             An elite workspace console engineered to collapse engineering alignment syncs. 
//             Plan, collaborate, and monitor team output velocity in one clean, beautiful pipeline.
//           </p>
//           <div className="cta-group-v3">
//             <Link to="/dashboard" className="btn-v3-solid">
//               Get Started Free <ArrowRight size={16} style={{ marginLeft: "6px" }} />
//             </Link>
//             <a href="#features" className="btn-v3-outline">
//               Explore Docs <ChevronRight size={14} />
//             </a>
//           </div>
//         </div>

//         {/* Right Side: Bold Structural Cards Deck */}
//         <div className="hero-right-deck">
//           <div className="deck-feature-row">
//             <div className="deck-icon-wrapper"><Zap size={20} /></div>
//             <div className="deck-text-block">
//               <h3>Real-Time Collaboration</h3>
//               <p>No more waiting for updates. Work together on a live canvas with instant feedback loops.</p>
//             </div>
//           </div>

//           <div className="deck-feature-row">
//             <div className="deck-icon-wrapper"><Target size={20} /></div>
//             <div className="deck-text-block">
//               <h3>Effortless Tracking</h3>
//               <p>Track your project milestones and delivery timelines instantly, without any complex setup.</p>
//             </div>
//           </div>

//           <div className="deck-feature-row">
//             <div className="deck-icon-wrapper"><ShieldCheck size={20} /></div>
//             <div className="deck-text-block">
//               <h3>Bank-Grade Security</h3>
//               <p>Your team’s data and activity logs are fully encrypted end-to-end with enterprise security.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ─── HIGH-CONTRAST CAPABILITIES GRID ─── */}
//       <section id="features" className="section-wrapper-v3">
//         <h2>Engineered for high-performance units</h2>
//         <div className="grid-v3">
//           <div className="card-v3 indigo-box">
//             <div className="icon-box-v3"><Users size={24} /></div>
//             <h3>Synchronized Huddles</h3>
//             <p>Conduce rapid alignment syncs with embedded agendas, active task logs, and prompt action items updated across boards natively.</p>
//           </div>

//           <div className="card-v3 emerald-box">
//             <div className="icon-box-v3"><CheckSquare size={24} /></div>
//             <h3>Agile Task Engine</h3>
//             <p>Maintain complete velocity tracking loops with fine-grained issue assignments, story estimations, and clean cross-dependencies maps.</p>
//           </div>

//           <div className="card-v3 violet-box">
//             <div className="icon-box-v3"><BarChart3 size={24} /></div>
//             <h3>Productive Metrics</h3>
//             <p>Generate systemic velocity profiles, sprint health tracking projections, and data insights over smooth telemetry graphs.</p>
//           </div>
//         </div>
//       </section>

//       {/* ─── PREMIUM ABOUT US SECTION ─── */}
//       <section id="about" className="section-wrapper-v3 about-section-v3">
//         <div className="about-container-inner">
//           <div className="about-meta-tag">WHO WE ARE</div>
//           <h2>Our Mission & Core DNA</h2>
//           <p className="about-lead-text">
//             Born out of the frustration of broken engineering pipelines and siloed tracking tools, 
//             TeamFlow Core was engineered to restore architectural sanity to engineering teams. 
//             We build high-fidelity collaboration frameworks so units can build software faster, without friction.
//           </p>
//           <div className="about-stats-row">
//             <div className="stat-node-box">
//               <h4>99.99%</h4>
//               <p>Console Uptime</p>
//             </div>
//             <div className="stat-node-box">
//               <h4>14M+</h4>
//               <p>Tasks Synced</p>
//             </div>
//             <div className="stat-node-box">
//               <h4>250ms</h4>
//               <p>Canvas Response</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ─── FOOTER SYSTEM ─── */}
//       <footer className="footer-v3">
//         <div>
//           <div>© 2026 TeamFlow Core Inc. Premium Production Build.</div>
//           <div style={{ marginTop: "10px", display: "flex", gap: "15px" }}>
//             <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Terms</a>
//             <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Privacy</a>
//           </div>
//         </div>
//       </footer>

//     </div>
//   );
// };

// export default Landing;




// import React, { useContext } from "react";
// import { Link } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";
// import { 
//   ArrowRight, Users, CheckSquare, BarChart3, ChevronRight, 
//   Zap, Target, ShieldCheck 
// } from "lucide-react";
// import "../styles/landing.css";

// const Landing = () => {
//   const { currentUser } = useContext(AuthContext);

//   return (
//     <div className="landing-page-v3">
      
//       {/* ─── HERO CONTENT ROW ─── */}
//       <section className="hero-split-v3">
//         <div className="hero-left-v3">
//           <div className="version-pill">
//             ⚡ ENGINE BUILD ACTIVE
//           </div>
//           <h1>
//             Let’s work together. <br />
//             <span>Achieve significantly more.</span>
//           </h1>
//           <p>
//             An elite workspace console engineered to collapse engineering alignment syncs. 
//             Plan, collaborate, and monitor team output velocity in one clean, beautiful pipeline.
//           </p>
//           <div className="cta-group-v3">
//             {/* Conditional Routing: Logged in hai toh Dashboard, varna Register */}
//             <Link to={currentUser ? "/dashboard" : "/register"} className="btn-v3-solid">
//               {currentUser ? "Go to Dashboard" : "Get Started Free"} <ArrowRight size={16} style={{ marginLeft: "6px" }} />
//             </Link>
//             <a href="#features" className="btn-v3-outline">
//               Explore Docs <ChevronRight size={14} />
//             </a>
//           </div>
//         </div>

//         {/* Right Side: Structural Cards Deck */}
//         <div className="hero-right-deck">
//           <div className="deck-feature-row">
//             <div className="deck-icon-wrapper"><Zap size={20} /></div>
//             <div className="deck-text-block">
//               <h3>Real-Time Collaboration</h3>
//               <p>No more waiting for updates. Work together on a live canvas with instant feedback loops.</p>
//             </div>
//           </div>

//           <div className="deck-feature-row">
//             <div className="deck-icon-wrapper"><Target size={20} /></div>
//             <div className="deck-text-block">
//               <h3>Effortless Tracking</h3>
//               <p>Track your project milestones and delivery timelines instantly, without any complex setup.</p>
//             </div>
//           </div>

//           <div className="deck-feature-row">
//             <div className="deck-icon-wrapper"><ShieldCheck size={20} /></div>
//             <div className="deck-text-block">
//               <h3>Bank-Grade Security</h3>
//               <p>Your team’s data and activity logs are fully encrypted end-to-end with enterprise security.</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ─── HIGH-CONTRAST CAPABILITIES GRID ─── */}
//       <section id="features" className="section-wrapper-v3">
//         <h2>Engineered for high-performance units</h2>
//         <div className="grid-v3">
//           <div className="card-v3 indigo-box">
//             <div className="icon-box-v3"><Users size={24} /></div>
//             <h3>Synchronized Huddles</h3>
//             <p>Conduce rapid alignment syncs with embedded agendas, active task logs, and prompt action items updated across boards natively.</p>
//           </div>

//           <div className="card-v3 emerald-box">
//             <div className="icon-box-v3"><CheckSquare size={24} /></div>
//             <h3>Agile Task Engine</h3>
//             <p>Maintain complete velocity tracking loops with fine-grained issue assignments, story estimations, and clean cross-dependencies maps.</p>
//           </div>

//           <div className="card-v3 violet-box">
//             <div className="icon-box-v3"><BarChart3 size={24} /></div>
//             <h3>Productive Metrics</h3>
//             <p>Generate systemic velocity profiles, sprint health tracking projections, and data insights over smooth telemetry graphs.</p>
//           </div>
//         </div>
//       </section>

//       {/* ─── PREMIUM ABOUT US SECTION ─── */}
//       <section id="about" className="section-wrapper-v3 about-section-v3">
//         <div className="about-container-inner">
//           <div className="about-meta-tag">WHO WE ARE</div>
//           <h2>Our Mission & Core DNA</h2>
//           <p className="about-lead-text">
//             Born out of the frustration of broken engineering pipelines and siloed tracking tools, 
//             TeamFlow Core was engineered to restore architectural sanity to engineering teams. 
//             We build high-fidelity collaboration frameworks so units can build software faster, without friction.
//           </p>
//           <div className="about-stats-row">
//             <div className="stat-node-box">
//               <h4>99.99%</h4>
//               <p>Console Uptime</p>
//             </div>
//             <div className="stat-node-box">
//               <h4>14M+</h4>
//               <p>Tasks Synced</p>
//             </div>
//             <div className="stat-node-box">
//               <h4>250ms</h4>
//               <p>Canvas Response</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ─── FOOTER SYSTEM ─── */}
//       <footer className="footer-v3">
//         <div>
//           <div>© 2026 TeamFlow Core Inc. Premium Production Build.</div>
//           <div style={{ marginTop: "10px", display: "flex", gap: "15px" }}>
//             <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Terms</a>
//             <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Privacy</a>
//           </div>
//         </div>
//       </footer>

//     </div>
//   );
// };

// export default Landing;






// import React from "react";
// import {
//   Cpu,
//   UserPlus,
//   Layout,
//   Layers,
//   CheckCircle2,
//   Zap,
//   Globe,
//   BarChart3,
//   ArrowRight,
//   ChevronRight,
//   ShieldCheck,
//   Activity,
//   Terminal,
//   Radio,
//   Clock,
//   GitPullRequest
// } from "lucide-react";
// import "../styles/landing.css";

// const Landing = () => {
//   return (
//     <div className="landing-page-v3">
//       {/* ─── VIBRANT AMBIENT BACKGROUND GLOWS ─── */}
//       <div className="bg-glow-orb orb-top-left"></div>
//       <div className="bg-glow-orb orb-top-right"></div>
//       <div className="bg-glow-orb orb-center"></div>

//       {/* ─── SYSTEM STATUS STRIP ─── */}
//       <div className="status-strip-v3">
//         <div className="status-item">
//           <span className="live-pulse-dot"></span>
//           <span>
//             WORKFLOW ENGINE: <strong className="green-text">v8.5 ENTERPRISE ACTIVE</strong>
//           </span>
//         </div>
//         <div className="status-item hide-mobile">
//           <Activity size={14} className="status-icon" />
//           <span>PIPELINE LATENCY: <strong>12ms</strong></span>
//         </div>
//         <div className="status-item hide-mobile">
//           <ShieldCheck size={14} className="status-icon" />
//           <span>SECURITY: <strong>SOC2 TYPE II ENCRYPTED</strong></span>
//         </div>
//       </div>

//       {/* ─── HERO ROW GRID ─── */}
//       <div className="hero-split-v3">
//         {/* HERO LEFT COLUMN */}
//         <div className="hero-left-v3">
//           <div className="version-pill">
//             <span className="pill-dot"></span> CIRCULAR PIPELINE V8.0
//           </div>
//           <h1>
//             Workflows visual. <br />
//             <span>Execution instantaneous.</span>
//           </h1>
//           <p>
//             Eliminate linear bottlenecks. Experience an orbital execution engine built to orchestrate hiring, templates, huddles, and production deploys in real-time sync.
//           </p>

//           <div className="cta-group-v3">
//             <a href="#get-started" className="btn-v3-solid">
//               Get Started Free <ArrowRight size={16} style={{ marginLeft: "8px" }} />
//             </a>
//             <a href="#docs" className="btn-v3-outline">
//               Explore Docs <ChevronRight size={16} />
//             </a>
//           </div>
//         </div>

//         {/* HERO RIGHT COLUMN: ENTERPRISE NODE-GRAPH FLOWCHART */}
//         <div className="flowchart-canvas-v4">
//           <div className="canvas-header">
//             <div className="window-controls">
//               <span className="win-dot close"></span>
//               <span className="win-dot minimize"></span>
//               <span className="win-dot maximize"></span>
//             </div>
//             <div className="canvas-title">
//               <Terminal size={12} style={{ marginRight: "6px", color: "#6366f1" }} />
//               orchestrator_node_v8.5.graph
//             </div>
//             <div className="status-badge-live">
//               <Radio size={10} className="pulse-icon" /> 100% HEALTHY
//             </div>
//           </div>

//           <div className="flowchart-stage">
//             {/* ADVANCED VECTOR CONNECTORS */}
//             <svg className="flowchart-svg-canvas" viewBox="0 0 540 360">
//               <defs>
//                 <linearGradient id="grad-indigo" x1="0%" y1="0%" x2="100%" y2="100%">
//                   <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
//                   <stop offset="100%" stopColor="#a855f7" stopOpacity="0.8" />
//                 </linearGradient>
//                 <linearGradient id="grad-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
//                   <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
//                   <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
//                 </linearGradient>
                
//                 <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
//                   <feGaussianBlur stdDeviation="3" result="blur" />
//                   <feMerge>
//                     <feMergeNode in="blur" />
//                     <feMergeNode in="SourceGraphic" />
//                   </feMerge>
//                 </filter>
//               </defs>

//               {/* Connections to Central Node */}
//               <path d="M 145 75 C 200 75, 190 180, 270 180" className="wire-base" />
//               <path d="M 145 75 C 200 75, 190 180, 270 180" className="wire-pulse" stroke="url(#grad-indigo)" />

//               <path d="M 395 75 C 340 75, 350 180, 270 180" className="wire-base" />
//               <path d="M 395 75 C 340 75, 350 180, 270 180" className="wire-pulse" stroke="url(#grad-indigo)" />

//               <path d="M 270 180 C 190 180, 200 285, 145 285" className="wire-base" />
//               <path d="M 270 180 C 190 180, 200 285, 145 285" className="wire-pulse" stroke="url(#grad-emerald)" />

//               <path d="M 270 180 C 350 180, 340 285, 395 285" className="wire-base" />
//               <path d="M 270 180 C 350 180, 340 285, 395 285" className="wire-pulse" stroke="url(#grad-emerald)" />
//             </svg>

//             {/* MATURE ENTERPRISE NODES */}
//             {/* NODE 1 */}
//             <div className="node-box n-top-left">
//               <div className="node-header">
//                 <span className="node-tag tag-blue"><UserPlus size={10} /> INGESTION</span>
//                 <span className="node-id">01_HIRING</span>
//               </div>
//               <div className="node-body">
//                 <h6>Talent Pipeline</h6>
//                 <div className="node-meta">
//                   <Clock size={10} /> <span>12 candidates / min</span>
//                 </div>
//               </div>
//             </div>

//             {/* NODE 2 */}
//             <div className="node-box n-top-right">
//               <div className="node-header">
//                 <span className="node-tag tag-purple"><Layout size={10} /> SCAFFOLD</span>
//                 <span className="node-id">02_TEMPLATES</span>
//               </div>
//               <div className="node-body">
//                 <h6>Agile Workspace</h6>
//                 <div className="node-meta">
//                   <GitPullRequest size={10} /> <span>Auto-provisioned</span>
//                 </div>
//               </div>
//             </div>

//             {/* CORE CENTRAL ENGINE NODE */}
//             <div className="node-box n-center-core">
//               <div className="core-glow"></div>
//               <div className="core-header">
//                 <Cpu size={16} className="cpu-pulse" />
//                 <span>TEAMFLOW CORE</span>
//               </div>
//               <div className="core-status">ORCHESTRATING</div>
//               <div className="core-progress">
//                 <div className="progress-fill"></div>
//               </div>
//             </div>

//             {/* NODE 3 */}
//             <div className="node-box n-bottom-left">
//               <div className="node-header">
//                 <span className="node-tag tag-amber"><Layers size={10} /> PROCESS</span>
//                 <span className="node-id">03_TASKS</span>
//               </div>
//               <div className="node-body">
//                 <h6>Huddle Engine</h6>
//                 <div className="node-meta">
//                   <Activity size={10} /> <span>Syncing active</span>
//                 </div>
//               </div>
//             </div>

//             {/* NODE 4 */}
//             <div className="node-box n-bottom-right active-success">
//               <div className="node-header">
//                 <span className="node-tag tag-green"><CheckCircle2 size={10} /> RELEASE</span>
//                 <span className="node-id">04_DEPLOY</span>
//               </div>
//               <div className="node-body">
//                 <h6>Production Edge</h6>
//                 <div className="node-meta text-emerald">
//                   <span className="green-dot"></span> <span>Zero downtime</span>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* ─── CAPABILITIES GRID ─── */}
//       <div className="section-wrapper-v3">
//         <h2>Engineered for High-Velocity Teams</h2>
//         <div className="grid-v3">
//           <div className="card-v3 indigo-box">
//             <div className="card-top-indicator"></div>
//             <div className="icon-box-v3">
//               <Zap size={22} />
//             </div>
//             <h3>Parallel Processing</h3>
//             <p>Execute multiple workspace pipelines concurrently without state collision or latency drops.</p>
//           </div>

//           <div className="card-v3 emerald-box">
//             <div className="card-top-indicator"></div>
//             <div className="icon-box-v3">
//               <Globe size={22} />
//             </div>
//             <h3>Edge Synchronization</h3>
//             <p>Distribute live workflow logs and asset trees instantly across global edge nodes.</p>
//           </div>

//           <div className="card-v3 violet-box">
//             <div className="card-top-indicator"></div>
//             <div className="icon-box-v3">
//               <BarChart3 size={22} />
//             </div>
//             <h3>Predictive Metrics</h3>
//             <p>Monitor team throughput and deployment health with automated real-time telemetry.</p>
//           </div>
//         </div>
//       </div>

//       {/* ─── ABOUT / STATS SECTION ─── */}
//       <div className="section-wrapper-v3 about-section-v3">
//         <div className="about-container-inner">
//           <div className="about-meta-tag">ARCHITECTURE OVERVIEW</div>
//           <p className="about-lead-text">
//             Teamflow replaces fragmented toolchains with a single, unified execution graph. Built on event-driven infrastructure to keep code, teams, and releases aligned 24/7.
//           </p>

//           <div className="about-stats-row">
//             <div className="stat-node-box">
//               <h4>99.99%</h4>
//               <p>System Uptime</p>
//             </div>
//             <div className="stat-node-box">
//               <h4>&lt;14ms</h4>
//               <p>Pipeline Latency</p>
//             </div>
//             <div className="stat-node-box">
//               <h4>10x</h4>
//               <p>Release Velocity</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ─── FOOTER ─── */}
//       <footer className="footer-v3">
//         <div>© 2026 Teamflow Inc. All rights reserved.</div>
//         <div>Enterprise Pipeline Orchestration v8.5</div>
//       </footer>
//     </div>
//   );
// };

// export default Landing;





// import React from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Cpu,
//   UserPlus,
//   Layout,
//   Layers,
//   CheckCircle2,
//   Zap,
//   Globe,
//   BarChart3,
//   ArrowRight,
//   ChevronRight,
//   ShieldCheck,
//   Activity,
//   Terminal,
//   Radio,
//   Clock,
//   GitPullRequest
// } from "lucide-react";
// import "../styles/landing.css";

// const Landing = () => {
//   const navigate = useNavigate();

//   // 1. Get Started -> Direct to /register
//   const handleGetStarted = (e) => {
//     e.preventDefault();
//     navigate("/register"); 
//   };

//   // 2. Explore Docs -> Smooth scroll to #docs cards
//   const handleExploreDocs = (e) => {
//     e.preventDefault();
//     const element = document.getElementById("docs");
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return (
//     <div className="landing-page-v3">
//       {/* ─── VIBRANT AMBIENT BACKGROUND GLOWS ─── */}
//       <div className="bg-glow-orb orb-top-left"></div>
//       <div className="bg-glow-orb orb-top-right"></div>
//       <div className="bg-glow-orb orb-center"></div>

//       {/* ─── SYSTEM STATUS STRIP ─── */}
//       <div className="status-strip-v3">
//         <div className="status-item">
//           <span className="live-pulse-dot"></span>
//           <span>
//             WORKFLOW ENGINE: <strong className="green-text">v8.5 ENTERPRISE ACTIVE</strong>
//           </span>
//         </div>
//         <div className="status-item hide-mobile">
//           <Activity size={14} className="status-icon" />
//           <span>PIPELINE LATENCY: <strong>12ms</strong></span>
//         </div>
//         <div className="status-item hide-mobile">
//           <ShieldCheck size={14} className="status-icon" />
//           <span>SECURITY: <strong>SOC2 TYPE II ENCRYPTED</strong></span>
//         </div>
//       </div>

//       {/* ─── HERO ROW GRID ─── */}
//       <div className="hero-split-v3">
//         {/* HERO LEFT COLUMN */}
//         <div className="hero-left-v3">
//           <div className="version-pill">
//             <span className="pill-dot"></span> CIRCULAR PIPELINE V8.0
//           </div>
//           <h1>
//             Workflows visual. <br />
//             <span>Execution instantaneous.</span>
//           </h1>
//           <p>
//             Eliminate linear bottlenecks. Experience an orbital execution engine built to orchestrate hiring, templates, huddles, and production deploys in real-time sync.
//           </p>

//           <div className="cta-group-v3">
//             {/* ✅ FIXED: Type button & navigate to /register */}
//             <button type="button" onClick={handleGetStarted} className="btn-v3-solid" style={{ cursor: "pointer" }}>
//               Get Started Free <ArrowRight size={16} style={{ marginLeft: "8px" }} />
//             </button>
            
//             {/* ✅ FIXED: Type button & scroll down */}
//             <button type="button" onClick={handleExploreDocs} className="btn-v3-outline" style={{ cursor: "pointer" }}>
//               Explore Docs <ChevronRight size={16} />
//             </button>
//           </div>
//         </div>

//         {/* HERO RIGHT COLUMN: ENTERPRISE NODE-GRAPH FLOWCHART */}
//         <div className="flowchart-canvas-v4">
//           <div className="canvas-header">
//             <div className="window-controls">
//               <span className="win-dot close"></span>
//               <span className="win-dot minimize"></span>
//               <span className="win-dot maximize"></span>
//             </div>
//             <div className="canvas-title">
//               <Terminal size={12} style={{ marginRight: "6px", color: "#6366f1" }} />
//               orchestrator_node_v8.5.graph
//             </div>
//             <div className="status-badge-live">
//               <Radio size={10} className="pulse-icon" /> 100% HEALTHY
//             </div>
//           </div>

//           <div className="flowchart-stage">
//             {/* ADVANCED VECTOR CONNECTORS */}
//             <svg className="flowchart-svg-canvas" viewBox="0 0 540 360">
//               <defs>
//                 <linearGradient id="grad-indigo" x1="0%" y1="0%" x2="100%" y2="100%">
//                   <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
//                   <stop offset="100%" stopColor="#a855f7" stopOpacity="0.8" />
//                 </linearGradient>
//                 <linearGradient id="grad-emerald" x1="0%" y1="0%" x2="100%" y2="100%">
//                   <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
//                   <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
//                 </linearGradient>
                
//                 <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
//                   <feGaussianBlur stdDeviation="3" result="blur" />
//                   <feMerge>
//                     <feMergeNode in="blur" />
//                     <feMergeNode in="SourceGraphic" />
//                   </feMerge>
//                 </filter>
//               </defs>

//               {/* Connections to Central Node */}
//               <path d="M 145 75 C 200 75, 190 180, 270 180" className="wire-base" />
//               <path d="M 145 75 C 200 75, 190 180, 270 180" className="wire-pulse" stroke="url(#grad-indigo)" />

//               <path d="M 395 75 C 340 75, 350 180, 270 180" className="wire-base" />
//               <path d="M 395 75 C 340 75, 350 180, 270 180" className="wire-pulse" stroke="url(#grad-indigo)" />

//               <path d="M 270 180 C 190 180, 200 285, 145 285" className="wire-base" />
//               <path d="M 270 180 C 190 180, 200 285, 145 285" className="wire-pulse" stroke="url(#grad-emerald)" />

//               <path d="M 270 180 C 350 180, 340 285, 395 285" className="wire-base" />
//               <path d="M 270 180 C 350 180, 340 285, 395 285" className="wire-pulse" stroke="url(#grad-emerald)" />
//             </svg>

//             {/* MATURE ENTERPRISE NODES */}
//             <div className="node-box n-top-left">
//               <div className="node-header">
//                 <span className="node-tag tag-blue"><UserPlus size={10} /> INGESTION</span>
//                 <span className="node-id">01_HIRING</span>
//               </div>
//               <div className="node-body">
//                 <h6>Talent Pipeline</h6>
//                 <div className="node-meta">
//                   <Clock size={10} /> <span>12 candidates / min</span>
//                 </div>
//               </div>
//             </div>

//             <div className="node-box n-top-right">
//               <div className="node-header">
//                 <span className="node-tag tag-purple"><Layout size={10} /> SCAFFOLD</span>
//                 <span className="node-id">02_TEMPLATES</span>
//               </div>
//               <div className="node-body">
//                 <h6>Agile Workspace</h6>
//                 <div className="node-meta">
//                   <GitPullRequest size={10} /> <span>Auto-provisioned</span>
//                 </div>
//               </div>
//             </div>

//             <div className="node-box n-center-core">
//               <div className="core-glow"></div>
//               <div className="core-header">
//                 <Cpu size={16} className="cpu-pulse" />
//                 <span>TEAMFLOW CORE</span>
//               </div>
//               <div className="core-status">ORCHESTRATING</div>
//               <div className="core-progress">
//                 <div className="progress-fill"></div>
//               </div>
//             </div>

//             <div className="node-box n-bottom-left">
//               <div className="node-header">
//                 <span className="node-tag tag-amber"><Layers size={10} /> PROCESS</span>
//                 <span className="node-id">03_TASKS</span>
//               </div>
//               <div className="node-body">
//                 <h6>Huddle Engine</h6>
//                 <div className="node-meta">
//                   <Activity size={10} /> <span>Syncing active</span>
//                 </div>
//               </div>
//             </div>

//             <div className="node-box n-bottom-right active-success">
//               <div className="node-header">
//                 <span className="node-tag tag-green"><CheckCircle2 size={10} /> RELEASE</span>
//                 <span className="node-id">04_DEPLOY</span>
//               </div>
//               <div className="node-body">
//                 <h6>Production Edge</h6>
//                 <div className="node-meta text-emerald">
//                   <span className="green-dot"></span> <span>Zero downtime</span>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>

//       {/* ─── CAPABILITIES GRID (TARGET FOR EXPLORE DOCS) ─── */}
//       <div id="docs" className="section-wrapper-v3" style={{ scrollMarginTop: "40px" }}>
//         <h2>Engineered for High-Velocity Teams</h2>
//         <div className="grid-v3">
//           <div className="card-v3 indigo-box">
//             <div className="card-top-indicator"></div>
//             <div className="icon-box-v3">
//               <Zap size={22} />
//             </div>
//             <h3>Parallel Processing</h3>
//             <p>Execute multiple workspace pipelines concurrently without state collision or latency drops.</p>
//           </div>

//           <div className="card-v3 emerald-box">
//             <div className="card-top-indicator"></div>
//             <div className="icon-box-v3">
//               <Globe size={22} />
//             </div>
//             <h3>Edge Synchronization</h3>
//             <p>Distribute live workflow logs and asset trees instantly across global edge nodes.</p>
//           </div>

//           <div className="card-v3 violet-box">
//             <div className="card-top-indicator"></div>
//             <div className="icon-box-v3">
//               <BarChart3 size={22} />
//             </div>
//             <h3>Predictive Metrics</h3>
//             <p>Monitor team throughput and deployment health with automated real-time telemetry.</p>
//           </div>
//         </div>
//       </div>

//       {/* ─── ABOUT / STATS SECTION ─── */}
//       <div className="section-wrapper-v3 about-section-v3">
//         <div className="about-container-inner">
//           <div className="about-meta-tag">ARCHITECTURE OVERVIEW</div>
//           <p className="about-lead-text">
//             Teamflow replaces fragmented toolchains with a single, unified execution graph. Built on event-driven infrastructure to keep code, teams, and releases aligned 24/7.
//           </p>

//           <div className="about-stats-row">
//             <div className="stat-node-box">
//               <h4>99.99%</h4>
//               <p>System Uptime</p>
//             </div>
//             <div className="stat-node-box">
//               <h4>&lt;14ms</h4>
//               <p>Pipeline Latency</p>
//             </div>
//             <div className="stat-node-box">
//               <h4>10x</h4>
//               <p>Release Velocity</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ─── FOOTER ─── */}
//       <footer className="footer-v3">
//         <div>© 2026 Teamflow Inc. All rights reserved.</div>
//         <div>Enterprise Pipeline Orchestration v8.5</div>
//       </footer>
//     </div>
//   );
// };

// export default Landing;




import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';

import hrWorkflowImg from '../assets/hr-workflow.jpeg';

// Headline typewriter words
const HEADLINE_WORDS = ['hiring', 'huddles', 'teams', 'tasks', 'recruitment'];

const Landing = () => {
  const navigate = useNavigate();

  // Typewriter state for Hero Headline
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = HEADLINE_WORDS[wordIndex];
    const typingSpeed = isDeleting ? 60 : 110;

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1600);
          return;
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % HEADLINE_WORDS.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex]);

  // Smooth Scroll Handler for Docs/Features
  const scrollToDocs = (e) => {
    e.preventDefault();
    const docsElement = document.getElementById('docs-section');
    if (docsElement) {
      docsElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handler for Register Navigation
  const handleGetStarted = () => {
    navigate('/register');
  };

  return (
    <div className="landing-page-v3">
      {/* Subtle Background Glows */}
      <div className="bg-glow-orb orb-top-left"></div>
      <div className="bg-glow-orb orb-top-right"></div>

      {/* Hero Section */}
      <section className="hero-split-v3">
        {/* Left Column Text */}
        <div className="hero-left-v3">
          <h1>
            Orchestrate your <br />
            <span className="hero-typewriter">
              {currentText}
              <span className="blinking-cursor">|</span>
            </span> 
            <br />in real-time.
          </h1>

          <p>
            Eliminate linear bottlenecks. Experience an isometric HR execution engine built to manage workflows, templates, and team synchronization instantly.
          </p>

          <div className="cta-group-v3">
            <button onClick={handleGetStarted} className="btn-v3-solid">
              Get Started Free &rarr;
            </button>
            
            <a href="#docs-section" onClick={scrollToDocs} className="btn-v3-outline">
              Explore Docs &rsaquo;
            </a>
          </div>
        </div>

        {/* Right Stage - Clean & Modern Isometric Showcase */}
        <div className="hero-right-v3">
          <div className="flowchart-canvas-v4">
            <div className="canvas-header">
              <div className="window-controls">
                <span className="win-dot close"></span>
                <span className="win-dot minimize"></span>
                <span className="win-dot maximize"></span>
              </div>
              <div className="canvas-title">
                &gt;_ hr_manager_workspace_v8.5.graph
              </div>
              <div className="status-badge-live">
                ⚙️ 100% ACTIVE
              </div>
            </div>

            <div className="isometric-stage-exact">
              <div className="isometric-image-container">
                <img 
                  src={hrWorkflowImg} 
                  alt="HR Manager Isometric Workflow Architecture" 
                  className="isometric-vector-img"
                />

                {/* DECORATED & COLORFUL GLASSMORPHISM BADGES */}
                <div className="img-static-badge badge-emerald badge-top-left">
                  <span className="badge-icon">✓</span>
                  <span>Automated Onboarding</span>
                </div>

                <div className="img-static-badge badge-sky badge-mid-right">
                  <span className="badge-icon">⚡</span>
                  <span>Real-time Sync</span>
                </div>

                <div className="img-static-badge badge-purple badge-bottom-left">
                  <span className="badge-icon">🔒</span>
                  <span>Smart Access Control</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature / Docs Cards Section */}
      <section id="docs-section" className="section-wrapper-v3">
        <h2>Engineered for High-Velocity HR Operations</h2>
        <div className="grid-v3">
          <div className="card-v3 indigo-box">
            <div className="card-top-indicator"></div>
            <div className="icon-box-v3">⚡</div>
            <h3>Instant Onboarding</h3>
            <p>Automate employee document generation and verification workflows in under 60 seconds.</p>
          </div>

          <div className="card-v3 emerald-box">
            <div className="card-top-indicator"></div>
            <div className="icon-box-v3">📊</div>
            <h3>Real-Time Analytics</h3>
            <p>Monitor team velocity, recruitment funnels, and performance stats with interactive dashboards.</p>
          </div>

          <div className="card-v3 violet-box">
            <div className="card-top-indicator"></div>
            <div className="icon-box-v3">🔒</div>
            <h3>Role Access Control</h3>
            <p>Granular permissions management ensuring sensitive payroll and employee data stays secure.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-v3">
        <div>© 2026 Teamflow Inc. All rights reserved.</div>
        <div>Engineered for Enterprise HR Workflows</div>
      </footer>
    </div>
  );
};

export default Landing;