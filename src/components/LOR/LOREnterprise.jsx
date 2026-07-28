// import React from 'react';

// export default function LOREnterprise({ data, hideWatermark }) {
//   // Safe Fallbacks to prevent rendering empty fields
//   const company = data?.companyName || "LaunchOS Corporation";
//   const name = data?.fullName || "[Recipient Name]";
//   const role = data?.designation || "[Executive Designation]";
//   const start = data?.startDate || "[Commencement Date]";
//   const signatory = data?.signatoryAuthority || "Executive Committee & Corporate Counsel";

//   return (
//     <div style={{ 
//       background: '#ffffff', 
//       padding: '75px 65px', 
//       minHeight: '920px', 
//       boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.12), 0 0 1px 1px rgba(15, 23, 42, 0.05)', 
//       position: 'relative', 
//       fontFamily: '"Times New Roman", Times, Georgia, serif', 
//       color: '#1e293b', 
//       overflow: 'hidden', 
//       border: '1px solid #94a3b8',
//       borderRadius: '4px',
//       boxSizing: 'border-box'
//     }}>
      
//       {/* 🏛️ Elite Outer Geometric Frame Insets */}
//       <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', bottom: '12px', border: '1px solid #e2e8f0', pointerEvents: 'none', zIndex: 5 }}></div>
//       <div style={{ position: 'absolute', top: '16px', left: '16px', right: '16px', bottom: '16px', border: '1px solid #f1f5f9', pointerEvents: 'none', zIndex: 5 }}></div>
      
//       {/* Top Premium Color Bar (Deep Royal Navy Crest) */}
//       <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '10px', background: 'linear-gradient(90deg, #1e3a8a 0%, #1d4ed8 50%, #3b82f6 100%)' }}></div>

//       {/* 💮 Premium Security Guilloché Watermark */}
//       {!hideWatermark && (
//         <div style={{ 
//           position: 'absolute', 
//           top: '52%', 
//           left: '50%', 
//           transform: 'translate(-50%, -50%) rotate(-28deg)', 
//           fontSize: '46px', 
//           color: 'rgba(239, 246, 255, 0.7)', 
//           fontWeight: '900', 
//           pointerEvents: 'none', 
//           whiteSpace: 'nowrap', 
//           letterSpacing: '12px', 
//           border: '4px double rgba(219, 234, 254, 0.8)', 
//           padding: '24px 40px', 
//           borderRadius: '2px', 
//           zIndex: 0,
//           boxShadow: '0 0 0 12px rgba(239, 246, 255, 0.4)'
//         }}>
//           EXECUTIVE ADVOCACY
//         </div>
//       )}

//       {/* 🏅 Class-A Corporate Embossed Medal */}
//       <div style={{ 
//         position: 'absolute', 
//         top: '45px', 
//         right: '65px', 
//         width: '85px', 
//         height: '85px', 
//         borderRadius: '50%', 
//         border: '1px solid #d97706', 
//         outline: '3px double #b45309',
//         outlineOffset: '-5px',
//         display: 'flex', 
//         justify: 'center', 
//         alignItems: 'center', 
//         background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)', 
//         transform: 'rotate(-8deg)', 
//         boxShadow: '0 8px 20px -6px rgba(217, 119, 6, 0.15)'
//       }}>
//         <div style={{ fontSize: '8px', fontWeight: '800', color: '#78350f', textAlign: 'center', lineHeight: '1.3', letterSpacing: '0.5px' }}>
//           SUPREME<br/>
//           <span style={{ fontSize: '11px', color: '#b45309' }}>★ ENDORSED ★</span><br/>
//           CREDENTIAL
//         </div>
//       </div>

//       {/* 🖋️ Header Structural Alignment */}
//       <div style={{ marginBottom: '50px', borderBottom: '4px double #1e3a8a', paddingBottom: '20px', paddingRight: '110px' }}>
//         <h1 style={{ margin: 0, fontSize: '32px', fontWeight: '700', letterSpacing: '-0.02em', color: '#0f172a', lineHeight: '1.1' }}>{company}</h1>
//         <p style={{ margin: '8px 0 0', fontSize: '11px', color: '#1d4ed8', fontWeight: '700', letterSpacing: '3px', textTransform: 'uppercase' }}>OFFICIAL LETTER OF STRATEGIC RECOMMENDATION</p>
//       </div>

