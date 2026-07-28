



// import React, { useState, useRef } from 'react';
// import html2pdf from 'html2pdf.js';

// // Offer Letter
// import OfferLetterFree from '../components/offerLetter/OfferLetterFree';
// import OfferLetterPro from '../components/offerLetter/OfferLetterPro';
// import OfferLetterEnterprise from '../components/offerLetter/OfferLetterEnterprise';

// // Completion Certificate
// import CompletionCertificateFree from '../components/compCert/CompletionCertificateFree';
// import CompletionCertificatePro from '../components/compCert/CompletionCertificatePro';
// import CompletionCertificateEnterprise from '../components/compCert/CompletionCertificateEnterprise';

// // Letter of Recommendation (LOR)
// import LORFree from '../components/LOR/LORFree';
// import LORPro from '../components/LOR/LORPro';
// import LOREnterprise from '../components/LOR/LOREnterprise';

// // NDA Agreement
// import NDAFree from '../components/nda/NDAFree';
// import NDAPro from '../components/nda/NDAPro';
// import NDAEnterprise from '../components/nda/NDAEnterprise';

// // Appraisal Letter
// import AppraisalFree from '../components/appraisal/AppraisalFree';
// import AppraisalPro from '../components/appraisal/AppraisalPro';
// import AppraisalEnterprise from '../components/appraisal/AppraisalEnterprise';

// // Relieving Letter
// import RelievingFree from '../components/relieving/RelievingFree';
// import RelievingPro from '../components/relieving/RelievingPro';
// import RelievingEnterprise from '../components/relieving/RelievingEnterprise';

// const THEME_COLORS = {
//   purple: { border: '#a855f7', bg: '#faf5ff', text: '#7e22ce' },
//   indigo: { border: '#6366f1', bg: '#eef2ff', text: '#4338ca' },
//   pink: { border: '#ec4899', bg: '#fdf2f8', text: '#be185d' },
//   amber: { border: '#f59e0b', bg: '#fffbeb', text: '#b45309' },
//   green: { border: '#10b981', bg: '#f0fdf4', text: '#047857' },
//   rose: { border: '#f43f5e', bg: '#fff1f2', text: '#be123c' }
// };

// const TEMPLATE_DATA = [
//   { id: 'purple', title: 'Offer Letter', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'Full-time & internship variants. Auto-fills name, role, salary, start date.' },
//   { id: 'indigo', title: 'Completion Certificate', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'Internship & project completion. PDF-ready with signature block.' },
//   { id: 'pink', title: 'Letter of Recommendation', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'For team members & alumni. Highlights skills & tenure.' },
//   { id: 'amber', title: 'NDA Agreement', type: 'Use Template', category: 'USE CONFIG', desc: 'Mutual & one-way NDA for contractors, partners & vendors.' },
//   { id: 'green', title: 'Appraisal Letter', type: 'Use Template', category: 'USE CONFIG', desc: 'Annual & mid-year performance review with salary revision.' },
//   { id: 'rose', title: 'Relieving Letter', type: 'Use Template', category: 'USE CONFIG', desc: 'Exit document confirming last working day & clearance.' }
// ];

// export default function Templates() {
//   const [selectedTemplate, setSelectedTemplate] = useState(null);
//   const [activeTierTab, setActiveTierTab] = useState('free'); // 'free', 'pro', 'enterprise'
//   const [removeWatermark, setRemoveWatermark] = useState(false);
//   const [isCompiling, setIsCompiling] = useState(false);
//   const [hasCompiled, setHasCompiled] = useState(false);
//   const [hoveredButtonId, setHoveredButtonId] = useState(null);

//   const documentPreviewRef = useRef(null);

//   const [formData, setFormData] = useState({
//     fullName: '', designation: '', ctc: '', startDate: '',
//     companyName: 'LaunchOS Tech Pvt. Ltd.', esopShares: '2,500 Equity Stock Options',
//     noticePeriod: '30 Days', signatoryAuthority: 'Human Resources Team',
//     customClause: ''
//   });

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     setHasCompiled(false);
//   };

//   // 🔄 PIPELINE SYNC: Automatically logs generated items for Dashboard live streaming
//   const saveDocumentToStream = (currentStatus) => {
//     if (!formData.fullName) return;

//     // Mapping structure matching your live Dashboard UI grid rows
//     const newDocItem = {
//       title: selectedTemplate?.title || "Document",
//       recipient: formData.fullName || "N/A",
//       type: selectedTemplate?.id === 'purple' ? 'Hiring' : 
//             selectedTemplate?.id === 'indigo' ? 'Internship' : 
//             selectedTemplate?.id === 'pink' ? 'Alumni' : 'Legal',
//       status: currentStatus, // Draft, Sent, or Review
//       timestamp: new Date().getTime()
//     };

//     const existingDocs = JSON.parse(localStorage.getItem("launchos_documents") || "[]");
    
//     // Prevent duplicate entries of same compile session
//     const filteredDocs = existingDocs.filter(
//       doc => !(doc.title === newDocItem.title && doc.recipient === newDocItem.recipient)
//     );

//     localStorage.setItem("launchos_documents", JSON.stringify([newDocItem, ...filteredDocs]));
//   };

//   const handleCompile = () => {
//     if (!formData.fullName) {
//       alert("Please provide at least a Recipient Name before compiling!");
//       return;
//     }
//     setIsCompiling(true);
//     setTimeout(() => {
//       setIsCompiling(false);
//       setHasCompiled(true);
      
//       // Map to "Draft" when freshly compiled inside the viewport workspace
//       saveDocumentToStream("Draft");
//     }, 600);
//   };

//   const handleDownloadPDF = () => {
//     const element = documentPreviewRef.current;
//     if (!element) return;

//     const options = {
//       margin: [10, 10, 10, 10], 
//       filename: `${formData.fullName || 'Candidate'}_${selectedTemplate?.title.replace(/\s+/g, '_')}_${activeTierTab.toUpperCase()}.pdf`,
//       image: { type: 'jpeg', quality: 0.98 },
//       html2canvas: { scale: 2, useCORS: true, logging: false },
//       jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
//     };

//     html2pdf().set(options).from(element).save();

//     // Map status directly up to "Sent" or "Review" upon successful action trigger
//     const finalizedStatus = activeTierTab === 'enterprise' ? "Review" : "Sent";
//     saveDocumentToStream(finalizedStatus);
//   };

//   // Safe Mapping Matrix router block inside Modal Framework
//   const renderSelectedTemplateLive = () => {
//     const commonProps = { data: formData, hideWatermark: removeWatermark };

//     switch (selectedTemplate?.id) {
//       case 'purple':
//         if (activeTierTab === 'enterprise') return <OfferLetterEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <OfferLetterPro {...commonProps} />;
//         return <OfferLetterFree {...commonProps} />;
        
//       case 'indigo':
//         if (activeTierTab === 'enterprise') return <CompletionCertificateEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <CompletionCertificatePro {...commonProps} />;
//         return <CompletionCertificateFree {...commonProps} />;
        
//       case 'pink':
//         if (activeTierTab === 'enterprise') return <LOREnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <LORPro {...commonProps} />;
//         return <LORFree {...commonProps} />;
        
//       case 'amber':
//         if (activeTierTab === 'enterprise') return <NDAEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <NDAPro {...commonProps} />;
//         return <NDAFree {...commonProps} />;
        
//       case 'green':
//         if (activeTierTab === 'enterprise') return <AppraisalEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <AppraisalPro {...commonProps} />;
//         return <AppraisalFree {...commonProps} />;
        
