import React from 'react';

export default function RelievingEnterprise({ data, hideWatermark }) {
  const company = data?.companyName || "LaunchOS Corporation";
  const name = data?.fullName || "[Employee Name]";
  const role = data?.designation || "[Designation]";
  const end = data?.endDate || "[Last Working Date]";
  const signatory = data?.signatoryAuthority || "Corporate Operations & Separation Cell";

  return (
    <div style={{ 
      background: '#ffffff', 
      padding: '75px 65px', 
      minHeight: '920px', 
      boxShadow: '0 25px 60px -15px rgba(15, 23, 42, 0.12), 0 0 1px 1px rgba(15, 23, 42, 0.05)', 
      position: 'relative', 
      fontFamily: '"Times New Roman", Times, Georgia, serif', 
      color: '#1e293b', 
      overflow: 'hidden', 
      border: '1px solid #e11d48',
      borderRadius: '4px',
      boxSizing: 'border-box'
    }}>
      
      {/* 🏛️ Frame Insets */}
      <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', bottom: '12px', border: '1px solid #ffe4e6', pointerEvents: 'none', zIndex: 5 }}></div>
      <div style={{ position: 'absolute', top: '16px', left: '16px', right: '16px', bottom: '16px', border: '1px solid #fff1f2', pointerEvents: 'none', zIndex: 5 }}></div>
      
      {/* Top Bar (Rose Red Crest) */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '10px', background: 'linear-gradient(90deg, #881337 0%, #e11d48 50%, #f43f5e 100%)' }}></div>

      {/* 💮 Watermark */}
      {!hideWatermark && (
        <div style={{ 
          position: 'absolute', 
          top: '52%', 
          left: '50%', 
          transform: 'translate(-50%, -50%) rotate(-28deg)', 
          fontSize: '52px', 
          color: 'rgba(255, 241, 242, 0.65)', 
          fontWeight: '900', 
          pointerEvents: 'none', 
          whiteSpace: 'nowrap', 
          letterSpacing: '14px', 
          border: '4px double rgba(254, 205, 211, 0.7)', 
          padding: '24px 40px', 
          borderRadius: '2px', 
          zIndex: 0
        }}>
          DECONSTRUCTED SEPARATION
        </div>
      )}

      {/* 🏅 Medal */}
      <div style={{ 
        position: 'absolute', 
        top: '45px', 
        right: '65px', 
        width: '85px', 
        height: '85px', 
        borderRadius: '50%', 
        border: '1px solid #e11d48', 
        outline: '3px double #881337',
        outlineOffset: '-5px',
        display: 'flex', 
        justify: 'center', 
        alignItems: 'center', 
        background: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)', 
        transform: 'rotate(-6deg)', 
        boxShadow: '0 8px 20px -6px rgba(225, 29, 72, 0.15)'
      }}>
        <div style={{ fontSize: '8px', fontWeight: '800', color: '#881337', textAlign: 'center', lineHeight: '1.3', letterSpacing: '0.5px' }}>
          EXIT<br/>
          <span style={{ fontSize: '11px', color: '#e11d48' }}>★ FULLY CLEAR ★</span><br/>
          RELEASED
        </div>
      </div>

      {/* 🖋️ Header */}
      <div style={{ marginBottom: '50px', borderBottom: '4px double #881337', paddingBottom: '20px', paddingRight: '110px' }}>
        <h1 style={{ margin: 0, fontSize: '32px', fontWeight: '700', letterSpacing: '-0.02em', color: '#0f172a', lineHeight: '1.1' }}>{company}</h1>
        <p style={{ margin: '8px 0 0', fontSize: '11px', color: '#e11d48', fontWeight: '700', letterSpacing: '3px', textTransform: 'uppercase' }}>OFFICIAL EXECUTIVE DE-ONBOARDING & RELIEVING PROTOCOL</p>
      </div>

      {/* 📊 Metadata */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '20px', 
        marginBottom: '40px', 
        fontSize: '12.5px', 
        borderTop: '1px solid #e2e8f0', 
        borderBottom: '1px solid #e2e8f0', 
        padding: '12px 0',
        background: '#f8fafc'
      }}>
        <div>
          <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>EXIT PIPELINE REF:</span> <span style={{ fontFamily: 'monospace', fontWeight: '700', marginLeft: '6px' }}>LOS-REL/2026/EXIT_{Math.floor(1000 + Math.random() * 9000)}</span></div>
          <div><span style={{ color: '#64748b', fontWeight: '600' }}>FINAL SEPARATION DATE:</span> <span style={{ fontWeight: '700', marginLeft: '6px', color: '#334155' }}>{end}</span></div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>CLEARANCE LEDGER:</span> <span style={{ fontWeight: '700', color: '#e11d48', marginLeft: '6px' }}>100% SUCCESSFUL</span></div>
          <div><span style={{ color: '#64748b', fontWeight: '600' }}>LIQUIDATION ARCHIVE:</span> <span style={{ fontWeight: '700', color: '#334155', marginLeft: '6px' }}>COMPLIANT DISCHARGE</span></div>
        </div>
      </div>

      {/* 📄 Content Body */}
      <div style={{ fontSize: '15.5px', lineHeight: '1.85', textAlign: 'justify', position: 'relative', zIndex: 1, padding: '0 4px' }}>
        <p style={{ marginBottom: '24px' }}>Dear <strong>{name}</strong>,</p>
        
        <p style={{ marginBottom: '20px', textIndent: '30px' }}>This system document confirms your formal exit processing from your operational responsibilities at <strong>{company}</strong>. Following the evaluation of your request, you are officially relieved of your duties as a <strong>{role}</strong>, closing out at the end of business hours on <strong>{end}</strong>.</p>
        
        <p style={{ marginBottom: '20px', textIndent: '30px' }}>The administration validates that all your pipeline architectures, software codes, asset configurations, and operational handovers have been fully signed off by your respective team leads. No systemic dependency or asset deficit remains tracked under your account matrix.</p>
        
        <p style={{ marginBottom: '35px' }}>We record our sincere gratitude for your structural engineering values during your tenure and wish you seamless execution curves in your next industry milestones.</p>

        {/* ⚖️ Inset */}
        <div style={{ 
          background: 'linear-gradient(180deg, #fafafa 0%, #fff1f2 100%)', 
          borderLeft: '4px solid #e11d48', 
          borderTop: '1px solid #e2e8f0',
          borderRight: '1px solid #e2e8f0',
          borderBottom: '1px solid #e2e8f0',
          padding: '22px 24px', 
          borderRadius: '0 6px 6px 0', 
          marginTop: '35px', 
          fontStyle: 'italic', 
          fontSize: '13.5px', 
          color: '#334155'
        }}>
          <strong style={{ color: '#881337', display: 'block', marginBottom: '8px', fontStyle: 'normal', fontSize: '11.5px', letterSpacing: '1px', fontWeight: '800' }}>⚖️ RETROACTIVE DISCHARGE metrics:</strong>
          The exit nominee remains dynamically bound to corporate intellectual data protections. Any replication, sharing, or unauthorized pipeline access to corporate architectures post-termination immediately invokes systemic recovery legal proceedings.
        </div>
      </div>

      {/* 🖋️ Signatures */}
      <div style={{ marginTop: '90px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', padding: '0 10px' }}>
        <div>
          <div style={{ borderBottom: '1px solid #64748b', height: '45px', width: '85%' }}></div>
          <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#475569' }}>Nominee Signature Receipt</p>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>Archived On File</p>
        </div>
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          <div style={{ borderBottom: '1px solid #e11d48', height: '45px', width: '85%' }}></div>
          <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#e11d48' }}>For {company}</p>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#64748b', fontWeight: '600' }}>{signatory}</p>
        </div>
      </div>

    </div>
  );
}