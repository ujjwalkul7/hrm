// import React from 'react';

// export default function CompletionCertificateEnterprise({ data, hideWatermark }) {
//   // Safe Fallbacks to prevent rendering empty fields
//   const company = data?.companyName || "LaunchOS Corporation";
//   const name = data?.fullName || "[Recipient Name]";
//   const role = data?.designation || "[Operational Role]";
//   const start = data?.startDate || "[Onboarding Date]";
//   const end = data?.endDate || "[Completion Date]";
//   const signatory = data?.signatoryAuthority || "Corporate Governance & Board of Trustees";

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
      
//       {/* Top Premium Color Bar (Deep Emerald Crest) */}
//       <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '10px', background: 'linear-gradient(90deg, #064e3b 0%, #047857 50%, #10b981 100%)' }}></div>

//       {/* 💮 Premium Security Watermark */}
//       {!hideWatermark && (
//         <div style={{ 
//           position: 'absolute', 
//           top: '52%', 
//           left: '50%', 
//           transform: 'translate(-50%, -50%) rotate(-28deg)', 
//           fontSize: '48px', 
//           color: 'rgba(240, 253, 250, 0.7)', 
//           fontWeight: '900', 
//           pointerEvents: 'none', 
//           whiteSpace: 'nowrap', 
//           letterSpacing: '12px', 
//           border: '4px double rgba(204, 251, 241, 0.8)', 
//           padding: '24px 40px', 
//           borderRadius: '2px', 
//           zIndex: 0,
//           boxShadow: '0 0 0 12px rgba(240, 253, 250, 0.4)'
//         }}>
//           VALIDATED ATTESTATION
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
//         align: 'center', 
//         background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)', 
//         transform: 'rotate(4deg)', 
//         boxShadow: '0 8px 20px -6px rgba(217, 119, 6, 0.15)',
//         alignItems: 'center'
//       }}>
//         <div style={{ fontSize: '8px', fontWeight: '800', color: '#78350f', textAlign: 'center', lineHeight: '1.3', letterSpacing: '0.5px' }}>
//           ARCHIVE<br/>
//           <span style={{ fontSize: '11px', color: '#b45309' }}>★ GRANTED ★</span><br/>
//           SECURITY
//         </div>
//       </div>

//       {/* 🖋️ Header Structural Alignment */}
//       <div style={{ marginBottom: '50px', borderBottom: '4px double #064e3b', paddingBottom: '20px', paddingRight: '110px' }}>
//         <h1 style={{ margin: 0, fontSize: '32px', fontWeight: '700', letterSpacing: '-0.02em', color: '#0f172a', lineHeight: '1.1' }}>{company}</h1>
//         <p style={{ margin: '8px 0 0', fontSize: '11px', color: '#047857', fontWeight: '700', letterSpacing: '3px', textTransform: 'uppercase' }}>CERTIFICATE OF CORPORATE SERVICE COMPLETION</p>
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
//           <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>RECORD INDEX:</span> <span style={{ fontFamily: 'monospace', fontWeight: '700', marginLeft: '6px' }}>LOS-ENT/CERT/REG_{Math.floor(10000 + Math.random() * 90000)}</span></div>
//           <div><span style={{ color: '#64748b', fontWeight: '600' }}>TENURE FRAMEWORK:</span> <span style={{ fontWeight: '700', marginLeft: '6px', color: '#334155' }}>{start} to {end}</span></div>
//         </div>
//         <div style={{ textAlign: 'right' }}>
//           <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>VERIFICATION:</span> <span style={{ fontWeight: '700', color: '#047857', marginLeft: '6px' }}>SECURE & ARCHIVED</span></div>
//           <div><span style={{ color: '#64748b', fontWeight: '600' }}>REGULATORY CLASS:</span> <span style={{ fontWeight: '700', color: '#334155', marginLeft: '6px' }}>GOVERNANCE LEVEL ALPHA</span></div>
//         </div>
//       </div>

//       {/* 📄 Elegant Corporate Body Mechanics */}
//       <div style={{ fontSize: '15.5px', lineHeight: '1.9', textAlign: 'justify', position: 'relative', zIndex: 1, padding: '0 4px' }}>
//         <p style={{ marginBottom: '30px', textAlign: 'center', fontSize: '22px', fontWeight: '700', color: '#0f172a', letterSpacing: '1px' }}>
//           DOCUMENT OF FORMAL RELEASE
//         </p>
        
//         <p style={{ marginBottom: '20px', textIndent: '30px' }}>This corporate instrument serves to verify that <strong>{name}</strong> has successfully finalized and concluded their operational milestones within the executive ecosystem at <strong>{company}</strong>. The contract nominee was officially instated to perform duties under the high-end designation of <strong>{role}</strong>.</p>
        
