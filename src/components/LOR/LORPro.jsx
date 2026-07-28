// import React from 'react';

// function LORPro({ data, hideWatermark }) {
//   const company = data?.companyName || 'LaunchOS Tech Pvt. Ltd.';
//   const name = data?.fullName || '[Recipient Name]';
//   const role = data?.designation || '[Role/Designation]';
//   const effectiveDate = data?.startDate || '[Tenure Date]';
//   const signatory = data?.signatoryAuthority || 'Human Resources Team';

//   return (
//     <div style={{ 
//       background: '#ffffff', 
//       padding: '55px 50px', 
//       minHeight: '800px', 
//       boxShadow: '0 15px 35px -10px rgba(236, 72, 153, 0.08), 0 0 1px 1px rgba(236, 72, 153, 0.05)', 
//       position: 'relative', 
//       fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', 
//       color: '#334155', 
//       overflow: 'hidden',
//       border: '1px solid #e2e8f0',
//       borderRadius: '8px',
//       boxSizing: 'border-box'
//     }}>
      
//       {/* Modern High-End Pink Gradient Accent Line */}
//       <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '6px', background: 'linear-gradient(90deg, #ec4899 0%, #f43f5e 50%, #be185d 100%)' }}></div>
      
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
//           ENDORSEMENT PRO MATRIX
//         </div>
//       )}

//       {/* Modern Grid Header */}
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', position: 'relative', zIndex: 1 }}>
//         <div>
//           <h1 style={{ margin: 0, fontSize: '26px', fontWeight: '800', letterSpacing: '-0.03em', color: '#ec4899' }}>{company}</h1>
//           <p style={{ margin: '4px 0 0', fontSize: '11px', color: '#be185d', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Talent Evaluation Division</p>
//         </div>
//         <div style={{ textAlign: 'right', background: 'rgba(236, 72, 153, 0.06)', border: '1px solid rgba(236, 72, 153, 0.15)', padding: '6px 14px', borderRadius: '30px' }}>
//           <span style={{ fontSize: '11px', fontWeight: '700', color: '#ec4899', letterSpacing: '0.5px' }}>✓ GROWTH PRO STATUS</span>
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
//         <div><span style={{ color: '#64748b', fontWeight: '600' }}>RECOMMENDATION REF:</span> <span style={{ fontFamily: 'monospace', fontWeight: '700', color: '#1e293b', marginLeft: '4px' }}>LOS-LOR/PRO/{Math.floor(10000 + Math.random() * 90000)}</span></div>
//         <div style={{ textAlign: 'right' }}><span style={{ color: '#64748b', fontWeight: '600' }}>DATE OF ISSUANCE:</span> <strong style={{ color: '#1e293b', marginLeft: '4px' }}>{effectiveDate}</strong></div>
//       </div>

//       {/* Clean, Elite Corporate Content */}
//       <div style={{ position: 'relative', zIndex: 1, fontSize: '15px', lineHeight: '1.8', color: '#475569', textAlign: 'justify' }}>
//         <h3 style={{ fontSize: '15px', color: '#0f172a', margin: '0 0 25px 0', textTransform: 'uppercase', fontWeight: '800', letterSpacing: '0.5px', textAlign: 'left' }}>TO WHOMSOEVER IT MAY CONCERN</h3>
        
//         <p style={{ marginBottom: '16px' }}>
//           I am writing this to highly recommend <strong style={{ color: '#0f172a' }}>{name}</strong> for any prospective professional alignments or strategic roles that leverage their engineering and functional domain skillset.
//         </p>
        
//         <p style={{ marginBottom: '16px' }}>
//           During their formal tenure engaging with our product vectors as a designated <strong>{role}</strong>, they demonstrated a profound degree of execution focus, technical problem-solving capabilities, and seamless cross-functional team collaboration.
//         </p>
        
//         <p style={{ marginBottom: '24px' }}>
//           Their technical performance curves remained consistently high, actively automating system configurations and accelerating internal production timeline deliveries. Beyond their immediate core sprints, their analytical reasoning makes them a massive structural asset to any engineering workflow environment.
//         </p>

//         {/* Highlight Highlight Callout Box */}
//         <div style={{ 
//           background: 'linear-gradient(135deg, #fdf2f8 0%, #fff5f5 100%)', 
//           borderLeft: '4px solid #ec4899', 
//           padding: '18px 20px', 
//           borderRadius: '0 8px 8px 0', 
//           margin: '25px 0', 
//           boxShadow: '0 4px 12px -5px rgba(236, 72, 153, 0.05)',
//           borderTop: '1px solid rgba(236, 72, 153, 0.05)',
//           borderRight: '1px solid rgba(236, 72, 153, 0.05)',
//           borderBottom: '1px solid rgba(236, 72, 153, 0.05)'
//         }}>
//           <h4 style={{ margin: '0 0 4px 0', color: '#be185d', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
//             🌟 Core Performance Summary
//           </h4>
//           <p style={{ margin: 0, fontSize: '13.5px', color: '#475569', lineHeight: '1.6' }}>
//             Demonstrated exceptional architecture mapping values, outstanding workspace discipline frameworks, and continuous initiative-driven ownership benchmarks.
//           </p>
//         </div>

