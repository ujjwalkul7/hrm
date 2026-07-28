// import React from 'react';

// function CompletionCertificatePro({ data, hideWatermark }) {
//   const company = data?.companyName || 'LaunchOS Tech Pvt. Ltd.';
//   const name = data?.fullName || '[Recipient Name]';
//   const role = data?.designation || '[Operational Role]';
//   const effectiveDate = data?.startDate || '[Completion Date]';
//   const ctcValue = data?.ctc || 'N/A';
//   const signatory = data?.signatoryAuthority || 'Human Resources Team';

//   return (
//     <div style={{ 
//       background: '#ffffff', 
//       padding: '55px 50px', 
//       minHeight: '800px', 
//       boxShadow: '0 15px 35px -10px rgba(99, 102, 241, 0.08), 0 0 1px 1px rgba(99, 102, 241, 0.05)', 
//       position: 'relative', 
//       fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', 
//       color: '#334155', 
//       overflow: 'hidden',
//       border: '1px solid #e2e8f0',
//       borderRadius: '8px',
//       boxSizing: 'border-box'
//     }}>
      
//       {/* High-End Modern Tech Accent Line */}
//       <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '6px', background: 'linear-gradient(90deg, #6366f1 0%, #4f46e5 50%, #4338ca 100%)' }}></div>
      
//       {/* Modern Diagonal Clean Watermark */}
//       {!hideWatermark && (
//         <div style={{ 
//           position: 'absolute', 
//           top: '55%', 
//           left: '50%', 
//           transform: 'translate(-50%, -50%) rotate(-25deg)', 
//           fontSize: '44px', 
//           color: '#f8fafc', 
//           fontWeight: '900', 
//           pointerEvents: 'none', 
//           whiteSpace: 'nowrap', 
//           letterSpacing: '8px', 
//           zIndex: 0,
//           opacity: 0.85,
//           border: '3px dashed #f1f5f9',
//           padding: '12px 24px',
//           borderRadius: '8px'
//         }}>
//           VERIFIED COMPLETION PRO
//         </div>
//       )}

//       {/* Modern Grid Header */}
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', position: 'relative', zIndex: 1 }}>
//         <div>
//           <h1 style={{ margin: 0, fontSize: '26px', fontWeight: '800', letterSpacing: '-0.03em', color: '#6366f1' }}>{company}</h1>
//           <p style={{ margin: '4px 0 0', fontSize: '11px', color: '#4f46e5', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px' }}>HONORABLE RECOGNITION ARCHIVE</p>
//         </div>
//         <div style={{ textAlign: 'right', background: 'rgba(99, 102, 241, 0.06)', border: '1px solid rgba(99, 102, 241, 0.15)', padding: '6px 14px', borderRadius: '30px' }}>
//           <span style={{ fontSize: '11px', fontWeight: '700', color: '#6366f1', letterSpacing: '0.5px' }}>✓ CERTIFIED PRO ENGINE</span>
//         </div>
//       </div>

//       {/* Structured Modern Metadata Box */}
//       <div style={{ 
//         display: 'grid', 
//         gridTemplateColumns: '1fr 1fr', 
//         gap: '16px', 
//         background: '#f8fafc', 
//         padding: '14px 18px', 
//         borderRadius: '8px', 
//         marginBottom: '35px', 
//         fontSize: '12.5px', 
//         border: '1px solid #f1f5f9' 
//       }}>
//         <div><span style={{ color: '#64748b', fontWeight: '600' }}>CERTIFICATE HASH:</span> <span style={{ fontFamily: 'monospace', fontWeight: '700', color: '#1e293b', marginLeft: '4px' }}>CERT-LOS-PRO-{Math.floor(1000 + Math.random() * 9000)}</span></div>
//         <div style={{ textAlign: 'right' }}><span style={{ color: '#64748b', fontWeight: '600' }}>RELEASE TIMESTAMP:</span> <strong style={{ color: '#1e293b', marginLeft: '4px' }}>{new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</strong></div>
//       </div>

//       {/* Clean Content Viewport */}
//       <div style={{ position: 'relative', zIndex: 1, fontSize: '15px', lineHeight: '1.8', color: '#475569', textAlign: 'center', padding: '10px 20px' }}>
//         <span style={{ fontSize: '12px', fontWeight: '700', color: '#6366f1', letterSpacing: '3px', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Framework Validation</span>
//         <h2 style={{ fontSize: '28px', color: '#0f172a', margin: '0 0 20px 0', fontWeight: '800', letterSpacing: '-0.02em' }}>CERTIFICATE OF COMPLETION</h2>
        
//         <p style={{ color: '#64748b', fontStyle: 'italic', fontSize: '14px', marginBottom: '20px' }}>This professional layout benchmark is proudly certified to</p>
        
//         <h3 style={{ 
//           fontSize: '26px', 
//           color: '#6366f1', 
//           margin: '0 auto 25px auto', 
//           fontWeight: '800', 
//           borderBottom: '2px dashed #cbd5e1', 
//           display: 'inline-block', 
//           paddingBottom: '6px', 
//           paddingLeft: '24px', 
//           paddingRight: '24px' 
//         }}>{name}</h3>
        