//         <p style={{ marginBottom: '20px', textIndent: '30px' }}>Throughout their verified timeline engagement, the nominee demonstrated absolute systemic focus, resolving complex architectural pipeline goals, and satisfying enterprise engineering metrics. Their operational behavior has conformed completely to the internal corporate compliance structures of the organization.</p>
        
//         <p style={{ marginBottom: '35px' }}>We validate their comprehensive handovers, system migrations, and clearance actions. All structural data mappings under their custody have been seamlessly restored to corporate servers.</p>

//         {/* ⚖️ Enterprise Legal Inset Block */}
//         <div style={{ 
//           background: 'linear-gradient(180deg, #fafafa 0%, #f8fafc 100%)', 
//           borderLeft: '4px solid #047857', 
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
//           <strong style={{ color: '#064e3b', display: 'block', marginBottom: '8px', fontStyle: 'normal', fontSize: '11.5px', letterSpacing: '1px', fontWeight: '800' }}>⚖️ INTERNAL CODE REGULATION 88-F (LIQUIDATION):</strong>
//           The issuing authority attests that all operational assets, non-compete clauses, and trade secrets remain strictly bound under international non-disclosure mandates post-separation. No parameters or proprietary blueprints may be cloned, exposed, or redeployed within parallel industrial frameworks.
//         </div>
//       </div>

//       {/* 🖋️ Footer Signature Block */}
//       <div style={{ marginTop: '100px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', padding: '0 10px' }}>
//         <div>
//           <div style={{ borderBottom: '1px solid #64748b', height: '45px', width: '85%' }}></div>
//           <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#475569', letterSpacing: '0.3px' }}>Audit Officer Clearance</p>
//           <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>System Ledger Sync</p>
//         </div>
//         <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
//           <div style={{ borderBottom: '1px solid #047857', height: '45px', width: '85%' }}></div>
//           <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#047857', letterSpacing: '0.3px' }}>On Behalf of {company}</p>
//           <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#64748b', fontWeight: '600' }}>{signatory}</p>
//         </div>
//       </div>

//     </div>
//   );
// }







import React from 'react';