//         <p style={{ marginBottom: '16px' }}>We absolute-endorse their core values, workspace ethics, and wish them tremendous success in all future innovative paradigms.</p>
//       </div>

//       {/* Modern Bottom Sign-off Component */}
//       <div style={{ marginTop: '70px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #f1f5f9', paddingTop: '24px', position: 'relative', zIndex: 1 }}>
//         <div>
//           <div style={{ width: '140px', height: '40px', borderBottom: '2px dashed #cbd5e1', marginBottom: '6px' }}></div>
//           <p style={{ margin: 0, fontSize: '13px', fontWeight: '700', color: '#0f172a' }}>Endorsing Signature</p>
//           <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>Verification Node</p>
//         </div>
//         <div style={{ textAlign: 'right' }}>
//           <p style={{ margin: 0, fontSize: '11px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Issued Authority Endorsement</p>
//           <p style={{ margin: '4px 0 0', fontSize: '14px', fontWeight: '700', color: '#ec4899' }}>{company}</p>
//           <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#64748b', fontWeight: '500' }}>{signatory}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default LORPro;



import React from 'react';

function LORPro({ data, hideWatermark }) {
  // Safe Fallbacks (Dynamic Props Intact)
  const company = data?.companyName || 'LaunchOS Tech Pvt. Ltd.';
  const name = data?.fullName || '[Recipient Name]';
  const role = data?.designation || '[Role/Designation]';
  const effectiveDate = data?.startDate || '[Tenure Date]';
  const signatory = data?.signatoryAuthority || 'Human Resources Team';

  return (
    <div style={{ 
      background: '#ffffff', 
      padding: '65px 70px', 
      minHeight: '950px', 
      maxWidth: '850px',
      margin: '0 auto',
      boxShadow: '0 20px 50px -15px rgba(157, 23, 77, 0.08), 0 0 1px 1px rgba(157, 23, 77, 0.04)', 
      position: 'relative', 
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", 
      color: '#334155', 
      overflow: 'hidden',
      border: '1px solid #e2e8f0',
      boxSizing: 'border-box'
    }}>
      {/* Font imports for sleek typography and cursive signature */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Great+Vibes&family=Inter:wght@400;500;600;700;800&display=swap');
      `}</style>
      
      {/* 🌸 Sleek Professional Top Accent Line */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '5px', background: 'linear-gradient(90deg, #9d174d 0%, #be185d 50%, #e11d48 100%)' }}></div>
      
      {/* Inner Thin Formal Frame */}
      <div style={{ position: 'absolute', top: '14px', left: '14px', right: '14px', bottom: '14px', border: '1px solid #fbcfe8', pointerEvents: 'none', zIndex: 5, opacity: 0.6 }}></div>

      {/* Modern Wave Vector Decorative Line at Bottom */}
      <svg 
        style={{ position: 'absolute', bottom: 0, left: 0, width: '320px', height: '130px', pointerEvents: 'none', opacity: 0.18 }} 
        viewBox="0 0 320 130" 
        fill="none"
      >
        <path d="M-20 130 C 90 130, 160 70, 320 130" stroke="#be185d" strokeWidth="1.5" />
        <path d="M-20 130 C 110 110, 180 30, 320 130" stroke="#9d174d" strokeWidth="1" />
      </svg>

      {/* 💮 Formal Watermark */}
      {!hideWatermark && (
        <div style={{ 
          position: 'absolute', 
          top: '52%', 
          left: '50%', 
          transform: 'translate(-50%, -50%) rotate(-25deg)', 
          fontSize: '36px', 
          color: 'rgba(157, 23, 77, 0.035)', 
          fontWeight: '900', 
          pointerEvents: 'none', 
          whiteSpace: 'nowrap', 
          letterSpacing: '10px', 
          border: '2px solid rgba(157, 23, 77, 0.08)',
          padding: '18px 36px',
          borderRadius: '2px',
          zIndex: 0
        }}>
          GROWTH PRO ADVOCACY
        </div>
      )}

      {/* 🏛️ FORMAL HEADER BLOCK */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '35px', position: 'relative', zIndex: 10 }}>
        <div>
          <div style={{ fontSize: '13px', fontWeight: '800', color: '#9d174d', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '8px' }}>
            {company}
          </div>
          <h1 style={{ 
            margin: 0, 
            fontSize: '32px', 
            fontWeight: '800', 
            fontFamily: "'Cinzel', serif", 
            letterSpacing: '-0.01em', 
            color: '#0f172a', 
            lineHeight: '1.15' 
          }}>
            LETTER OF<br />RECOMMENDATION
          </h1>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ 
            display: 'inline-block',
            background: '#fff1f2', 
            border: '1px solid #fecdd3', 
            padding: '6px 14px', 
            borderRadius: '4px',
            fontSize: '11px', 
            fontWeight: '700', 
            color: '#9d174d', 
            letterSpacing: '0.8px',
            textTransform: 'uppercase'
          }}>
            ✓ Growth Pro Status
          </div>
          <p style={{ margin: '6px 0 0', fontSize: '11px', color: '#64748b', fontWeight: '600' }}>Talent Evaluation Division</p>
        </div>
      </div>

      {/* 📊 Structured Formal Metadata Box */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        background: '#fff5f8', 
        padding: '12px 18px', 
        borderRadius: '4px', 
        marginBottom: '32px', 
        fontSize: '12px', 
        borderLeft: '4px solid #be185d',
        borderTop: '1px solid #ffe4e6',
        borderRight: '1px solid #ffe4e6',
        borderBottom: '1px solid #ffe4e6',
        position: 'relative',
        zIndex: 10 
      }}>
        <div>
          <span style={{ color: '#831843', fontWeight: '600' }}>RECOMMENDATION REF:</span> 
          <span style={{ fontFamily: 'monospace', fontWeight: '700', color: '#9d174d', marginLeft: '6px' }}>LOS-LOR/PRO-{Math.floor(10000 + Math.random() * 90000)}</span>
        </div>
        <div>
          <span style={{ color: '#831843', fontWeight: '600' }}>DATE OF ISSUANCE:</span> 
          <strong style={{ color: '#0f172a', marginLeft: '6px' }}>{effectiveDate}</strong>
        </div>
      </div>

      {/* 📄 Clean Corporate Content */}
      <div style={{ position: 'relative', zIndex: 10, fontSize: '14.5px', lineHeight: '1.85', color: '#334155', textAlign: 'justify' }}>
        <p style={{ marginBottom: '22px', fontWeight: '700', color: '#0f172a', letterSpacing: '0.3px' }}>
          TO WHOM IT MAY CONCERN,
        </p>
        
        <p style={{ marginBottom: '18px' }}>
          I am writing this to highly recommend <strong style={{ color: '#0f172a', background: '#fff1f2', padding: '2px 6px', borderRadius: '3px', border: '1px solid #ffe4e6' }}>{name}</strong> for any prospective professional alignments or strategic roles that leverage their engineering and functional domain skillset.
        </p>
        
        <p style={{ marginBottom: '18px' }}>
          During their formal tenure engaging with our product vectors as a designated <strong style={{ color: '#0f172a' }}>{role}</strong>, they demonstrated a profound degree of execution focus, technical problem-solving capabilities, and seamless cross-functional team collaboration.
        </p>
        
        <p style={{ marginBottom: '22px' }}>
          Their technical performance curves remained consistently high, actively automating system configurations and accelerating internal production timeline deliveries. Beyond their immediate core sprints, their analytical reasoning makes them a massive structural asset to any engineering workflow environment.
        </p>

        {/* 🌟 Performance Summary Callout Box */}
        <div style={{ 
          background: 'linear-gradient(135deg, #ffffff 0%, #fff5f8 100%)', 
          borderLeft: '3px solid #be185d', 
          padding: '14px 18px', 
          borderRadius: '0 4px 4px 0', 
          margin: '22px 0', 
          borderTop: '1px solid #ffe4e6',
          borderRight: '1px solid #ffe4e6',
          borderBottom: '1px solid #ffe4e6'
        }}>
          <h3 style={{ margin: '0 0 4px 0', color: '#9d174d', fontSize: '11.5px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
            🌟 Core Performance Summary
          </h3>
          <p style={{ margin: 0, fontSize: '13px', color: '#475569', lineHeight: '1.6' }}>
            Demonstrated exceptional architecture mapping values, outstanding workspace discipline frameworks, and continuous initiative-driven ownership benchmarks.
          </p>
        </div>

        <p style={{ marginBottom: '20px' }}>
          We absolutely endorse their core values, workspace ethics, and wish them tremendous success in all future innovative paradigms.
        </p>
      </div>

      {/* 🖋️ Modern Bottom Sign-off Component */}
      <div style={{ marginTop: '45px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 10 }}>
        <div>
          <p style={{ margin: '0 0 4px 0', fontSize: '13px', color: '#64748b', fontWeight: '500' }}>Sincerely,</p>
          
          {/* Cursive Signature */}
          <div style={{ 
            fontFamily: "'Great Vibes', cursive", 
            fontSize: '32px', 
            color: '#0f172a', 
            margin: '2px 0 -4px 0',
            transform: 'rotate(-2deg)',
            display: 'block'
          }}>
            {signatory}
          </div>

          <p style={{ margin: '6px 0 0', fontSize: '14px', fontWeight: '700', color: '#0f172a' }}>{signatory}</p>
          <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#9d174d', fontWeight: '700' }}>{company}</p>
        </div>
        
        <div style={{ textAlign: 'right', borderTop: '1px dashed #cbd5e1', paddingTop: '8px', minWidth: '160px' }}>
          <p style={{ margin: 0, fontSize: '10px', color: '#94a3b8', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
            Official Pro Registry
          </p>
        </div>
      </div>
    </div>
  );
}

export default LORPro;