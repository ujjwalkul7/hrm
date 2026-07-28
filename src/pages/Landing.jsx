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




import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { 
  ArrowRight, Users, CheckSquare, BarChart3, ChevronRight, 
  Zap, Target, ShieldCheck 
} from "lucide-react";
import "../styles/landing.css";

const Landing = () => {
  const { currentUser } = useContext(AuthContext);

  return (
    <div className="landing-page-v3">
      
      {/* ─── HERO CONTENT ROW ─── */}
      <section className="hero-split-v3">
        <div className="hero-left-v3">
          <div className="version-pill">
            ⚡ ENGINE BUILD ACTIVE
          </div>
          <h1>
            Let’s work together. <br />
            <span>Achieve significantly more.</span>
          </h1>
          <p>
            An elite workspace console engineered to collapse engineering alignment syncs. 
            Plan, collaborate, and monitor team output velocity in one clean, beautiful pipeline.
          </p>
          <div className="cta-group-v3">
            {/* Conditional Routing: Logged in hai toh Dashboard, varna Register */}
            <Link to={currentUser ? "/dashboard" : "/register"} className="btn-v3-solid">
              {currentUser ? "Go to Dashboard" : "Get Started Free"} <ArrowRight size={16} style={{ marginLeft: "6px" }} />
            </Link>
            <a href="#features" className="btn-v3-outline">
              Explore Docs <ChevronRight size={14} />
            </a>
          </div>
        </div>

        {/* Right Side: Structural Cards Deck */}
        <div className="hero-right-deck">
          <div className="deck-feature-row">
            <div className="deck-icon-wrapper"><Zap size={20} /></div>
            <div className="deck-text-block">
              <h3>Real-Time Collaboration</h3>
              <p>No more waiting for updates. Work together on a live canvas with instant feedback loops.</p>
            </div>
          </div>

          <div className="deck-feature-row">
            <div className="deck-icon-wrapper"><Target size={20} /></div>
            <div className="deck-text-block">
              <h3>Effortless Tracking</h3>
              <p>Track your project milestones and delivery timelines instantly, without any complex setup.</p>
            </div>
          </div>

          <div className="deck-feature-row">
            <div className="deck-icon-wrapper"><ShieldCheck size={20} /></div>
            <div className="deck-text-block">
              <h3>Bank-Grade Security</h3>
              <p>Your team’s data and activity logs are fully encrypted end-to-end with enterprise security.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HIGH-CONTRAST CAPABILITIES GRID ─── */}
      <section id="features" className="section-wrapper-v3">
        <h2>Engineered for high-performance units</h2>
        <div className="grid-v3">
          <div className="card-v3 indigo-box">
            <div className="icon-box-v3"><Users size={24} /></div>
            <h3>Synchronized Huddles</h3>
            <p>Conduce rapid alignment syncs with embedded agendas, active task logs, and prompt action items updated across boards natively.</p>
          </div>

          <div className="card-v3 emerald-box">
            <div className="icon-box-v3"><CheckSquare size={24} /></div>
            <h3>Agile Task Engine</h3>
            <p>Maintain complete velocity tracking loops with fine-grained issue assignments, story estimations, and clean cross-dependencies maps.</p>
          </div>

          <div className="card-v3 violet-box">
            <div className="icon-box-v3"><BarChart3 size={24} /></div>
            <h3>Productive Metrics</h3>
            <p>Generate systemic velocity profiles, sprint health tracking projections, and data insights over smooth telemetry graphs.</p>
          </div>
        </div>
      </section>

      {/* ─── PREMIUM ABOUT US SECTION ─── */}
      <section id="about" className="section-wrapper-v3 about-section-v3">
        <div className="about-container-inner">
          <div className="about-meta-tag">WHO WE ARE</div>
          <h2>Our Mission & Core DNA</h2>
          <p className="about-lead-text">
            Born out of the frustration of broken engineering pipelines and siloed tracking tools, 
            TeamFlow Core was engineered to restore architectural sanity to engineering teams. 
            We build high-fidelity collaboration frameworks so units can build software faster, without friction.
          </p>
          <div className="about-stats-row">
            <div className="stat-node-box">
              <h4>99.99%</h4>
              <p>Console Uptime</p>
            </div>
            <div className="stat-node-box">
              <h4>14M+</h4>
              <p>Tasks Synced</p>
            </div>
            <div className="stat-node-box">
              <h4>250ms</h4>
              <p>Canvas Response</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER SYSTEM ─── */}
      <footer className="footer-v3">
        <div>
          <div>© 2026 TeamFlow Core Inc. Premium Production Build.</div>
          <div style={{ marginTop: "10px", display: "flex", gap: "15px" }}>
            <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Terms</a>
            <a href="#" style={{ textDecoration: "none", color: "inherit" }}>Privacy</a>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Landing;