//       {/* 📊 High-end Double Column Metadata Panel */}
//       <div style={{ 
//         display: 'grid', 
//         gridTemplateColumns: '1fr 1fr', 
//         gap: '20px', 
//         marginBottom: '40px', 
//         fontSize: '12.5px', 
//         borderTop: '1px solid #e2e8f0', 
//         borderBottom: '1px solid #e2e8f0', 
//         padding: '12px 0',
//         background: '#f8fafc'
//       }}>
//         <div>
//           <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>DISPATCH COUNSEL:</span> <span style={{ fontFamily: 'monospace', fontWeight: '700', marginLeft: '6px' }}>LOS-ENT/LOR/EXEC_{Math.floor(1000 + Math.random() * 9000)}</span></div>
//           <div><span style={{ color: '#64748b', fontWeight: '600' }}>EVALUATION DATE:</span> <span style={{ fontWeight: '700', marginLeft: '6px', color: '#334155' }}>{new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
//         </div>
//         <div style={{ textAlign: 'right' }}>
//           <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>VALIDATION RANK:</span> <span style={{ fontWeight: '700', color: '#1d4ed8', marginLeft: '6px' }}>CONFIDENTIAL REFERENCE</span></div>
//           <div><span style={{ color: '#64748b', fontWeight: '600' }}>TENURE ALIGNMENT:</span> <span style={{ fontWeight: '700', color: '#334155', marginLeft: '6px' }}>INITIALIZED {start}</span></div>
//         </div>
//       </div>

//       {/* 📄 Elegant Corporate Body Mechanics */}
//       <div style={{ fontSize: '15.5px', lineHeight: '1.85', textAlign: 'justify', position: 'relative', zIndex: 1, padding: '0 4px' }}>
//         <p style={{ marginBottom: '24px', fontWeight: '700', color: '#0f172a', letterSpacing: '0.5px' }}>TO ALL WHOMSOEVER THESE PRESENTS SHALL COME,</p>
        
//         <p style={{ marginBottom: '20px', textIndent: '30px' }}>This board-approved commendation instrument is formally issued to endorse the exceptional structural contributions and engineering leadership of <strong>{name}</strong> during their locked operational employment framework within <strong>{company}</strong> as an elite <strong>{role}</strong>.</p>
        
//         <p style={{ marginBottom: '20px', textIndent: '30px' }}>In their executive alignment, the nominee performed high-scale oversight, mapping architectural specifications, and designing robust system deployments. Their systemic capability to govern production workloads while maintaining standard corporate configurations has been exemplary.</p>
        
//         <p style={{ marginBottom: '20px' }}>Beyond their profound tech domain specialization, their analytical strategy and command over engineering mechanics position them uniquely to scale operations inside any critical commercial environment. They have consistently sustained peak workspace metrics with complete integrity.</p>

//         <p style={{ marginBottom: '35px' }}>The executive panel provides this professional certification without reservation, confident that their capabilities will optimize structural objectives wherever they are deployed.</p>

//         {/* ⚖️ Enterprise Legal Inset Block */}
//         <div style={{ 
//           background: 'linear-gradient(180deg, #fafafa 0%, #f8fafc 100%)', 
//           borderLeft: '4px solid #1d4ed8', 
//           borderTop: '1px solid #e2e8f0',
//           borderRight: '1px solid #e2e8f0',
//           borderBottom: '1px solid #e2e8f0',
//           padding: '22px 24px', 
//           borderRadius: '0 6px 6px 0', 
//           marginTop: '35px', 
//           fontStyle: 'italic', 
//           fontSize: '13.5px', 
//           color: '#334155', 
//           boxShadow: '0 4px 12px -8px rgba(0,0,0,0.05)'
//         }}>
//           <strong style={{ color: '#1e3a8a', display: 'block', marginBottom: '8px', fontStyle: 'normal', fontSize: '11.5px', letterSpacing: '1px', fontWeight: '800' }}>⚖️ RECOGNITION CLEARANCE SECTION 99 (ENDORSEMENT):</strong>
//           This document is compiled solely based on internal ledger reviews. It acts as an elite corporate credential and carries full validation weights subject to verified smart signatures below.
//         </div>
//       </div>

