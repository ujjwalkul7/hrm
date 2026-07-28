import React from 'react';

export default function AppraisalEnterprise({ data, hideWatermark }) {
  const company = data?.companyName || "LaunchOS Corporation";
  const name = data?.fullName || "[Employee Name]";
  const role = data?.designation || "[Designation]";
  const updatedCtc = data?.ctc || "[Revised CTC e.g. ₹16,50,000 LPA]";
  const effectiveDate = data?.startDate || "[Effective Scaling Date]";
  const signatory = data?.signatoryAuthority || "Compensation & Benefits Committee";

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
      border: '1px solid #0f766e',
      borderRadius: '4px',
      boxSizing: 'border-box'
    }}>
      
      {/* 🏛️ Frame Insets */}
      <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', bottom: '12px', border: '1px solid #ccfbf1', pointerEvents: 'none', zIndex: 5 }}></div>
      <div style={{ position: 'absolute', top: '16px', left: '16px', right: '16px', bottom: '16px', border: '1px solid #f0fdfa', pointerEvents: 'none', zIndex: 5 }}></div>
      
      {/* Top Bar (Teal/Mint Crest) */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '10px', background: 'linear-gradient(90deg, #115e59 0%, #0f766e 50%, #14b8a6 100%)' }}></div>

      {/* 💮 Watermark */}
      {!hideWatermark && (
        <div style={{ 
          position: 'absolute', 
          top: '52%', 
          left: '50%', 
          transform: 'translate(-50%, -50%) rotate(-28deg)', 
          fontSize: '48px', 
          color: 'rgba(240, 253, 250, 0.65)', 
          fontWeight: '900', 
          pointerEvents: 'none', 
          whiteSpace: 'nowrap', 
          letterSpacing: '14px', 
          border: '4px double rgba(153, 246, 228, 0.7)', 
          padding: '24px 40px', 
          borderRadius: '2px', 
          zIndex: 0
        }}>
          COMPENSATION SCALE REVISION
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
        border: '1px solid #0f766e', 
        outline: '3px double #115e59',
        outlineOffset: '-5px',
        display: 'flex', 
        justify: 'center', 
        alignItems: 'center', 
        background: 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 100%)', 
        transform: 'rotate(6deg)', 
        boxShadow: '0 8px 20px -6px rgba(13, 148, 136, 0.15)'
      }}>
        <div style={{ fontSize: '8px', fontWeight: '800', color: '#115e59', textAlign: 'center', lineHeight: '1.3', letterSpacing: '0.5px' }}>
          PERFORMANCE<br/>
          <span style={{ fontSize: '11px', color: '#0f766e' }}>★ TOP TIER ★</span><br/>
          EVALUATED
        </div>
      </div>

      {/* 🖋️ Header */}
      <div style={{ marginBottom: '50px', borderBottom: '4px double #115e59', paddingBottom: '20px', paddingRight: '110px' }}>
        <h1 style={{ margin: 0, fontSize: '32px', fontWeight: '700', letterSpacing: '-0.02em', color: '#0f172a', lineHeight: '1.1' }}>{company}</h1>
        <p style={{ margin: '8px 0 0', fontSize: '11px', color: '#0f766e', fontWeight: '700', letterSpacing: '3px', textTransform: 'uppercase' }}>ANNUAL PERFORMANCE ASSESSMENT & COMPENSATION UPGRADE</p>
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
          <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>REVISION ID:</span> <span style={{ fontFamily: 'monospace', fontWeight: '700', marginLeft: '6px' }}>LOS-APP/2026/REV_{Math.floor(1000 + Math.random() * 9000)}</span></div>
          <div><span style={{ color: '#64748b', fontWeight: '600' }}>EFFECTIVE ON:</span> <span style={{ fontWeight: '700', marginLeft: '6px', color: '#334155' }}>{effectiveDate}</span></div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>RATING SCORE:</span> <span style={{ fontWeight: '700', color: '#0f766e', marginLeft: '6px' }}>EXCEEDS EXPECTATIONS (L5)</span></div>
          <div><span style={{ color: '#64748b', fontWeight: '600' }}>AUDIT CYCLE:</span> <span style={{ fontWeight: '700', color: '#334155', marginLeft: '6px' }}>FY 2025-2026</span></div>
        </div>
      </div>

      {/* 📄 Content Body */}
      <div style={{ fontSize: '15.5px', lineHeight: '1.85', textAlign: 'justify', position: 'relative', zIndex: 1, padding: '0 4px' }}>
        <p style={{ marginBottom: '24px' }}>Dear <strong>{name}</strong>,</p>
        
        <p style={{ marginBottom: '20px', textIndent: '30px' }}>The Executive Board and Reward Committee have evaluated your core performance mappings, architecture deliverables, and team leadership contributions over the past operational assessment window. In recognition of your stellar execution capability as a <strong>{role}</strong>, we are thrilled to process an official increment parameter update.</p>
        
        <p style={{ marginBottom: '20px', textIndent: '30px' }}>Your technical focus has systematically streamlined system production, boosting core workflows and establishing enterprise quality. Your adaptation of operational integrity benchmarks serves as an industry model within our structural ecosystem.</p>
        
        <p style={{ marginBottom: '24px' }}><strong>New Remuneration Bracket:</strong> Effective on the specified lock date, your gross annualized Total Cost to Company (CTC) scale is officially upgraded to <strong style={{ color: '#0f766e' }}>{updatedCtc}</strong>. All subsequent tracking allocations and benefit revisions will automatically update inside your ledger mapping portals.</p>

        {/* ⚖️ Inset Frame */}
        <div style={{ 
          background: 'linear-gradient(180deg, #fafafa 0%, #f2fbf9 100%)', 
          borderLeft: '4px solid #0f766e', 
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
          <strong style={{ color: '#115e59', display: 'block', marginBottom: '8px', fontStyle: 'normal', fontSize: '11.5px', letterSpacing: '1px', fontWeight: '800' }}>⚖️ COMPENSATION PROTOCOL DIRECTIVE:</strong>
          This revision is strictly personal and subject to our absolute wage-confidentiality policies. Any external pipeline exposure or disclosure of financial structures will breach compliance regulations, rendering this upgrade void.
        </div>
      </div>

      {/* 🖋️ Sign-off Block */}
      <div style={{ marginTop: '90px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', padding: '0 10px' }}>
        <div>
          <div style={{ borderBottom: '1px solid #64748b', height: '45px', width: '85%' }}></div>
          <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#475569' }}>Acknowledged By Employee</p>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>Secure Timestamp Seal</p>
        </div>
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          <div style={{ borderBottom: '1px solid #0f766e', height: '45px', width: '85%' }}></div>
          <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#0f766e' }}>For {company}</p>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#64748b', fontWeight: '600' }}>{signatory}</p>
        </div>
      </div>

    </div>
  );
}