//       case 'rose':
//         if (activeTierTab === 'enterprise') return <RelievingEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <RelievingPro {...commonProps} />;
//         return <RelievingFree {...commonProps} />;
        
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="premium-templates-layout-canvas" style={{ padding: '24px', background: '#f8fafc', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      
//       {/* Top Title Head */}
//       <div style={{ marginBottom: '24px' }}>
//         <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: '700' }}>Document templates</h1>
//         <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '14px' }}>Automate and deploy structured legal and operational layouts instantly.</p>
//       </div>

//       {/* Primary Layout 2-Row Grid Display */}
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px', width: '100%', marginBottom: '24px' }}>
//         {TEMPLATE_DATA.map((template) => {
//           const colors = THEME_COLORS[template.id] || { border: '#e2e8f0', bg: '#fff', text: '#0f172a' };
//           const isBtnHovered = hoveredButtonId === template.id;

//           return (
//             <div key={template.id} style={{ background: colors.bg, borderRadius: '12px', border: `1px solid ${colors.border}`, padding: '28px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', minHeight: '260px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
//               <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '5px', borderTopLeftRadius: '12px', borderTopRightRadius: '12px', background: colors.border }}></div>
//               <div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
//                   <span style={{ fontSize: '20px' }}>📋</span>
//                   <span style={{ fontSize: '11px', fontWeight: '700', color: colors.text, background: '#ffffffcc', padding: '4px 8px', borderRadius: '4px' }}>{template.category}</span>
//                 </div>
//                 <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>{template.title}</h3>
//                 <p style={{ margin: '0 0 20px 0', fontSize: '13px', color: '#475569', lineHeight: '1.5' }}>{template.desc}</p>
//               </div>

//               <button 
//                 onClick={() => { setSelectedTemplate(template); setActiveTierTab('free'); setHasCompiled(false); }}
//                 onMouseEnter={() => setHoveredButtonId(template.id)}
//                 onMouseLeave={() => setHoveredButtonId(null)}
//                 style={{ width: '100%', padding: '11px', background: isBtnHovered ? colors.border : '#fff', color: isBtnHovered ? '#fff' : '#1e293b', border: `1px solid ${colors.border}`, borderRadius: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', fontWeight: '600', fontSize: '13px', transition: 'all 0.2s' }}
//               >
//                 <span>{template.type}</span> <span>↗</span>
//               </button>
//             </div>
//           );
//         })}
//       </div>

//       {/* CENTRAL SPLIT VIEWPORT MODAL SYSTEM */}
//       {selectedTemplate && (
//         <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(15,23,42,0.3)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999 }}>
//           <div style={{ background: '#fff', width: '95%', maxWidth: '1320px', height: '92vh', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
            
//             {/* Modal Navigation Top Ribbon */}
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid #f1f5f9' }}>
//               <h3 style={{ margin: 0, fontSize: '16px', color: '#0f172a', fontWeight: '600' }}>Configure & Generate {selectedTemplate.title}</h3>
//               <button onClick={() => setSelectedTemplate(null)} style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#94a3b8' }}>✕</button>
//             </div>

//             {/* Inbound Active Tier Switching Tabs Chassis */}
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
//               <div style={{ display: 'flex', gap: '8px', background: '#e2e8f0', padding: '4px', borderRadius: '8px' }}>
//                 <button onClick={() => { setActiveTierTab('free'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'free' ? '#fff' : 'transparent', color: '#0f172a' }}>Standard (Free Tier)</button>
//                 <button onClick={() => { setActiveTierTab('pro'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'pro' ? '#4f46e5' : 'transparent', color: activeTierTab === 'pro' ? '#fff' : '#64748b' }}>⚡ Growth Pro</button>
//                 <button onClick={() => { setActiveTierTab('enterprise'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'enterprise' ? '#be123c' : 'transparent', color: activeTierTab === 'enterprise' ? '#fff' : '#64748b' }}>👑 Corporate Enterprise</button>
//               </div>
//               <div>
//                 <label style={{ fontSize: '12px', fontWeight: '600', color: '#4a7bc1', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
//                   <input type="checkbox" checked={removeWatermark} onChange={(e) => setRemoveWatermark(e.target.checked)} />
//                   Remove LaunchOS Watermark
//                 </label>
//               </div>
//             </div>

//             {/* Split Panel Configuration Frame Structure */}
//             <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
              
//               {/* Left Side: Parameters Input Workspace */}
//               <div style={{ width: '35%', padding: '24px', borderRight: '1px solid #e2e8f0', overflowY: 'auto', background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>Full Name / Recipient</label>
//                     <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="e.g. Vikram Bhatia" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>Designation / Operational Role</label>
//                     <input type="text" name="designation" value={formData.designation} onChange={handleInputChange} placeholder="e.g. Senior Frontend Developer" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>Compensation / Structural Value</label>
//                     <input type="text" name="ctc" value={formData.ctc} onChange={handleInputChange} placeholder="e.g. ₹12,00,000 LPA" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>Effective Target Date</label>
//                     <input type="text" name="startDate" value={formData.startDate} onChange={handleInputChange} placeholder="e.g. 15th July 2026" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>

//                   {activeTierTab === 'pro' && (
//                     <div>
//                       <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#4f46e5', textTransform: 'uppercase', marginBottom: '6px' }}>ESOP Stock Shares Allocation</label>
//                       <input type="text" name="esopShares" value={formData.esopShares} onChange={handleInputChange} placeholder="e.g. 2,500 Shares" style={{ width: '100%', padding: '10px', border: '1px solid #818cf8', borderRadius: '8px', fontSize: '13px' }} />
//                     </div>
//                   )}

//                   {activeTierTab === 'enterprise' && (
//                     <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                       <div>
//                         <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#be123c', textTransform: 'uppercase', marginBottom: '6px' }}>Notice Window Duration</label>
//                         <input type="text" name="noticePeriod" value={formData.noticePeriod} onChange={handleInputChange} style={{ width: '100%', padding: '10px', border: '1px solid #f43f5e', borderRadius: '8px', fontSize: '13px' }} />
//                       </div>
//                       <div>
//                         <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#be123c', textTransform: 'uppercase', marginBottom: '6px' }}>Custom Terms Framework (Addendum)</label>
//                         <textarea name="customClause" rows="3" value={formData.customClause} onChange={handleInputChange} placeholder="Paste compliance terms here..." style={{ width: '100%', padding: '10px', border: '1px solid #f43f5e', borderRadius: '8px', fontSize: '13px' }} />
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 <button onClick={handleCompile} style={{ width: '100%', marginTop: '20px', padding: '14px', background: '#0f172a', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>
//                   {isCompiling ? 'Compiling Document Matrix...' : 'Compile Document Metadata'}
//                 </button>
//               </div>

//               {/* Right Side: High Fidelity Output Render Canvas */}
//               <div style={{ width: '65%', padding: '32px', background: '#f1f5f9', overflowY: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
//                 <div ref={documentPreviewRef} style={{ width: '100%', maxWidth: '680px', transition: 'opacity 0.2s', opacity: isCompiling ? 0.4 : 1 }}>
//                   {renderSelectedTemplateLive()}
//                 </div>

//                 {hasCompiled && (
//                   <div style={{ width: '100%', maxWidth: '680px', background: '#fff', padding: '16px 24px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
//                     <div>
//                       <p style={{ margin: 0, fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>Document Generated successfully!</p>
//                       <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#64748b' }}>Ready for high-density download stream.</p>
//                     </div>
//                     <button onClick={handleDownloadPDF} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', background: activeTierTab === 'enterprise' ? '#be123c' : activeTierTab === 'pro' ? '#4f46e5' : '#10b981', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}>
//                       📥 Download Official PDF ({activeTierTab.toUpperCase()})
//                     </button>
//                   </div>
//                 )}
//               </div>

//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }






// import React, { useState, useRef, useEffect } from 'react';
// import { useLocation } from 'react-router-dom'; // 👈 Router context hooks layer
// import html2pdf from 'html2pdf.js';

// // Offer Letter
// import OfferLetterFree from '../components/offerLetter/OfferLetterFree';
// import OfferLetterPro from '../components/offerLetter/OfferLetterPro';
// import OfferLetterEnterprise from '../components/offerLetter/OfferLetterEnterprise';

// // Completion Certificate
// import CompletionCertificateFree from '../components/compCert/CompletionCertificateFree';
// import CompletionCertificatePro from '../components/compCert/CompletionCertificatePro';
// import CompletionCertificateEnterprise from '../components/compCert/CompletionCertificateEnterprise';

// // Letter of Recommendation (LOR)
// import LORFree from '../components/LOR/LORFree';
// import LORPro from '../components/LOR/LORPro';
// import LOREnterprise from '../components/LOR/LOREnterprise';

// // NDA Agreement
// import NDAFree from '../components/nda/NDAFree';
// import NDAPro from '../components/nda/NDAPro';
// import NDAEnterprise from '../components/nda/NDAEnterprise';

// // Appraisal Letter
// import AppraisalFree from '../components/appraisal/AppraisalFree';
// import AppraisalPro from '../components/appraisal/AppraisalPro';
// import AppraisalEnterprise from '../components/appraisal/AppraisalEnterprise';

// // Relieving Letter
// import RelievingFree from '../components/relieving/RelievingFree';
// import RelievingPro from '../components/relieving/RelievingPro';
// import RelievingEnterprise from '../components/relieving/RelievingEnterprise';

// const THEME_COLORS = {
//   purple: { border: '#a855f7', bg: '#faf5ff', text: '#7e22ce' },
//   indigo: { border: '#6366f1', bg: '#eef2ff', text: '#4338ca' },
//   pink: { border: '#ec4899', bg: '#fdf2f8', text: '#be185d' },
//   amber: { border: '#f59e0b', bg: '#fffbeb', text: '#b45309' },
//   green: { border: '#10b981', bg: '#f0fdf4', text: '#047857' },
//   rose: { border: '#f43f5e', bg: '#fff1f2', text: '#be123c' }
// };

// const TEMPLATE_DATA = [
//   { id: 'purple', title: 'Offer Letter', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'Full-time & internship variants. Auto-fills name, role, salary, start date.' },
//   { id: 'indigo', title: 'Completion Certificate', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'Internship & project completion. PDF-ready with signature block.' },
//   { id: 'pink', title: 'Letter of Recommendation', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'For team members & alumni. Highlights skills & tenure.' },
//   { id: 'amber', title: 'NDA Agreement', type: 'Use Template', category: 'USE CONFIG', desc: 'Mutual & one-way NDA for contractors, partners & vendors.' },
//   { id: 'green', title: 'Appraisal Letter', type: 'Use Template', category: 'USE CONFIG', desc: 'Annual & mid-year performance review with salary revision.' },
//   { id: 'rose', title: 'Relieving Letter', type: 'Use Template', category: 'USE CONFIG', desc: 'Exit document confirming last working day & clearance.' }
// ];

// export default function Templates() {
//   const location = useLocation(); // 👈 Access dynamic bundle matrix passed through routing channels
//   const [selectedTemplate, setSelectedTemplate] = useState(null);
//   const [activeTierTab, setActiveTierTab] = useState('free'); // 'free', 'pro', 'enterprise'
//   const [removeWatermark, setRemoveWatermark] = useState(false);
//   const [isCompiling, setIsCompiling] = useState(false);
//   const [hasCompiled, setHasCompiled] = useState(false);
//   const [hoveredButtonId, setHoveredButtonId] = useState(null);

//   const documentPreviewRef = useRef(null);

//   const [formData, setFormData] = useState({
//     fullName: '', designation: '', ctc: '', startDate: '',
//     companyName: 'LaunchOS Tech Pvt. Ltd.', esopShares: '2,500 Equity Stock Options',
//     noticePeriod: '30 Days', signatoryAuthority: 'Human Resources Team',
//     customClause: ''
//   });

//   // 🔥 NEW: Listening hook to intercept inbound direct execution payloads smoothly
//   useEffect(() => {
//     if (location.state && location.state.intent === "generate_offer_letter" && location.state.candidate) {
//       const { name, role } = location.state.candidate;
      
//       // Auto fill formData matrix blocks safely
//       setFormData(prev => ({
//         ...prev,
//         fullName: name || '',
//         designation: role || ''
//       }));

//       // Find the Offer Letter layout metadata schema matching token id 'purple'
//       const offerLetterTemplate = TEMPLATE_DATA.find(t => t.id === 'purple');
//       if (offerLetterTemplate) {
//         setSelectedTemplate(offerLetterTemplate);
//         setActiveTierTab('free');
//         setHasCompiled(false);
//       }
//     }
//   }, [location]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     setHasCompiled(false);
//   };

//   // 🔄 PIPELINE SYNC: Automatically logs generated items for Dashboard live streaming
//   const saveDocumentToStream = (currentStatus) => {
//     if (!formData.fullName) return;

//     // Mapping structure matching your live Dashboard UI grid rows
//     const newDocItem = {
//       title: selectedTemplate?.title || "Document",
//       recipient: formData.fullName || "N/A",
//       type: selectedTemplate?.id === 'purple' ? 'Hiring' : 
//             selectedTemplate?.id === 'indigo' ? 'Internship' : 
//             selectedTemplate?.id === 'pink' ? 'Alumni' : 'Legal',
//       status: currentStatus, // Draft, Sent, or Review
//       timestamp: new Date().getTime()
//     };

//     const existingDocs = JSON.parse(localStorage.getItem("launchos_documents") || "[]");
    
//     // Prevent duplicate entries of same compile session
//     const filteredDocs = existingDocs.filter(
//       doc => !(doc.title === newDocItem.title && doc.recipient === newDocItem.recipient)
//     );

//     localStorage.setItem("launchos_documents", JSON.stringify([newDocItem, ...filteredDocs]));
//   };

//   const handleCompile = () => {
//     if (!formData.fullName) {
//       alert("Please provide at least a Recipient Name before compiling!");
//       return;
//     }
//     setIsCompiling(true);
//     setTimeout(() => {
//       setIsCompiling(false);
//       setHasCompiled(true);
      
//       // Map to "Draft" when freshly compiled inside the viewport workspace
//       saveDocumentToStream("Draft");
//     }, 600);
//   };

//   const handleDownloadPDF = () => {
//     const element = documentPreviewRef.current;
//     if (!element) return;

//     const options = {
//       margin: [10, 10, 10, 10], 
//       filename: `${formData.fullName || 'Candidate'}_${selectedTemplate?.title.replace(/\s+/g, '_')}_${activeTierTab.toUpperCase()}.pdf`,
//       image: { type: 'jpeg', quality: 0.98 },
//       html2canvas: { scale: 2, useCORS: true, logging: false },
//       jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
//     };

//     html2pdf().set(options).from(element).save();

//     // Map status directly up to "Sent" or "Review" upon successful action trigger
//     const finalizedStatus = activeTierTab === 'enterprise' ? "Review" : "Sent";
//     saveDocumentToStream(finalizedStatus);
//   };

//   // Safe Mapping Matrix router block inside Modal Framework
//   const renderSelectedTemplateLive = () => {
//     const commonProps = { data: formData, hideWatermark: removeWatermark };

//     switch (selectedTemplate?.id) {
//       case 'purple':
//         if (activeTierTab === 'enterprise') return <OfferLetterEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <OfferLetterPro {...commonProps} />;
//         return <OfferLetterFree {...commonProps} />;
        
//       case 'indigo':
//         if (activeTierTab === 'enterprise') return <CompletionCertificateEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <CompletionCertificatePro {...commonProps} />;
//         return <CompletionCertificateFree {...commonProps} />;
        
//       case 'pink':
//         if (activeTierTab === 'enterprise') return <LOREnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <LORPro {...commonProps} />;
//         return <LORFree {...commonProps} />;
        
//       case 'amber':
//         if (activeTierTab === 'enterprise') return <NDAEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <NDAPro {...commonProps} />;
//         return <NDAFree {...commonProps} />;
        
//       case 'green':
//         if (activeTierTab === 'enterprise') return <AppraisalEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <AppraisalPro {...commonProps} />;
//         return <AppraisalFree {...commonProps} />;
        
//       case 'rose':
//         if (activeTierTab === 'enterprise') return <RelievingEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <RelievingPro {...commonProps} />;
//         return <RelievingFree {...commonProps} />;
        
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="premium-templates-layout-canvas" style={{ padding: '24px', background: '#f8fafc', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      
//       {/* Top Title Head */}
//       <div style={{ marginBottom: '24px' }}>
//         <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: '700' }}>Document templates</h1>
//         <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '14px' }}>Automate and deploy structured legal and operational layouts instantly.</p>
//       </div>

//       {/* Primary Layout 2-Row Grid Display */}
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px', width: '100%', marginBottom: '24px' }}>
//         {TEMPLATE_DATA.map((template) => {
//           const colors = THEME_COLORS[template.id] || { border: '#e2e8f0', bg: '#fff', text: '#0f172a' };
//           const isBtnHovered = hoveredButtonId === template.id;

//           return (
//             <div key={template.id} style={{ background: colors.bg, borderRadius: '12px', border: `1px solid ${colors.border}`, padding: '28px 24px', display: 'flex', flexDirection: 'column', justifyBetween: 'space-between', position: 'relative', minHeight: '260px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
//               <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '5px', borderTopLeftRadius: '12px', borderTopRightRadius: '12px', background: colors.border }}></div>
//               <div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
//                   <span style={{ fontSize: '20px' }}>📋</span>
//                   <span style={{ fontSize: '11px', fontWeight: '700', color: colors.text, background: '#ffffffcc', padding: '4px 8px', borderRadius: '4px' }}>{template.category}</span>
//                 </div>
//                 <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>{template.title}</h3>
//                 <p style={{ margin: '0 0 20px 0', fontSize: '13px', color: '#475569', lineHeight: '1.5' }}>{template.desc}</p>
//               </div>

//               <button 
//                 onClick={() => { setSelectedTemplate(template); setActiveTierTab('free'); setHasCompiled(false); }}
//                 onMouseEnter={() => setHoveredButtonId(template.id)}
//                 onMouseLeave={() => setHoveredButtonId(null)}
//                 style={{ width: '100%', padding: '11px', background: isBtnHovered ? colors.border : '#fff', color: isBtnHovered ? '#fff' : '#1e293b', border: `1px solid ${colors.border}`, borderRadius: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', fontWeight: '600', fontSize: '13px', transition: 'all 0.2s' }}
//               >
//                 <span>{template.type}</span> <span>↗</span>
//               </button>
//             </div>
//           );
//         })}
//       </div>

//       {/* CENTRAL SPLIT VIEWPORT MODAL SYSTEM */}
//       {selectedTemplate && (
//         <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(15,23,42,0.3)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999 }}>
//           <div style={{ background: '#fff', width: '95%', maxWidth: '1320px', height: '92vh', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
            
//             {/* Modal Navigation Top Ribbon */}
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid #f1f5f9' }}>
//               <h3 style={{ margin: 0, fontSize: '16px', color: '#0f172a', fontWeight: '600' }}>Configure & Generate {selectedTemplate.title}</h3>
//               <button onClick={() => setSelectedTemplate(null)} style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#94a3b8' }}>✕</button>
//             </div>

//             {/* Inbound Active Tier Switching Tabs Chassis */}
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
//               <div style={{ display: 'flex', gap: '8px', background: '#e2e8f0', padding: '4px', borderRadius: '8px' }}>
//                 <button onClick={() => { setActiveTierTab('free'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'free' ? '#fff' : 'transparent', color: '#0f172a' }}>Standard (Free Tier)</button>
//                 <button onClick={() => { setActiveTierTab('pro'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'pro' ? '#4f46e5' : 'transparent', color: activeTierTab === 'pro' ? '#fff' : '#64748b' }}>⚡ Growth Pro</button>
//                 <button onClick={() => { setActiveTierTab('enterprise'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'enterprise' ? '#be123c' : 'transparent', color: activeTierTab === 'enterprise' ? '#fff' : '#64748b' }}>👑 Corporate Enterprise</button>
//               </div>
//               <div>
//                 <label style={{ fontSize: '12px', fontWeight: '600', color: '#4a7bc1', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
//                   <input type="checkbox" checked={removeWatermark} onChange={(e) => setRemoveWatermark(e.target.checked)} />
//                   Remove LaunchOS Watermark
//                 </label>
//               </div>
//             </div>

//             {/* Split Panel Configuration Frame Structure */}
//             <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
              
//               {/* Left Side: Parameters Input Workspace */}
//               <div style={{ width: '35%', padding: '24px', borderRight: '1px solid #e2e8f0', overflowY: 'auto', background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>Full Name / Recipient</label>
//                     <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="e.g. Vikram Bhatia" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>Designation / Operational Role</label>
//                     <input type="text" name="designation" value={formData.designation} onChange={handleInputChange} placeholder="e.g. Senior Frontend Developer" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>Compensation / Structural Value</label>
//                     <input type="text" name="ctc" value={formData.ctc} onChange={handleInputChange} placeholder="e.g. ₹12,00,000 LPA" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>Effective Target Date</label>
//                     <input type="text" name="startDate" value={formData.startDate} onChange={handleInputChange} placeholder="e.g. 15th July 2026" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>

//                   {activeTierTab === 'pro' && (
//                     <div>
//                       <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#4f46e5', textTransform: 'uppercase', marginBottom: '6px' }}>ESOP Stock Shares Allocation</label>
//                       <input type="text" name="esopShares" value={formData.esopShares} onChange={handleInputChange} placeholder="e.g. 2,500 Shares" style={{ width: '100%', padding: '10px', border: '1px solid #818cf8', borderRadius: '8px', fontSize: '13px' }} />
//                     </div>
//                   )}

//                   {activeTierTab === 'enterprise' && (
//                     <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                       <div>
//                         <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#be123c', textTransform: 'uppercase', marginBottom: '6px' }}>Notice Window Duration</label>
//                         <input type="text" name="noticePeriod" value={formData.noticePeriod} onChange={handleInputChange} style={{ width: '100%', padding: '10px', border: '1px solid #f43f5e', borderRadius: '8px', fontSize: '13px' }} />
//                       </div>
//                       <div>
//                         <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#be123c', textTransform: 'uppercase', marginBottom: '6px' }}>Custom Terms Framework (Addendum)</label>
//                         <textarea name="customClause" rows="3" value={formData.customClause} onChange={handleInputChange} placeholder="Paste compliance terms here..." style={{ width: '100%', padding: '10px', border: '1px solid #f43f5e', borderRadius: '8px', fontSize: '13px' }} />
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 <button onClick={handleCompile} style={{ width: '100%', marginTop: '20px', padding: '14px', background: '#0f172a', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>
//                   {isCompiling ? 'Compiling Document Matrix...' : 'Compile Document Metadata'}
//                 </button>
//               </div>

//               {/* Right Side: High Fidelity Output Render Canvas */}
//               <div style={{ width: '65%', padding: '32px', background: '#f1f5f9', overflowY: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
//                 <div ref={documentPreviewRef} style={{ width: '100%', maxWidth: '680px', transition: 'opacity 0.2s', opacity: isCompiling ? 0.4 : 1 }}>
//                   {renderSelectedTemplateLive()}
//                 </div>

//                 {hasCompiled && (
//                   <div style={{ width: '100%', maxWidth: '680px', background: '#fff', padding: '16px 24px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
//                     <div>
//                       <p style={{ margin: 0, fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>Document Generated successfully!</p>
//                       <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#64748b' }}>Ready for high-density download stream.</p>
//                     </div>
//                     <button onClick={handleDownloadPDF} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', background: activeTierTab === 'enterprise' ? '#be123c' : activeTierTab === 'pro' ? '#4f46e5' : '#10b981', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}>
//                       📥 Download Official PDF ({activeTierTab.toUpperCase()})
//                     </button>
//                   </div>
//                 )}
//               </div>

//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }






// import React, { useState, useRef, useEffect, useContext } from 'react';
// import { useLocation } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext'; // 👈 1. AuthContext import kar liya
// import html2pdf from 'html2pdf.js';

// // Offer Letter
// import OfferLetterFree from '../components/offerLetter/OfferLetterFree';
// import OfferLetterPro from '../components/offerLetter/OfferLetterPro';
// import OfferLetterEnterprise from '../components/offerLetter/OfferLetterEnterprise';

// // Completion Certificate
// import CompletionCertificateFree from '../components/compCert/CompletionCertificateFree';
// import CompletionCertificatePro from '../components/compCert/CompletionCertificatePro';
// import CompletionCertificateEnterprise from '../components/compCert/CompletionCertificateEnterprise';

// // Letter of Recommendation (LOR)
// import LORFree from '../components/LOR/LORFree';
// import LORPro from '../components/LOR/LORPro';
// import LOREnterprise from '../components/LOR/LOREnterprise';

// // NDA Agreement
// import NDAFree from '../components/nda/NDAFree';
// import NDAPro from '../components/nda/NDAPro';
// import NDAEnterprise from '../components/nda/NDAEnterprise';

// // Appraisal Letter
// import AppraisalFree from '../components/appraisal/AppraisalFree';
// import AppraisalPro from '../components/appraisal/AppraisalPro';
// import AppraisalEnterprise from '../components/appraisal/AppraisalEnterprise';

// // Relieving Letter
// import RelievingFree from '../components/relieving/RelievingFree';
// import RelievingPro from '../components/relieving/RelievingPro';
// import RelievingEnterprise from '../components/relieving/RelievingEnterprise';

// const THEME_COLORS = {
//   purple: { border: '#a855f7', bg: '#faf5ff', text: '#7e22ce' },
//   indigo: { border: '#6366f1', bg: '#eef2ff', text: '#4338ca' },
//   pink: { border: '#ec4899', bg: '#fdf2f8', text: '#be185d' },
//   amber: { border: '#f59e0b', bg: '#fffbeb', text: '#b45309' },
//   green: { border: '#10b981', bg: '#f0fdf4', text: '#047857' },
//   rose: { border: '#f43f5e', bg: '#fff1f2', text: '#be123c' }
// };

// const TEMPLATE_DATA = [
//   { id: 'purple', title: 'Offer Letter', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'Full-time & internship variants. Auto-fills name, role, salary, start date.' },
//   { id: 'indigo', title: 'Completion Certificate', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'Internship & project completion. PDF-ready with signature block.' },
//   { id: 'pink', title: 'Letter of Recommendation', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'For team members & alumni. Highlights skills & tenure.' },
//   { id: 'amber', title: 'NDA Agreement', type: 'Use Template', category: 'USE CONFIG', desc: 'Mutual & one-way NDA for contractors, partners & vendors.' },
//   { id: 'green', title: 'Appraisal Letter', type: 'Use Template', category: 'USE CONFIG', desc: 'Annual & mid-year performance review with salary revision.' },
//   { id: 'rose', title: 'Relieving Letter', type: 'Use Template', category: 'USE CONFIG', desc: 'Exit document confirming last working day & clearance.' }
// ];

// export default function Templates() {
//   const { currentUser } = useContext(AuthContext); // 👈 2. Current User Extract kar liya
//   const location = useLocation();

//   const userEmail = currentUser?.email || "default_tenant";
  
//   // 👈 3. Dynamically Fetch user-uploaded Logo from LocalStorage
//   const tenantLogo = localStorage.getItem(`tenant_logo_${userEmail}`) || null;

//   const [selectedTemplate, setSelectedTemplate] = useState(null);
//   const [activeTierTab, setActiveTierTab] = useState('free');
//   const [removeWatermark, setRemoveWatermark] = useState(false);
//   const [isCompiling, setIsCompiling] = useState(false);
//   const [hasCompiled, setHasCompiled] = useState(false);
//   const [hoveredButtonId, setHoveredButtonId] = useState(null);

//   const documentPreviewRef = useRef(null);

//   const [formData, setFormData] = useState({
//     fullName: '', designation: '', ctc: '', startDate: '',
//     companyName: 'LaunchOS Tech Pvt. Ltd.', esopShares: '2,500 Equity Stock Options',
//     noticePeriod: '30 Days', signatoryAuthority: 'Human Resources Team',
//     customClause: ''
//   });

//   useEffect(() => {
//     if (location.state && location.state.intent === "generate_offer_letter" && location.state.candidate) {
//       const { name, role } = location.state.candidate;
      
//       setFormData(prev => ({
//         ...prev,
//         fullName: name || '',
//         designation: role || ''
//       }));

//       const offerLetterTemplate = TEMPLATE_DATA.find(t => t.id === 'purple');
//       if (offerLetterTemplate) {
//         setSelectedTemplate(offerLetterTemplate);
//         setActiveTierTab('free');
//         setHasCompiled(false);
//       }
//     }
//   }, [location]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     setHasCompiled(false);
//   };

//   const saveDocumentToStream = (currentStatus) => {
//     if (!formData.fullName) return;

//     const newDocItem = {
//       title: selectedTemplate?.title || "Document",
//       recipient: formData.fullName || "N/A",
//       type: selectedTemplate?.id === 'purple' ? 'Hiring' : 
//             selectedTemplate?.id === 'indigo' ? 'Internship' : 
//             selectedTemplate?.id === 'pink' ? 'Alumni' : 'Legal',
//       status: currentStatus,
//       timestamp: new Date().getTime()
//     };

//     const existingDocs = JSON.parse(localStorage.getItem(`launchos_documents_${userEmail}`) || "[]");
    
//     const filteredDocs = existingDocs.filter(
//       doc => !(doc.title === newDocItem.title && doc.recipient === newDocItem.recipient)
//     );

//     localStorage.setItem(`launchos_documents_${userEmail}`, JSON.stringify([newDocItem, ...filteredDocs]));
//   };

//   const handleCompile = () => {
//     if (!formData.fullName) {
//       alert("Please provide at least a Recipient Name before compiling!");
//       return;
//     }
//     setIsCompiling(true);
//     setTimeout(() => {
//       setIsCompiling(false);
//       setHasCompiled(true);
//       saveDocumentToStream("Draft");
//     }, 600);
//   };

//   const handleDownloadPDF = () => {
//     const element = documentPreviewRef.current;
//     if (!element) return;

//     const options = {
//       margin: [10, 10, 10, 10], 
//       filename: `${formData.fullName || 'Candidate'}_${selectedTemplate?.title.replace(/\s+/g, '_')}_${activeTierTab.toUpperCase()}.pdf`,
//       image: { type: 'jpeg', quality: 0.98 },
//       html2canvas: { scale: 2, useCORS: true, logging: false },
//       jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
//     };

//     html2pdf().set(options).from(element).save();

//     const finalizedStatus = activeTierTab === 'enterprise' ? "Review" : "Sent";
//     saveDocumentToStream(finalizedStatus);
//   };

//   // 👈 4. Pass tenantLogo via commonProps to all components!
//   const renderSelectedTemplateLive = () => {
//     const commonProps = { 
//       data: formData, 
//       hideWatermark: removeWatermark,
//       logoUrl: tenantLogo // 👑 YAHAN LOGO SABHI TEMPLATES KO PASS HO GAYA
//     };

//     switch (selectedTemplate?.id) {
//       case 'purple':
//         if (activeTierTab === 'enterprise') return <OfferLetterEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <OfferLetterPro {...commonProps} />;
//         return <OfferLetterFree {...commonProps} />;
        
//       case 'indigo':
//         if (activeTierTab === 'enterprise') return <CompletionCertificateEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <CompletionCertificatePro {...commonProps} />;
//         return <CompletionCertificateFree {...commonProps} />;
        
//       case 'pink':
//         if (activeTierTab === 'enterprise') return <LOREnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <LORPro {...commonProps} />;
//         return <LORFree {...commonProps} />;
        
//       case 'amber':
//         if (activeTierTab === 'enterprise') return <NDAEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <NDAPro {...commonProps} />;
//         return <NDAFree {...commonProps} />;
        
//       case 'green':
//         if (activeTierTab === 'enterprise') return <AppraisalEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <AppraisalPro {...commonProps} />;
//         return <AppraisalFree {...commonProps} />;
        
//       case 'rose':
//         if (activeTierTab === 'enterprise') return <RelievingEnterprise {...commonProps} />;
//         if (activeTierTab === 'pro') return <RelievingPro {...commonProps} />;
//         return <RelievingFree {...commonProps} />;
        
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="premium-templates-layout-canvas" style={{ padding: '24px', background: '#f8fafc', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      
//       {/* Top Title Head */}
//       <div style={{ marginBottom: '24px' }}>
//         <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: '700' }}>Document templates</h1>
//         <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '14px' }}>Automate and deploy structured legal and operational layouts instantly.</p>
//       </div>

//       {/* Primary Layout 2-Row Grid Display */}
//       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px', width: '100%', marginBottom: '24px' }}>
//         {TEMPLATE_DATA.map((template) => {
//           const colors = THEME_COLORS[template.id] || { border: '#e2e8f0', bg: '#fff', text: '#0f172a' };
//           const isBtnHovered = hoveredButtonId === template.id;

//           return (
//             <div key={template.id} style={{ background: colors.bg, borderRadius: '12px', border: `1px solid ${colors.border}`, padding: '28px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', minHeight: '260px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
//               <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '5px', borderTopLeftRadius: '12px', borderTopRightRadius: '12px', background: colors.border }}></div>
//               <div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
//                   <span style={{ fontSize: '20px' }}>📋</span>
//                   <span style={{ fontSize: '11px', fontWeight: '700', color: colors.text, background: '#ffffffcc', padding: '4px 8px', borderRadius: '4px' }}>{template.category}</span>
//                 </div>
//                 <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>{template.title}</h3>
//                 <p style={{ margin: '0 0 20px 0', fontSize: '13px', color: '#475569', lineHeight: '1.5' }}>{template.desc}</p>
//               </div>

//               <button 
//                 onClick={() => { setSelectedTemplate(template); setActiveTierTab('free'); setHasCompiled(false); }}
//                 onMouseEnter={() => setHoveredButtonId(template.id)}
//                 onMouseLeave={() => setHoveredButtonId(null)}
//                 style={{ width: '100%', padding: '11px', background: isBtnHovered ? colors.border : '#fff', color: isBtnHovered ? '#fff' : '#1e293b', border: `1px solid ${colors.border}`, borderRadius: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', fontWeight: '600', fontSize: '13px', transition: 'all 0.2s' }}
//               >
//                 <span>{template.type}</span> <span>↗</span>
//               </button>
//             </div>
//           );
//         })}
//       </div>

//       {/* CENTRAL SPLIT VIEWPORT MODAL SYSTEM */}
//       {selectedTemplate && (
//         <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(15,23,42,0.3)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999 }}>
//           <div style={{ background: '#fff', width: '95%', maxWidth: '1320px', height: '92vh', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
            
//             {/* Modal Navigation Top Ribbon */}
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid #f1f5f9' }}>
//               <h3 style={{ margin: 0, fontSize: '16px', color: '#0f172a', fontWeight: '600' }}>Configure & Generate {selectedTemplate.title}</h3>
//               <button onClick={() => setSelectedTemplate(null)} style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#94a3b8' }}>✕</button>
//             </div>

//             {/* Inbound Active Tier Switching Tabs Chassis */}
//             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
//               <div style={{ display: 'flex', gap: '8px', background: '#e2e8f0', padding: '4px', borderRadius: '8px' }}>
//                 <button onClick={() => { setActiveTierTab('free'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'free' ? '#fff' : 'transparent', color: '#0f172a' }}>Standard (Free Tier)</button>
//                 <button onClick={() => { setActiveTierTab('pro'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'pro' ? '#4f46e5' : 'transparent', color: activeTierTab === 'pro' ? '#fff' : '#64748b' }}>⚡ Growth Pro</button>
//                 <button onClick={() => { setActiveTierTab('enterprise'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'enterprise' ? '#be123c' : 'transparent', color: activeTierTab === 'enterprise' ? '#fff' : '#64748b' }}>👑 Corporate Enterprise</button>
//               </div>
//               <div>
//                 <label style={{ fontSize: '12px', fontWeight: '600', color: '#4a7bc1', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
//                   <input type="checkbox" checked={removeWatermark} onChange={(e) => setRemoveWatermark(e.target.checked)} />
//                   Remove LaunchOS Watermark
//                 </label>
//               </div>
//             </div>

//             {/* Split Panel Configuration Frame Structure */}
//             <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
              
//               {/* Left Side: Parameters Input Workspace */}
//               <div style={{ width: '35%', padding: '24px', borderRight: '1px solid #e2e8f0', overflowY: 'auto', background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>Full Name / Recipient</label>
//                     <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="e.g. Vikram Bhatia" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>Designation / Operational Role</label>
//                     <input type="text" name="designation" value={formData.designation} onChange={handleInputChange} placeholder="e.g. Senior Frontend Developer" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>Compensation / Structural Value</label>
//                     <input type="text" name="ctc" value={formData.ctc} onChange={handleInputChange} placeholder="e.g. ₹12,00,000 LPA" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>
//                   <div>
//                     <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>Effective Target Date</label>
//                     <input type="text" name="startDate" value={formData.startDate} onChange={handleInputChange} placeholder="e.g. 15th July 2026" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
//                   </div>

//                   {activeTierTab === 'pro' && (
//                     <div>
//                       <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#4f46e5', textTransform: 'uppercase', marginBottom: '6px' }}>ESOP Stock Shares Allocation</label>
//                       <input type="text" name="esopShares" value={formData.esopShares} onChange={handleInputChange} placeholder="e.g. 2,500 Shares" style={{ width: '100%', padding: '10px', border: '1px solid #818cf8', borderRadius: '8px', fontSize: '13px' }} />
//                     </div>
//                   )}

//                   {activeTierTab === 'enterprise' && (
//                     <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                       <div>
//                         <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#be123c', textTransform: 'uppercase', marginBottom: '6px' }}>Notice Window Duration</label>
//                         <input type="text" name="noticePeriod" value={formData.noticePeriod} onChange={handleInputChange} style={{ width: '100%', padding: '10px', border: '1px solid #f43f5e', borderRadius: '8px', fontSize: '13px' }} />
//                       </div>
//                       <div>
//                         <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#be123c', textTransform: 'uppercase', marginBottom: '6px' }}>Custom Terms Framework (Addendum)</label>
//                         <textarea name="customClause" rows="3" value={formData.customClause} onChange={handleInputChange} placeholder="Paste compliance terms here..." style={{ width: '100%', padding: '10px', border: '1px solid #f43f5e', borderRadius: '8px', fontSize: '13px' }} />
//                       </div>
//                     </div>
//                   )}
//                 </div>

//                 <button onClick={handleCompile} style={{ width: '100%', marginTop: '20px', padding: '14px', background: '#0f172a', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>
//                   {isCompiling ? 'Compiling Document Matrix...' : 'Compile Document Metadata'}
//                 </button>
//               </div>

//               {/* Right Side: High Fidelity Output Render Canvas */}
//               <div style={{ width: '65%', padding: '32px', background: '#f1f5f9', overflowY: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
//                 <div ref={documentPreviewRef} style={{ width: '100%', maxWidth: '680px', transition: 'opacity 0.2s', opacity: isCompiling ? 0.4 : 1 }}>
//                   {renderSelectedTemplateLive()}
//                 </div>

//                 {hasCompiled && (
//                   <div style={{ width: '100%', maxWidth: '680px', background: '#fff', padding: '16px 24px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
//                     <div>
//                       <p style={{ margin: 0, fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>Document Generated successfully!</p>
//                       <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#64748b' }}>Ready for high-density download stream.</p>
//                     </div>
//                     <button onClick={handleDownloadPDF} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', background: activeTierTab === 'enterprise' ? '#be123c' : activeTierTab === 'pro' ? '#4f46e5' : '#10b981', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}>
//                       📥 Download Official PDF ({activeTierTab.toUpperCase()})
//                     </button>
//                   </div>
//                 )}
//               </div>

//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




import React, { useState, useRef, useEffect, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import html2pdf from 'html2pdf.js';

// Offer Letter
import OfferLetterFree from '../components/offerLetter/OfferLetterFree';
import OfferLetterPro from '../components/offerLetter/OfferLetterPro';
import OfferLetterEnterprise from '../components/offerLetter/OfferLetterEnterprise';

// Completion Certificate
import CompletionCertificateFree from '../components/compCert/CompletionCertificateFree';
import CompletionCertificatePro from '../components/compCert/CompletionCertificatePro';
import CompletionCertificateEnterprise from '../components/compCert/CompletionCertificateEnterprise';

// Letter of Recommendation (LOR)
import LORFree from '../components/LOR/LORFree';
import LORPro from '../components/LOR/LORPro';
import LOREnterprise from '../components/LOR/LOREnterprise';

// NDA Agreement
import NDAFree from '../components/nda/NDAFree';
import NDAPro from '../components/nda/NDAPro';
import NDAEnterprise from '../components/nda/NDAEnterprise';

// Appraisal Letter
import AppraisalFree from '../components/appraisal/AppraisalFree';
import AppraisalPro from '../components/appraisal/AppraisalPro';
import AppraisalEnterprise from '../components/appraisal/AppraisalEnterprise';

// Relieving Letter
import RelievingFree from '../components/relieving/RelievingFree';
import RelievingPro from '../components/relieving/RelievingPro';
import RelievingEnterprise from '../components/relieving/RelievingEnterprise';

const THEME_COLORS = {
  purple: { border: '#a855f7', bg: '#faf5ff', text: '#7e22ce' },
  indigo: { border: '#6366f1', bg: '#eef2ff', text: '#4338ca' },
  pink: { border: '#ec4899', bg: '#fdf2f8', text: '#be185d' },
  amber: { border: '#f59e0b', bg: '#fffbeb', text: '#b45309' },
  green: { border: '#10b981', bg: '#f0fdf4', text: '#047857' },
  rose: { border: '#f43f5e', bg: '#fff1f2', text: '#be123c' }
};

const TEMPLATE_DATA = [
  { id: 'purple', title: 'Offer Letter', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'Full-time & internship variants. Auto-fills name, role, salary, start date.' },
  { id: 'indigo', title: 'Completion Certificate', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'Internship & project completion. PDF-ready with signature block.' },
  { id: 'pink', title: 'Letter of Recommendation', type: 'Generate Layout', category: 'GENERATE CONFIG', desc: 'For team members & alumni. Highlights skills & tenure.' },
  { id: 'amber', title: 'NDA Agreement', type: 'Use Template', category: 'USE CONFIG', desc: 'Mutual & one-way NDA for contractors, partners & vendors.' },
  { id: 'green', title: 'Appraisal Letter', type: 'Use Template', category: 'USE CONFIG', desc: 'Annual & mid-year performance review with salary revision.' },
  { id: 'rose', title: 'Relieving Letter', type: 'Use Template', category: 'USE CONFIG', desc: 'Exit document confirming last working day & clearance.' }
];

// 👑 CLEAN INTEGRATED LOGO WRAPPER: Letterhead integrated layout
function CentralLogoWrapper({ children, logoUrl }) {
  if (!logoUrl) return children;

  return (
    <div style={{ position: 'relative', width: '100%', background: '#ffffff', borderRadius: '8px', overflow: 'hidden' }}>
      {/* Clean Letterhead Logo Header */}
      <div style={{ 
        background: '#ffffff', 
        padding: '24px 32px 8px 32px', 
        display: 'flex', 
        justifyContent: 'flex-start', 
        alignItems: 'center' 
      }}>
        <img 
          src={logoUrl} 
          alt="Company Logo" 
          style={{ 
            maxHeight: '42px', 
            maxWidth: '160px', 
            objectFit: 'contain' 
          }} 
        />
      </div>

      {/* Main Template Document Content */}
      <div style={{ width: '100%' }}>
        {children}
      </div>
    </div>
  );
}

export default function Templates() {
  const { currentUser } = useContext(AuthContext);
  const location = useLocation();

  const userEmail = currentUser?.email || "default_tenant";
  
  // LocalStorage se tenant logo fetch
  const tenantLogo = localStorage.getItem(`tenant_logo_${userEmail}`) || localStorage.getItem('tenant_logo_default_tenant') || null;

  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [activeTierTab, setActiveTierTab] = useState('free');
  const [removeWatermark, setRemoveWatermark] = useState(false);
  const [isCompiling, setIsCompiling] = useState(false);
  const [hasCompiled, setHasCompiled] = useState(false);
  const [hoveredButtonId, setHoveredButtonId] = useState(null);

  const documentPreviewRef = useRef(null);

  const [formData, setFormData] = useState({
    fullName: '', designation: '', ctc: '', startDate: '',
    companyName: 'LaunchOS Tech Pvt. Ltd.', esopShares: '2,500 Equity Stock Options',
    noticePeriod: '30 Days', signatoryAuthority: 'Human Resources Team',
    customClause: ''
  });

  useEffect(() => {
    if (location.state && location.state.intent === "generate_offer_letter" && location.state.candidate) {
      const { name, role } = location.state.candidate;
      
      setFormData(prev => ({
        ...prev,
        fullName: name || '',
        designation: role || ''
      }));

      const offerLetterTemplate = TEMPLATE_DATA.find(t => t.id === 'purple');
      if (offerLetterTemplate) {
        setSelectedTemplate(offerLetterTemplate);
        setActiveTierTab('free');
        setHasCompiled(false);
      }
    }
  }, [location]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setHasCompiled(false);
  };

  const saveDocumentToStream = (currentStatus) => {
    if (!formData.fullName) return;

    const newDocItem = {
      title: selectedTemplate?.title || "Document",
      recipient: formData.fullName || "N/A",
      type: selectedTemplate?.id === 'purple' ? 'Hiring' : 
            selectedTemplate?.id === 'indigo' ? 'Internship' : 
            selectedTemplate?.id === 'pink' ? 'Alumni' : 'Legal',
      status: currentStatus,
      timestamp: new Date().getTime()
    };

    const existingDocs = JSON.parse(localStorage.getItem(`launchos_documents_${userEmail}`) || "[]");
    
    const filteredDocs = existingDocs.filter(
      doc => !(doc.title === newDocItem.title && doc.recipient === newDocItem.recipient)
    );

    localStorage.setItem(`launchos_documents_${userEmail}`, JSON.stringify([newDocItem, ...filteredDocs]));
  };

  const handleCompile = () => {
    if (!formData.fullName) {
      alert("Please provide at least a Recipient Name before compiling!");
      return;
    }
    setIsCompiling(true);
    setTimeout(() => {
      setIsCompiling(false);
      setHasCompiled(true);
      saveDocumentToStream("Draft");
    }, 600);
  };

  const handleDownloadPDF = () => {
    const element = documentPreviewRef.current;
    if (!element) return;

    const options = {
      margin: [10, 10, 10, 10], 
      filename: `${formData.fullName || 'Candidate'}_${selectedTemplate?.title.replace(/\s+/g, '_')}_${activeTierTab.toUpperCase()}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(options).from(element).save();

    const finalizedStatus = activeTierTab === 'enterprise' ? "Review" : "Sent";
    saveDocumentToStream(finalizedStatus);
  };

  const renderSelectedTemplateLive = () => {
    const commonProps = { data: formData, hideWatermark: removeWatermark, logoUrl: tenantLogo };
    
    let activeComponent = null;

    switch (selectedTemplate?.id) {
      case 'purple':
        if (activeTierTab === 'enterprise') activeComponent = <OfferLetterEnterprise {...commonProps} />;
        else if (activeTierTab === 'pro') activeComponent = <OfferLetterPro {...commonProps} />;
        else activeComponent = <OfferLetterFree {...commonProps} />;
        break;
        
      case 'indigo':
        if (activeTierTab === 'enterprise') activeComponent = <CompletionCertificateEnterprise {...commonProps} />;
        else if (activeTierTab === 'pro') activeComponent = <CompletionCertificatePro {...commonProps} />;
        else activeComponent = <CompletionCertificateFree {...commonProps} />;
        break;
        
      case 'pink':
        if (activeTierTab === 'enterprise') activeComponent = <LOREnterprise {...commonProps} />;
        else if (activeTierTab === 'pro') activeComponent = <LORPro {...commonProps} />;
        else activeComponent = <LORFree {...commonProps} />;
        break;
        
      case 'amber':
        if (activeTierTab === 'enterprise') activeComponent = <NDAEnterprise {...commonProps} />;
        else if (activeTierTab === 'pro') activeComponent = <NDAPro {...commonProps} />;
        else activeComponent = <NDAFree {...commonProps} />;
        break;
        
      case 'green':
        if (activeTierTab === 'enterprise') activeComponent = <AppraisalEnterprise {...commonProps} />;
        else if (activeTierTab === 'pro') activeComponent = <AppraisalPro {...commonProps} />;
        else activeComponent = <AppraisalFree {...commonProps} />;
        break;
        
      case 'rose':
        if (activeTierTab === 'enterprise') activeComponent = <RelievingEnterprise {...commonProps} />;
        else if (activeTierTab === 'pro') activeComponent = <RelievingPro {...commonProps} />;
        else activeComponent = <RelievingFree {...commonProps} />;
        break;
        
      default:
        activeComponent = null;
    }

    return (
      <CentralLogoWrapper logoUrl={tenantLogo}>
        {activeComponent}
      </CentralLogoWrapper>
    );
  };

  return (
    <div className="premium-templates-layout-canvas" style={{ padding: '24px', background: '#f8fafc', minHeight: '100vh', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Top Title Head */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ margin: 0, fontSize: '28px', color: '#0f172a', fontWeight: '700' }}>Document templates</h1>
        <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '14px' }}>Automate and deploy structured legal and operational layouts instantly.</p>
      </div>

      {/* Primary Layout Grid Display */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px', width: '100%', marginBottom: '24px' }}>
        {TEMPLATE_DATA.map((template) => {
          const colors = THEME_COLORS[template.id] || { border: '#e2e8f0', bg: '#fff', text: '#0f172a' };
          const isBtnHovered = hoveredButtonId === template.id;

          return (
            <div key={template.id} style={{ background: colors.bg, borderRadius: '12px', border: `1px solid ${colors.border}`, padding: '28px 24px', display: 'flex', flexDirection: 'column', justifyBetween: 'space-between', position: 'relative', minHeight: '260px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '5px', borderTopLeftRadius: '12px', borderTopRightRadius: '12px', background: colors.border }}></div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
                  <span style={{ fontSize: '20px' }}>📋</span>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: colors.text, background: '#ffffffcc', padding: '4px 8px', borderRadius: '4px' }}>{template.category}</span>
                </div>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#0f172a', fontWeight: '700' }}>{template.title}</h3>
                <p style={{ margin: '0 0 20px 0', fontSize: '13px', color: '#475569', lineHeight: '1.5' }}>{template.desc}</p>
              </div>

              <button 
                onClick={() => { setSelectedTemplate(template); setActiveTierTab('free'); setHasCompiled(false); }}
                onMouseEnter={() => setHoveredButtonId(template.id)}
                onMouseLeave={() => setHoveredButtonId(null)}
                style={{ width: '100%', padding: '11px', background: isBtnHovered ? colors.border : '#fff', color: isBtnHovered ? '#fff' : '#1e293b', border: `1px solid ${colors.border}`, borderRadius: '8px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', fontWeight: '600', fontSize: '13px', transition: 'all 0.2s' }}
              >
                <span>{template.type}</span> <span>↗</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* CENTRAL SPLIT VIEWPORT MODAL */}
      {selectedTemplate && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(15,23,42,0.3)', backdropFilter: 'blur(8px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999 }}>
          <div style={{ background: '#fff', width: '95%', maxWidth: '1320px', height: '92vh', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
            
            {/* Modal Ribbon */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid #f1f5f9' }}>
              <h3 style={{ margin: 0, fontSize: '16px', color: '#0f172a', fontWeight: '600' }}>Configure & Generate {selectedTemplate.title}</h3>
              <button onClick={() => setSelectedTemplate(null)} style={{ background: 'none', border: 'none', fontSize: '18px', cursor: 'pointer', color: '#94a3b8' }}>✕</button>
            </div>

            {/* Tier Tabs Chassis */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 24px', background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', gap: '8px', background: '#e2e8f0', padding: '4px', borderRadius: '8px' }}>
                <button onClick={() => { setActiveTierTab('free'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'free' ? '#fff' : 'transparent', color: '#0f172a' }}>Standard (Free Tier)</button>
                <button onClick={() => { setActiveTierTab('pro'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'pro' ? '#4f46e5' : 'transparent', color: activeTierTab === 'pro' ? '#fff' : '#64748b' }}>⚡ Growth Pro</button>
                <button onClick={() => { setActiveTierTab('enterprise'); setHasCompiled(false); }} style={{ padding: '6px 14px', fontSize: '12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600', background: activeTierTab === 'enterprise' ? '#be123c' : 'transparent', color: activeTierTab === 'enterprise' ? '#fff' : '#64748b' }}>👑 Corporate Enterprise</button>
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#4a7bc1', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <input type="checkbox" checked={removeWatermark} onChange={(e) => setRemoveWatermark(e.target.checked)} />
                  Remove LaunchOS Watermark
                </label>
              </div>
            </div>

            {/* Split Workspace */}
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
              
              {/* Left Input Section */}
              <div style={{ width: '35%', padding: '24px', borderRight: '1px solid #e2e8f0', overflowY: 'auto', background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>Full Name / Recipient</label>
                    <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="e.g. Vikram Bhatia" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', textTransform: 'uppercase', marginBottom: '6px' }}>Designation / Operational Role</label>
                    <input type="text" name="designation" value={formData.designation} onChange={handleInputChange} placeholder="e.g. Senior Frontend Developer" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>Compensation / Structural Value</label>
                    <input type="text" name="ctc" value={formData.ctc} onChange={handleInputChange} placeholder="e.g. ₹12,00,000 LPA" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px' }}>Effective Target Date</label>
                    <input type="text" name="startDate" value={formData.startDate} onChange={handleInputChange} placeholder="e.g. 15th July 2026" style={{ width: '100%', padding: '10px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '13px' }} />
                  </div>

                  {activeTierTab === 'pro' && (
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#4f46e5', textTransform: 'uppercase', marginBottom: '6px' }}>ESOP Stock Shares Allocation</label>
                      <input type="text" name="esopShares" value={formData.esopShares} onChange={handleInputChange} placeholder="e.g. 2,500 Shares" style={{ width: '100%', padding: '10px', border: '1px solid #818cf8', borderRadius: '8px', fontSize: '13px' }} />
                    </div>
                  )}

                  {activeTierTab === 'enterprise' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#be123c', textTransform: 'uppercase', marginBottom: '6px' }}>Notice Window Duration</label>
                        <input type="text" name="noticePeriod" value={formData.noticePeriod} onChange={handleInputChange} style={{ width: '100%', padding: '10px', border: '1px solid #f43f5e', borderRadius: '8px', fontSize: '13px' }} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#be123c', textTransform: 'uppercase', marginBottom: '6px' }}>Custom Terms Framework (Addendum)</label>
                        <textarea name="customClause" rows="3" value={formData.customClause} onChange={handleInputChange} placeholder="Paste compliance terms here..." style={{ width: '100%', padding: '10px', border: '1px solid #f43f5e', borderRadius: '8px', fontSize: '13px' }} />
                      </div>
                    </div>
                  )}
                </div>

                <button onClick={handleCompile} style={{ width: '100%', marginTop: '20px', padding: '14px', background: '#0f172a', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>
                  {isCompiling ? 'Compiling Document Metadata...' : 'Compile Document Metadata'}
                </button>
              </div>

              {/* Right Preview Section */}
              <div style={{ width: '65%', padding: '32px', background: '#f1f5f9', overflowY: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
                <div ref={documentPreviewRef} style={{ width: '100%', maxWidth: '680px', transition: 'opacity 0.2s', opacity: isCompiling ? 0.4 : 1 }}>
                  {renderSelectedTemplateLive()}
                </div>

                {hasCompiled && (
                  <div style={{ width: '100%', maxWidth: '680px', background: '#fff', padding: '16px 24px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' }}>
                    <div>
                      <p style={{ margin: 0, fontSize: '13px', fontWeight: '600', color: '#0f172a' }}>Document Generated successfully!</p>
                      <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#64748b' }}>Ready for high-density download stream.</p>
                    </div>
                    <button onClick={handleDownloadPDF} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', background: activeTierTab === 'enterprise' ? '#be123c' : activeTierTab === 'pro' ? '#4f46e5' : '#10b981', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}>
                      📥 Download Official PDF ({activeTierTab.toUpperCase()})
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}