//         <p style={{ maxWidth: '580px', margin: '0 auto 24px auto', color: '#334155', fontSize: '15px' }}>
//           For stellar milestone execution focus and exceptional tactical objective delivery tracked comprehensively during their timeline engagement as an efficient <strong style={{ color: '#0f172a' }}>{role}</strong>. The baseline workspace sprint architecture was successfully finalized and signed off on <strong>{effectiveDate}</strong>.
//         </p>

//         {ctcValue !== 'N/A' && data?.ctc && (
//           /* High-End Parametric Context Card */
//           <div style={{ 
//             background: 'linear-gradient(135deg, #f5f3ff 0%, #eff6ff 100%)', 
//             borderLeft: '4px solid #6366f1', 
//             padding: '14px 20px', 
//             borderRadius: '0 8px 8px 0', 
//             margin: '25px auto', 
//             maxWidth: '480px',
//             textAlign: 'left',
//             boxShadow: '0 4px 12px -5px rgba(99, 102, 241, 0.05)',
//             borderTop: '1px solid rgba(99, 102, 241, 0.05)',
//             borderRight: '1px solid rgba(99, 102, 241, 0.05)',
//             borderBottom: '1px solid rgba(99, 102, 241, 0.05)'
//           }}>
//             <p style={{ margin: 0, fontSize: '13.5px', color: '#4338ca' }}>
//               🎯 Last Appraised Structural Value Component: <strong style={{ fontWeight: '700' }}>{ctcValue}</strong>
//             </p>
//           </div>
//         )}
        
//         <p style={{ fontSize: '14px', color: '#64748b', marginTop: '20px' }}>We deeply appreciate their engineering values and structural contributions to the layout engine.</p>
//       </div>

//       {/* Modern Bottom Sign-off Component */}
//       <div style={{ marginTop: '70px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #f1f5f9', paddingTop: '24px', position: 'relative', zIndex: 1 }}>
//         <div>
//           <div style={{ width: '140px', height: '40px', borderBottom: '2px dashed #cbd5e1', marginBottom: '6px' }}></div>
//           <p style={{ margin: 0, fontSize: '13px', fontWeight: '700', color: '#0f172a' }}>Verification Audit Seal</p>
//           <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>Secure Pipeline Stamp</p>
//         </div>
//         <div style={{ textAlign: 'right' }}>
//           <p style={{ margin: 0, fontSize: '11px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Authorized Validator</p>
//           <p style={{ margin: '4px 0 0', fontSize: '14px', fontWeight: '700', color: '#6366f1' }}>{company}</p>
//           <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#64748b', fontWeight: '500' }}>{signatory}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CompletionCertificatePro;





import React from 'react';