export default function CompletionCertificateEnterprise({ data, hideWatermark }) {
  // Safe Fallbacks
  const company = data?.companyName || "LaunchOS Corporation";
  const name = data?.fullName || "Recipient Name";
  const role = data?.designation || "Operational Role";
  const start = data?.startDate || "Onboarding Date";
  const end = data?.endDate || "Completion Date";
  const signatory = data?.signatoryAuthority || "Co-Founder";

  return (
    <div style={{
      background: '#ffffff',
      width: '100%',
      maxWidth: '900px',
      margin: '0 auto',
      minHeight: '650px',
      position: 'relative',
      fontFamily: "'Montserrat', 'Poppins', 'Segoe UI', sans-serif",
      color: '#2d232e',
      overflow: 'hidden',
      boxSizing: 'border-box',
      border: '1px solid #e2e8f0',
      boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
      padding: '45px 60px'
    }}>
      {/* Google Fonts Import */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:wght@400;500;600;700;800&display=swap');
      `}</style>

      {/* 🎨 GEOMETRIC PLUM FRAME ACCENTS (Adjusted so top text is never overlapped) */}
      {/* Top Left Frame Bar */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '180px',
        height: '18px',
        background: '#4a2838',
        zIndex: 1
      }}></div>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '18px',
        height: '220px',
        background: '#4a2838',
        zIndex: 1
      }}></div>

      {/* Top Right Triangle Cut Accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '160px',
        height: '160px',
        background: '#4a2838',
        clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
        zIndex: 1
      }}></div>

      {/* Bottom Left Triangular Multi-layer Accent */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '180px',
        height: '140px',
        background: '#321924',
        clipPath: 'polygon(0 100%, 100% 100%, 0 0)',
        zIndex: 2
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '150px',
        height: '210px',
        background: '#e9ecef',
        clipPath: 'polygon(0 100%, 100% 100%, 0 0)',
        zIndex: 1
      }}></div>

      {/* Bottom Right L-Bar Accent */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: '240px',
        height: '22px',
        background: '#4a2838',
        zIndex: 1
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: '22px',
        height: '180px',
        background: '#4a2838',
        zIndex: 1
      }}></div>

      {/* 💮 WATERMARK */}
      {!hideWatermark && (
        <div style={{
          position: 'absolute',
          top: '52%',
          left: '50%',
          transform: 'translate(-50%, -50%) rotate(-25deg)',
          fontSize: '34px',
          color: 'rgba(74, 40, 56, 0.04)',
          fontWeight: '900',
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
          letterSpacing: '8px',
          border: '4px double rgba(74, 40, 56, 0.08)',
          padding: '16px 32px',
          zIndex: 0
        }}>
          OFFICIAL ATTESTATION
        </div>
      )}

      {/* MAIN CONTENT WRAPPER */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', marginTop: '5px' }}>
        
        {/* LOGO & COMPANY NAME */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ 
            fontSize: '26px', 
            fontWeight: '800', 
            color: '#4a2838', 
            letterSpacing: '0.5px' 
          }}>
            {company}
          </div>
        </div>

        {/* MAIN CERTIFICATE TITLE */}
        <h1 style={{
          fontSize: '44px',
          fontWeight: '800',
          color: '#4a2838',
          letterSpacing: '4px',
          margin: '0 0 8px 0',
          textTransform: 'uppercase'
        }}>
          CERTIFICATE
        </h1>

        {/* SUB-HEADER BANNER */}
        <div style={{
          background: '#4a2838',
          color: '#ffffff',
          display: 'inline-block',
          padding: '6px 45px',
          fontSize: '14px',
          fontWeight: '700',
          letterSpacing: '4px',
          borderRadius: '2px',
          marginBottom: '26px',
          textTransform: 'uppercase'
        }}>
          OF COMPLETION
        </div>

        {/* RECIPIENT INTRO */}
        <p style={{
          fontSize: '15px',
          color: '#4b5563',
          margin: '0 0 8px 0',
          fontWeight: '500'
        }}>
          This certificate is proudly awarded to
        </p>

        {/* RECIPIENT NAME (CURSIVE) */}
        <div style={{
          position: 'relative',
          display: 'inline-block',
          marginBottom: '20px'
        }}>
          <div style={{
            fontFamily: "'Great Vibes', 'Brush Script MT', cursive",
            fontSize: '54px',
            color: '#1a1016',
            lineHeight: '1.1',
            padding: '0 20px'
          }}>
            {name}
          </div>
          <div style={{
            height: '1.5px',
            background: '#2d232e',
            width: '100%',
            marginTop: '4px'
          }}></div>
        </div>

        {/* DESCRIPTION BODY */}
        <div style={{
          maxWidth: '660px',
          margin: '0 auto 22px auto',
          fontSize: '14px',
          lineHeight: '1.7',
          color: '#374151',
          fontWeight: '400'
        }}>
          has successfully completed their service tenure as <strong>{role}</strong> at <strong>{company}</strong>.
          During this period, they contributed to enterprise architectural operations, system coordination, core deliverables, and supported cross-functional team initiatives with distinction.
        </div>

        {/* TENURE DATES */}
        <div style={{
          fontSize: '14px',
          fontWeight: '600',
          color: '#1f2937',
          marginBottom: '40px'
        }}>
          Conducted from <span>{start}</span> to <span>{end}</span>
        </div>

        {/* 🏅 FOOTER SECTION (DATE, EMBLEM & SIGNATURE) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 120px 1fr',
          alignItems: 'flex-end',
          maxWidth: '720px',
          margin: '0 auto',
          paddingBottom: '10px'
        }}>
          
          {/* Left: Date */}
          <div style={{ textAlign: 'center' }}>
            <div style={{
              borderBottom: '1.5px solid #374151',
              width: '130px',
              margin: '0 auto 8px auto'
            }}></div>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#374151' }}>
              {end}
            </div>
            <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '2px' }}>
              Date of Issue
            </div>
          </div>

          {/* Center: Gold Award Emblem */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative'
          }}>
            {/* Ribbons */}
            <div style={{
              position: 'absolute',
              bottom: '-20px',
              left: '38px',
              width: '13px',
              height: '30px',
              background: '#fbbf24',
              transform: 'rotate(20deg)',
              borderRadius: '0 0 2px 2px',
              zIndex: 1
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '-20px',
              right: '38px',
              width: '13px',
              height: '30px',
              background: '#d97706',
              transform: 'rotate(-20deg)',
              borderRadius: '0 0 2px 2px',
              zIndex: 1
            }}></div>

            {/* Gold Badge Circle */}
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #fef08a 0%, #f59e0b 100%)',
              border: '3px solid #b45309',
              boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 2
            }}>
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                border: '1px dashed #78350f',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#78350f',
                fontSize: '18px'
              }}>
                ★
              </div>
            </div>
          </div>

          {/* Right: Signature */}
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: '22px',
              color: '#1f2937',
              marginBottom: '-6px'
            }}>
              {signatory}
            </div>
            <div style={{
              borderBottom: '1.5px solid #374151',
              width: '150px',
              margin: '0 auto 8px auto'
            }}></div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#1f2937' }}>
              {signatory}
            </div>
            <div style={{ fontSize: '11px', color: '#6b7280', fontStyle: 'italic' }}>
              Authorized Signatory
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}