//       {/* 🖋️ Footer Signature Block */}
//       <div style={{ marginTop: '90px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', padding: '0 10px' }}>
//         <div>
//           <div style={{ borderBottom: '1px solid #64748b', height: '45px', width: '85%' }}></div>
//           <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#475569', letterSpacing: '0.3px' }}>Corporate Registry Seal</p>
//           <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>Secure Validation ID</p>
//         </div>
//         <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
//           <div style={{ borderBottom: '1px solid #1d4ed8', height: '45px', width: '85%' }}></div>
//           <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#1d4ed8', letterSpacing: '0.3px' }}>For {company}</p>
//           <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#64748b', fontWeight: '600' }}>{signatory}</p>
//         </div>
//       </div>

//     </div>
//   );
// }





// import React from 'react';

// export default function LOREnterprise({ data, hideWatermark, logoUrl }) {
//   // Safe Fallbacks to prevent rendering empty fields
//   const company = data?.companyName || "LaunchOS Corporation";
//   const name = data?.fullName || "[Recipient Name]";
//   const role = data?.designation || "[Executive Designation]";
//   const start = data?.startDate || "[Commencement Date]";
//   const signatory = data?.signatoryAuthority || "Executive Committee & Corporate Counsel";

//   return (
//     <div style={{ 
//       background: '#ffffff', 
//       padding: '75px 65px', 
//       minHeight: '920px', 
//       boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.12), 0 0 1px 1px rgba(15, 23, 42, 0.05)', 
//       position: 'relative', 
//       fontFamily: '"Times New Roman", Times, Georgia, serif', 
//       color: '#1e293b', 
//       overflow: 'hidden', 
//       border: '1px solid #94a3b8',
//       borderRadius: '4px',
//       boxSizing: 'border-box'
//     }}>
      
//       {/* 🏛️ Elite Outer Geometric Frame Insets */}
//       <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', bottom: '12px', border: '1px solid #e2e8f0', pointerEvents: 'none', zIndex: 5 }}></div>
//       <div style={{ position: 'absolute', top: '16px', left: '16px', right: '16px', bottom: '16px', border: '1px solid #f1f5f9', pointerEvents: 'none', zIndex: 5 }}></div>
      
//       {/* Top Premium Color Bar (Deep Royal Navy Crest) */}
//       <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '10px', background: 'linear-gradient(90deg, #1e3a8a 0%, #1d4ed8 50%, #3b82f6 100%)' }}></div>

//       {/* 💮 Premium Security Guilloché Watermark */}
//       {!hideWatermark && (
//         <div style={{ 
//           position: 'absolute', 
//           top: '52%', 
//           left: '50%', 
//           transform: 'translate(-50%, -50%) rotate(-28deg)', 
//           fontSize: '46px', 
//           color: 'rgba(239, 246, 255, 0.7)', 
//           fontWeight: '900', 
//           pointerEvents: 'none', 
//           whiteSpace: 'nowrap', 
//           letterSpacing: '12px', 
//           border: '4px double rgba(219, 234, 254, 0.8)', 
//           padding: '24px 40px', 
//           borderRadius: '2px', 
//           zIndex: 0,
//           boxShadow: '0 0 0 12px rgba(239, 246, 255, 0.4)'
//         }}>
//           EXECUTIVE ADVOCACY
//         </div>
//       )}