function CompletionCertificatePro({ data, hideWatermark }) {
  // Safe Fallbacks
  const company = data?.companyName || 'LaunchOS Tech Pvt. Ltd.';
  const name = data?.fullName || 'Recipient Name';
  const role = data?.designation || 'Operational Role';
  const effectiveDate = data?.startDate || 'Completion Date';
  const ctcValue = data?.ctc || 'N/A';
  const signatory = data?.signatoryAuthority || 'Human Resources Team';

  return (
    <div style={{
      background: '#ffffff',
      width: '100%',
      maxWidth: '900px',
      margin: '0 auto',
      minHeight: '640px',
      position: 'relative',
      fontFamily: "'Montserrat', 'Poppins', 'Segoe UI', sans-serif",
      color: '#1e293b',
      overflow: 'hidden',
      boxSizing: 'border-box',
      border: '1px solid #e2e8f0',
      boxShadow: '0 20px 40px rgba(99, 102, 241, 0.08)',
      padding: '45px 60px'
    }}>
      {/* Google Fonts Import */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:wght@400;500;600;700;800&display=swap');
      `}</style>

      {/* 🎨 GEOMETRIC INDIGO FRAME ACCENTS (Non-blocking layout) */}
      {/* Top Left Frame Bar */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '180px',
        height: '18px',
        background: '#4f46e5',
        zIndex: 1
      }}></div>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '18px',
        height: '220px',
        background: '#4f46e5',
        zIndex: 1
      }}></div>

      {/* Top Right Triangle Cut Accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '150px',
        height: '150px',
        background: '#4338ca',
        clipPath: 'polygon(0 0, 100% 0, 100% 100%)',
        zIndex: 1
      }}></div>

      {/* Bottom Left Triangular Accent */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '170px',
        height: '130px',
        background: '#3730a3',
        clipPath: 'polygon(0 100%, 100% 100%, 0 0)',
        zIndex: 2
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '140px',
        height: '190px',
        background: '#e0e7ff',
        clipPath: 'polygon(0 100%, 100% 100%, 0 0)',
        zIndex: 1
      }}></div>

      {/* Bottom Right L-Bar Accent */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: '230px',
        height: '20px',
        background: '#4f46e5',
        zIndex: 1
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: '20px',
        height: '170px',
        background: '#4f46e5',
        zIndex: 1
      }}></div>

      {/* 💮 WATERMARK */}
      {!hideWatermark && (
        <div style={{
          position: 'absolute',
          top: '52%',
          left: '50%',
          transform: 'translate(-50%, -50%) rotate(-25deg)',
          fontSize: '32px',
          color: 'rgba(79, 70, 229, 0.04)',
          fontWeight: '900',
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
          letterSpacing: '8px',
          border: '4px double rgba(79, 70, 229, 0.08)',
          padding: '16px 32px',
          zIndex: 0
        }}>
          VERIFIED COMPLETION PRO
        </div>
      )}

      {/* MAIN CONTENT WRAPPER */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', marginTop: '5px' }}>
        
        {/* LOGO & COMPANY NAME */}
        <div style={{ marginBottom: '16px' }}>
          <div style={{ 
            fontSize: '25px', 
            fontWeight: '800', 
            color: '#4f46e5', 
            letterSpacing: '0.5px' 
          }}>
            {company}
          </div>
        </div>

        {/* MAIN CERTIFICATE TITLE */}
        <h1 style={{
          fontSize: '42px',
          fontWeight: '800',
          color: '#4f46e5',
          letterSpacing: '4px',
          margin: '0 0 8px 0',
          textTransform: 'uppercase'
        }}>
          CERTIFICATE
        </h1>

        {/* SUB-HEADER BANNER */}
        <div style={{
          background: '#4f46e5',
          color: '#ffffff',
          display: 'inline-block',
          padding: '6px 40px',
          fontSize: '13.5px',
          fontWeight: '700',
          letterSpacing: '3.5px',
          borderRadius: '2px',
          marginBottom: '24px',
          textTransform: 'uppercase'
        }}>
          OF COMPLETION
        </div>

        {/* RECIPIENT INTRO */}
        <p style={{
          fontSize: '15px',
          color: '#64748b',
          margin: '0 0 8px 0',
          fontWeight: '500'
        }}>
          This certificate is proudly presented to
        </p>

        {/* RECIPIENT NAME (CURSIVE) */}
        <div style={{
          position: 'relative',
          display: 'inline-block',
          marginBottom: '18px'
        }}>
          <div style={{
            fontFamily: "'Great Vibes', 'Brush Script MT', cursive",
            fontSize: '52px',
            color: '#312e81',
            lineHeight: '1.1',
            padding: '0 20px'
          }}>
            {name}
          </div>
          <div style={{
            height: '1.5px',
            background: '#6366f1',
            width: '100%',
            marginTop: '4px'
          }}></div>
        </div>

        {/* DESCRIPTION BODY */}
        <div style={{
          maxWidth: '640px',
          margin: '0 auto 20px auto',
          fontSize: '14px',
          lineHeight: '1.7',
          color: '#475569',
          fontWeight: '400'
        }}>
          For exceptional milestone execution, dedication, and outstanding contribution during their engagement as an efficient <strong style={{ color: '#0f172a' }}>{role}</strong> at <strong style={{ color: '#0f172a' }}>{company}</strong>.
        </div>

        {/* EFFECTIVE DATE / CTC INFO */}
        <div style={{
          fontSize: '14px',
          fontWeight: '600',
          color: '#334155',
          marginBottom: '35px'
        }}>
          Successfully Completed on <span>{effectiveDate}</span>
          {ctcValue !== 'N/A' && data?.ctc && (
            <span style={{ marginLeft: '12px', color: '#4f46e5' }}>• Appraisal Component: <strong>{ctcValue}</strong></span>
          )}
        </div>

        {/* 🏅 FOOTER SECTION (DATE, EMBLEM & SIGNATURE) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 120px 1fr',
          alignItems: 'flex-end',
          maxWidth: '700px',
          margin: '0 auto',
          paddingBottom: '10px'
        }}>
          
          {/* Left: Date */}
          <div style={{ textAlign: 'center' }}>
            <div style={{
              borderBottom: '1.5px solid #64748b',
              width: '130px',
              margin: '0 auto 8px auto'
            }}></div>
            <div style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>
              {effectiveDate}
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>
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
              left: '40px',
              width: '12px',
              height: '28px',
              background: '#fbbf24',
              transform: 'rotate(18deg)',
              borderRadius: '0 0 2px 2px',
              zIndex: 1
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '-20px',
              right: '40px',
              width: '12px',
              height: '28px',
              background: '#d97706',
              transform: 'rotate(-18deg)',
              borderRadius: '0 0 2px 2px',
              zIndex: 1
            }}></div>

            {/* Badge Circle */}
            <div style={{
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #fef08a 0%, #f59e0b 100%)',
              border: '2.5px solid #b45309',
              boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 2
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: '1px dashed #78350f',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#78350f',
                fontSize: '16px'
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
              color: '#312e81',
              marginBottom: '-6px'
            }}>
              {signatory}
            </div>
            <div style={{
              borderBottom: '1.5px solid #64748b',
              width: '140px',
              margin: '0 auto 8px auto'
            }}></div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#1e293b' }}>
              {signatory}
            </div>
            <div style={{ fontSize: '11px', color: '#64748b' }}>
              Authorized Signatory
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default CompletionCertificatePro;