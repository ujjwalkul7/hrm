

// import React, { useState } from "react";
// import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
// import "../styles/contact.css";

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     subject: "",
//     message: "",
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Contact Form Submitted:", formData);
//     // Yahan tum apni backend API link kar sakti ho baad me
//     alert("Message sent successfully! Our team will get back to you.");
//   };

//   return (
//     <div className="contact-container-v3 contact-page-wrapper">
      
//       {/* ─── HERO HEADER SECTION ─── */}
//       <header className="contact-hero-banner">
//         <div className="contact-hero-left">
//           <div className="location-badge">
//             <MessageSquare size={14} fill="currentColor" /> GET IN TOUCH
//           </div>
//           <h1>
//             Let's start a <br />
//             <span>conversation today.</span>
//           </h1>
//           <p>
//             Have questions about TeamFlow modules, custom workflows, or enterprise scale? 
//             Drop us a message and our core engineering squad will sync with you natively.
//           </p>
//         </div>

//         {/* Right Side Stacked Info Cards Grid */}
//         <div className="contact-hero-right-grid">
//           <div className="info-mini-card">
//             <Clock size={22} className="info-icon-indigo" />
//             <h3>Response Velocity</h3>
//             <p>Under 2 hours during active deployment hours.</p>
//           </div>
//           <div className="info-mini-card">
//             <Mail size={22} className="info-icon-emerald" />
//             <h3>Enterprise Sync</h3>
//             <p>support@teamflow.core</p>
//           </div>
//         </div>
//       </header>

//       {/* ─── DUAL SPLIT: DETAILS & FORM GRID ─── */}
//       <main className="contact-content-section">
//         <div className="dual-contact-mesh-grid">
          
//           {/* Left Column: Direct Connect Details */}
//           <div className="contact-details-panel">
//             <h2>Reach us directly</h2>
//             <p className="panel-sub-text">
//               Skip the forms if you prefer a direct pipeline connection to our Greater Noida office cluster.
//             </p>

//             <div className="direct-link-card">
//               <div className="link-icon-box"><Mail size={20} /></div>
//               <div>
//                 <h4>Email Core Support</h4>
//                 <p>support@teamflow.core</p>
//               </div>
//             </div>

//             <div className="direct-link-card">
//               <div className="link-icon-box"><Phone size={20} /></div>
//               <div>
//                 <h4>System Telemetry Line</h4>
//                 <p>+91 98765 43210</p>
//               </div>
//             </div>

//             <div className="direct-link-card">
//               <div className="link-icon-box"><MapPin size={20} /></div>
//               <div>
//                 <h4>HQ Architecture Lab</h4>
//                 <p>Greater Noida, Uttar Pradesh, India</p>
//               </div>
//             </div>
//           </div>

//           {/* Right Column: Premium Interactive Form */}
//           <div className="contact-form-card">
//             <h3>Send a secure message</h3>
            
//             <form onSubmit={handleSubmit} className="premium-form-mesh">
//               <div className="form-input-group">
//                 <label>Full Name</label>
//                 <input 
//                   type="text" 
//                   placeholder="Ujwal Kulshrestha" 
//                   required
//                   value={formData.name}
//                   onChange={(e) => setFormData({...formData, name: e.target.value})}
//                 />
//               </div>

//               <div className="form-input-group">
//                 <label>Workspace Email</label>
//                 <input 
//                   type="email" 
//                   placeholder="ujwal@teamflow.core" 
//                   required
//                   value={formData.email}
//                   onChange={(e) => setFormData({...formData, email: e.target.value})}
//                 />
//               </div>

//               <div className="form-input-group">
//                 <label>Subject Vector</label>
//                 <input 
//                   type="text" 
//                   placeholder="Query regarding Custom Pipelines" 
//                   required
//                   value={formData.subject}
//                   onChange={(e) => setFormData({...formData, subject: e.target.value})}
//                 />
//               </div>

//               <div className="form-input-group">
//                 <label>Message Content</label>
//                 <textarea 
//                   rows="5" 
//                   placeholder="Tell us about your team size and operational friction..." 
//                   required
//                   value={formData.message}
//                   onChange={(e) => setFormData({...formData, message: e.target.value})}
//                 ></textarea>
//               </div>

//               <button type="submit" className="btn-form-submit">
//                 Dispatch Message <Send size={15} style={{ marginLeft: "8px" }} />
//               </button>
//             </form>
//           </div>

//         </div>
//       </main>

//     </div>
//   );
// };

// export default Contact;







import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, ShieldCheck } from "lucide-react";
import "../styles/contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <div className="contact-container-v3 contact-page-wrapper">
      
      {/* ─── HERO BANNER ─── */}
      <header className="contact-hero-banner">
        <div className="contact-hero-left">
          <div className="location-badge">
            <MessageSquare size={13} fill="currentColor" /> GET IN TOUCH
          </div>
          <h1>
            Let's start a <br />
            <span>conversation today.</span>
          </h1>
          <p>
            Have questions about TeamFlow modules or enterprise scale? 
            Drop us a message and our team will sync with you natively.
          </p>
        </div>

        <div className="contact-hero-right-grid">
          <div className="info-mini-card">
            <Clock size={18} className="info-icon-indigo" />
            <h3>Response Velocity</h3>
            <p>Under 2 hours during active deployment hours.</p>
          </div>
          <div className="info-mini-card">
            <Mail size={18} className="info-icon-emerald" />
            <h3>Enterprise Sync</h3>
            <p>support@teamflow.core</p>
          </div>
        </div>
      </header>

      {/* ─── DUAL SPLIT SECTION ─── */}
      <main className="contact-content-section">
        <div className="dual-contact-mesh-grid">
          
          {/* Left Side */}
          <div className="contact-details-panel">
            <h2>Reach us directly</h2>
            <p className="panel-sub-text">
              Skip the forms if you prefer a direct pipeline connection to our Greater Noida office cluster.
            </p>

            <div className="direct-link-card">
              <div className="link-icon-box"><Mail size={18} /></div>
              <div>
                <h4>Email Core Support</h4>
                <p>support@teamflow.core</p>
              </div>
            </div>

            <div className="direct-link-card">
              <div className="link-icon-box"><Phone size={18} /></div>
              <div>
                <h4>System Telemetry Line</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="direct-link-card">
              <div className="link-icon-box"><MapPin size={18} /></div>
              <div>
                <h4>HQ Architecture Lab</h4>
                <p>Greater Noida, Uttar Pradesh, India</p>
              </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="contact-form-card">
            <h3><ShieldCheck size={20} className="info-icon-indigo" /> Send a secure message</h3>
            
            <form onSubmit={handleSubmit} className="premium-form-mesh">
              <div className="form-input-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  placeholder="Ujwal Kulshrestha" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="form-input-group">
                <label>Workspace Email</label>
                <input 
                  type="email" 
                  placeholder="ujwal@teamflow.core" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="form-input-group">
                <label>Subject Vector</label>
                <input 
                  type="text" 
                  placeholder="Query regarding Custom Pipelines" 
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                />
              </div>

              <div className="form-input-group">
                <label>Message Content</label>
                <textarea 
                  rows="4" 
                  placeholder="Tell us about your team size and operational friction..." 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button type="submit" className="btn-form-submit">
                Dispatch Message <Send size={15} />
              </button>
            </form>
          </div>

        </div>
      </main>

    </div>
  );
};

export default Contact;