//       {/* 🏅 Class-A Corporate Embossed Medal */}
//       <div style={{ 
//         position: 'absolute', 
//         top: '45px', 
//         right: '65px', 
//         width: '85px', 
//         height: '85px', 
//         borderRadius: '50%', 
//         border: '1px solid #d97706', 
//         outline: '3px double #b45309',
//         outlineOffset: '-5px',
//         display: 'flex', 
//         justifyContent: 'center', 
//         alignItems: 'center', 
//         background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)', 
//         transform: 'rotate(-8deg)', 
//         boxShadow: '0 8px 20px -6px rgba(217, 119, 6, 0.15)'
//       }}>
//         <div style={{ fontSize: '8px', fontWeight: '800', color: '#78350f', textAlign: 'center', lineHeight: '1.3', letterSpacing: '0.5px' }}>
//           SUPREME<br/>
//           <span style={{ fontSize: '11px', color: '#b45309' }}>★ ENDORSED ★</span><br/>
//           CREDENTIAL
//         </div>
//       </div>

//       {/* 🖋️ Header Structural Alignment with Dynamic Logo Support */}
//       <div style={{ marginBottom: '50px', borderBottom: '4px double #1e3a8a', paddingBottom: '20px', paddingRight: '110px' }}>
//         {logoUrl && (
//           <div style={{ marginBottom: '16px' }}>
//             <img 
//               src={logoUrl} 
//               alt="Corporate Logo" 
//               style={{ maxHeight: '60px', maxWidth: '220px', objectFit: 'contain' }} 
//             />
//           </div>
//         )}
//         <h1 style={{ margin: 0, fontSize: '32px', fontWeight: '700', letterSpacing: '-0.02em', color: '#0f172a', lineHeight: '1.1' }}>{company}</h1>
//         <p style={{ margin: '8px 0 0', fontSize: '11px', color: '#1d4ed8', fontWeight: '700', letterSpacing: '3px', textTransform: 'uppercase' }}>OFFICIAL LETTER OF STRATEGIC RECOMMENDATION</p>
//       </div>

//       {/* 📊 High-end Double Column Metadata Panel */}
//       <div style={{ 
//         display: 'grid', 
//         gridTemplateColumns: '1fr 1fr', 
//         gap: '20px', 
//         marginBottom: '40px', 
//         fontSize: '12.5px', 
//         borderTop: '1px solid #e2e8f0', 
//         borderBottom: '1px solid #e2e8f0', 
//         padding: '12px 0',
//         background: '#f8fafc'
//       }}>
//         <div>
//           <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>DISPATCH COUNSEL:</span> <span style={{ fontFamily: 'monospace', fontWeight: '700', marginLeft: '6px' }}>LOS-ENT/LOR/EXEC_{Math.floor(1000 + Math.random() * 9000)}</span></div>
//           <div><span style={{ color: '#64748b', fontWeight: '600' }}>EVALUATION DATE:</span> <span style={{ fontWeight: '700', marginLeft: '6px', color: '#334155' }}>{new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
//         </div>
//         <div style={{ textAlign: 'right' }}>
//           <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>VALIDATION RANK:</span> <span style={{ fontWeight: '700', color: '#1d4ed8', marginLeft: '6px' }}>CONFIDENTIAL REFERENCE</span></div>
//           <div><span style={{ color: '#64748b', fontWeight: '600' }}>TENURE ALIGNMENT:</span> <span style={{ fontWeight: '700', color: '#334155', marginLeft: '6px' }}>INITIALIZED {start}</span></div>
//         </div>
//       </div>

//       {/* 📄 Elegant Corporate Body Mechanics */}
//       <div style={{ fontSize: '15.5px', lineHeight: '1.85', textAlign: 'justify', position: 'relative', zIndex: 1, padding: '0 4px' }}>
//         <p style={{ marginBottom: '24px', fontWeight: '700', color: '#0f172a', letterSpacing: '0.5px' }}>TO ALL WHOMSOEVER THESE PRESENTS SHALL COME,</p>
        
//         <p style={{ marginBottom: '20px', textIndent: '30px' }}>This board-approved commendation instrument is formally issued to endorse the exceptional structural contributions and engineering leadership of <strong>{name}</strong> during their locked operational employment framework within <strong>{company}</strong> as an elite <strong>{role}</strong>.</p>
        
//         <p style={{ marginBottom: '20px', textIndent: '30px' }}>In their executive alignment, the nominee performed high-scale oversight, mapping architectural specifications, and designing robust system deployments. Their systemic capability to govern production workloads while maintaining standard corporate configurations has been exemplary.</p>
        
//         <p style={{ marginBottom: '20px' }}>Beyond their profound tech domain specialization, their analytical strategy and command over engineering mechanics position them uniquely to scale operations inside any critical commercial environment. They have consistently sustained peak workspace metrics with complete integrity.</p>

//         <p style={{ marginBottom: '35px' }}>The executive panel provides this professional certification without reservation, confident that their capabilities will optimize structural objectives wherever they are deployed.</p>

//         {/* ⚖️ Enterprise Legal Inset Block */}
//         <div style={{ 
//           background: 'linear-gradient(180deg, #fafafa 0%, #f8fafc 100%)', 
//           borderLeft: '4px solid #1d4ed8', 
//           borderTop: '1px solid #e2e8f0',
//           borderRight: '1px solid #e2e8f0',
//           borderBottom: '1px solid #e2e8f0',
//           padding: '22px 24px', 
//           borderRadius: '0 6px 6px 0', 
//           marginTop: '35px', 
//           fontStyle: 'italic', 
//           fontSize: '13.5px', 
//           color: '#334155', 
//           boxShadow: '0 4px 12px -8px rgba(0,0,0,0.05)'
//         }}>
//           <strong style={{ color: '#1e3a8a', display: 'block', marginBottom: '8px', fontStyle: 'normal', fontSize: '11.5px', letterSpacing: '1px', fontWeight: '800' }}>⚖️ RECOGNITION CLEARANCE SECTION 99 (ENDORSEMENT):</strong>
//           This document is compiled solely based on internal ledger reviews. It acts as an elite corporate credential and carries full validation weights subject to verified smart signatures below.
//         </div>
//       </div>

//       {/* 🖋️ Footer Signature Block */}
//       <div style={{ marginTop: '90px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', padding: '0 10px' }}>
//         <div>
//           <div style={{ borderBottom: '1px solid #64748b', height: '45px', width: '85%' }}></div>
//           <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#475569', letterSpacing: '0.3px' }}>Corporate Registry Seal</p>
//           <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>Secure Validation ID</p>
//         </div>
//         <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
//           <div style={{ borderBottom: '1px solid #1d4ed8', height: '45px', width: '85%' }}></div>
//           <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#1d4ed8', letterSpacing: '0.3px' }}>For {company}</p>
//           <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#64748b', fontWeight: '600' }}>{signatory}</p>
//         </div>
//       </div>

//     </div>
//   );
// }









import React from 'react';

export default function LOREnterprise({ data, hideWatermark }) {
  // Safe Fallbacks
  const company = data?.companyName || "LaunchOS Corporation";
  const name = data?.fullName || "[Recipient Name]";
  const role = data?.designation || "[Executive Designation]";
  const start = data?.startDate || "[Commencement Date]";
  const signatory = data?.signatoryAuthority || "Executive Committee & Corporate Counsel";

  return (
    <div style={{ 
      background: '#ffffff', 
      padding: '70px 75px', 
      minHeight: '1000px', 
      maxWidth: '850px',
      margin: '0 auto',
      boxShadow: '0 30px 70px -15px rgba(15, 23, 42, 0.1), 0 0 1px 1px rgba(15, 23, 42, 0.05)', 
      position: 'relative', 
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif", 
      color: '#1e293b', 
      overflow: 'hidden', 
      border: '1px solid #cbd5e1',
      boxSizing: 'border-box'
    }}>
      {/* Dynamic Font Loader */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Great+Vibes&family=Inter:wght@400;500;600;700;800&display=swap');
      `}</style>
      
      {/* 🏛️ Dual Frame Accent */}
      <div style={{ position: 'absolute', top: '16px', left: '16px', right: '16px', bottom: '16px', border: '1px solid #e2e8f0', pointerEvents: 'none', zIndex: 5, borderRadius: '2px' }}></div>
      <div style={{ position: 'absolute', top: '20px', left: '20px', right: '20px', bottom: '20px', border: '1px solid #f1f5f9', pointerEvents: 'none', zIndex: 5 }}></div>
      
      {/* Top Accent Bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '7px', background: 'linear-gradient(90deg, #0f172a 0%, #1e3a8a 50%, #b45309 100%)' }}></div>

      {/* Decorative Vectors */}
      <svg 
        style={{ position: 'absolute', bottom: '-20px', left: '-20px', width: '380px', height: '180px', pointerEvents: 'none', opacity: 0.15 }} 
        viewBox="0 0 380 180" 
        fill="none"
      >
        <path d="M0 180 C 150 180, 220 70, 380 180" stroke="#1e3a8a" strokeWidth="2" />
        <path d="M0 180 C 180 150, 260 20, 400 180" stroke="#b45309" strokeWidth="1.5" />
      </svg>

      {/* 💮 Security Watermark */}
      {!hideWatermark && (
        <div style={{ 
          position: 'absolute', 
          top: '52%', 
          left: '50%', 
          transform: 'translate(-50%, -50%) rotate(-25deg)', 
          fontSize: '38px', 
          color: 'rgba(30, 58, 138, 0.035)', 
          fontWeight: '900', 
          pointerEvents: 'none', 
          whiteSpace: 'nowrap', 
          letterSpacing: '12px', 
          border: '3px double rgba(30, 58, 138, 0.08)', 
          padding: '22px 42px', 
          borderRadius: '4px', 
          zIndex: 0
        }}>
          OFFICIAL ADVOCACY
        </div>
      )}

      {/* 🏅 Corporate Badge */}
      <div style={{ 
        position: 'absolute', 
        top: '45px', 
        right: '65px', 
        width: '82px', 
        height: '82px', 
        borderRadius: '50%', 
        border: '1px solid #d97706', 
        outline: '3px double #b45309',
        outlineOffset: '-4px',
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        background: 'linear-gradient(135deg, #ffffff 0%, #fef3c7 100%)', 
        transform: 'rotate(-5deg)', 
        boxShadow: '0 10px 20px -8px rgba(217, 119, 6, 0.2)',
        zIndex: 10
      }}>
        <div style={{ fontSize: '7.5px', fontWeight: '800', color: '#78350f', textAlign: 'center', lineHeight: '1.3', letterSpacing: '0.5px' }}>
          SUPREME<br/>
          <span style={{ fontSize: '10px', color: '#b45309', fontWeight: '900' }}>★ ENDORSED ★</span><br/>
          CREDENTIAL
        </div>
      </div>

      {/* 🖋️ CLEAN HEADER TITLE (NO LOGO BLOCK) */}
      <div style={{ marginBottom: '40px', paddingRight: '110px', position: 'relative', zIndex: 10 }}>
        <div style={{ fontSize: '14px', fontWeight: '800', color: '#1e3a8a', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '10px' }}>
          {company}
        </div>
        <h1 style={{ 
          margin: 0, 
          fontSize: '36px', 
          fontWeight: '800', 
          fontFamily: "'Cinzel', serif", 
          letterSpacing: '-0.01em', 
          color: '#0f172a', 
          lineHeight: '1.15' 
        }}>
          LETTER OF<br />RECOMMENDATION
        </h1>
      </div>

      {/* 📊 Metadata Strip */}
      <div style={{ 
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px 18px', 
        marginBottom: '30px', 
        fontSize: '12px', 
        background: 'linear-gradient(90deg, #f8fafc 0%, #f1f5f9 100%)',
        borderRadius: '6px',
        borderLeft: '4px solid #1e3a8a',
        boxShadow: '0 2px 5px rgba(0,0,0,0.02)',
        position: 'relative',
        zIndex: 10
      }}>
        <div>
          <span style={{ color: '#64748b', fontWeight: '600' }}>DATE:</span> 
          <span style={{ fontWeight: '700', marginLeft: '6px', color: '#1e293b' }}>{start}</span>
        </div>
        <div>
          <span style={{ color: '#64748b', fontWeight: '600' }}>DISPATCH ID:</span> 
          <span style={{ fontFamily: 'monospace', fontWeight: '700', marginLeft: '6px', color: '#1e3a8a' }}>LOS-LOR/EXEC-8359</span>
        </div>
      </div>

      {/* 📄 Corporate Body */}
      <div style={{ fontSize: '15px', lineHeight: '1.85', color: '#334155', position: 'relative', zIndex: 10, textAlign: 'justify' }}>
        <p style={{ marginBottom: '22px', fontWeight: '700', color: '#0f172a', letterSpacing: '0.3px' }}>
          TO WHOM IT MAY CONCERN,
        </p>
        
        <p style={{ marginBottom: '20px' }}>
          This board-approved commendation instrument is formally issued to endorse the exceptional structural contributions and engineering leadership of <strong style={{ color: '#0f172a', background: '#f1f5f9', padding: '2px 6px', borderRadius: '3px' }}>{name}</strong> during their locked operational tenure within <strong style={{ color: '#0f172a' }}>{company}</strong> as an elite <strong style={{ color: '#0f172a' }}>{role}</strong>.
        </p>
        
        <p style={{ marginBottom: '20px' }}>
          In their executive alignment, the nominee performed high-scale oversight, mapping architectural specifications, and designing robust system deployments. Their systemic capability to govern production workloads while maintaining standard corporate configurations has been exemplary.
        </p>
        
        <p style={{ marginBottom: '20px' }}>
          Beyond their tech domain specialization, their analytical strategy and command over engineering mechanics position them uniquely to scale operations inside any critical commercial environment. They have consistently sustained peak workspace metrics with complete integrity.
        </p>

        <p style={{ marginBottom: '30px' }}>
          The executive panel provides this professional certification without reservation, confident that their capabilities will optimize structural objectives wherever they are deployed.
        </p>

        {/* ⚖️ Legal Badge Section */}
        <div style={{ 
          background: '#fafafa', 
          border: '1px solid #e2e8f0',
          borderLeft: '4px solid #b45309', 
          padding: '14px 18px', 
          borderRadius: '4px', 
          marginTop: '25px', 
          marginBottom: '40px', 
          fontSize: '12.5px', 
          color: '#475569' 
        }}>
          <strong style={{ color: '#78350f', display: 'block', marginBottom: '4px', fontSize: '11px', letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            ⚖️ Official Corporate Endorsement & Clearance
          </strong>
          This document is generated via verified ledger records for <strong>{company}</strong> and carries full professional validation weights.
        </div>
      </div>

      {/* 🖋️ Signatures */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 10, marginTop: '20px' }}>
        <div>
          <p style={{ margin: '0 0 4px 0', fontSize: '13.5px', color: '#64748b', fontWeight: '500' }}>Sincerely,</p>
          
          <div style={{ 
            fontFamily: "'Great Vibes', cursive", 
            fontSize: '34px', 
            color: '#0f172a', 
            margin: '2px 0 -4px 0',
            transform: 'rotate(-2deg)',
            display: 'block'
          }}>
            {signatory}
          </div>

          <div style={{ fontSize: '14.5px', fontWeight: '700', color: '#0f172a', marginTop: '6px' }}>
            {signatory}
          </div>
          <div style={{ fontSize: '12.5px', color: '#1e3a8a', fontWeight: '700' }}>
            {company}
          </div>
        </div>

        <div style={{ textAlign: 'right', borderTop: '1px dashed #cbd5e1', paddingTop: '8px', minWidth: '180px' }}>
          <span style={{ fontSize: '10px', color: '#94a3b8', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Corporate Seal & Registry
          </span>
        </div>
      </div>

    </div>
  );
}