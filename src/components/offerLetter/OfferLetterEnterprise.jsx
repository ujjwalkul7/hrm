import React from 'react';

export default function OfferLetterEnterprise({ data, hideWatermark }) {
  // Safe Fallbacks to prevent rendering empty fields
  const company = data?.companyName || "LaunchOS Corporation";
  const name = data?.fullName || "[Candidate Name]";
  const role = data?.designation || "[Designation]";
  const ctcScale = data?.ctc || "[Compensation scale e.g. ₹12,00,000 LPA]";
  const start = data?.startDate || "[Joining Date]";
  const notice = data?.noticePeriod || "30 Days";
  const signatory = data?.signatoryAuthority || "Human Resources & Corporate Governance Team";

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
      border: '1px solid #94a3b8',
      borderRadius: '4px'
    }}>
      
      {/* 🏛️ Elite Outer Geometric Frame Insets */}
      <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', bottom: '12px', border: '1px solid #e2e8f0', pointerEvents: 'none', zIndex: 5 }}></div>
      <div style={{ position: 'absolute', top: '16px', left: '16px', right: '16px', bottom: '16px', border: '1px solid #f1f5f9', pointerEvents: 'none', zIndex: 5 }}></div>
      
      {/* Top Premium Color Bar (Deep Ruby Crest) */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '10px', background: 'linear-gradient(90deg, #9f1239 0%, #be123c 50%, #e11d48 100%)' }}></div>

      {/* 💮 Premium Security Guilloché Pattern Watermark */}
      {!hideWatermark && (
        <div style={{ 
          position: 'absolute', 
          top: '52%', 
          left: '50%', 
          transform: 'translate(-50%, -50%) rotate(-28deg)', 
          fontSize: '52px', 
          color: 'rgba(254, 242, 242, 0.65)', 
          fontWeight: '900', 
          pointerEvents: 'none', 
          whiteSpace: 'nowrap', 
          letterSpacing: '14px', 
          border: '4px double rgba(254, 226, 226, 0.8)', 
          padding: '24px 40px', 
          borderRadius: '2px', 
          zIndex: 0,
          boxShadow: '0 0 0 12px rgba(254, 242, 242, 0.4)'
        }}>
          OFFICIAL ENTERPRISE
        </div>
      )}

      {/* 🏅 Class-A Corporate Embossed Medal representation */}
      <div style={{ 
        position: 'absolute', 
        top: '45px', 
        right: '65px', 
        width: '85px', 
        height: '85px', 
        borderRadius: '50%', 
        border: '1px solid #f59e0b', 
        outline: '3px double #d97706',
        outlineOffset: '-5px',
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)', 
        transform: 'rotate(-5deg)', 
        boxShadow: '0 8px 20px -6px rgba(217, 119, 6, 0.15)'
      }}>
        <div style={{ fontSize: '8px', fontWeight: '800', color: '#b45309', textAlign: 'center', lineHeight: '1.3', letterSpacing: '0.5px' }}>
          CORPORATE<br/>
          <span style={{ fontSize: '11px', color: '#78350f' }}>★ VERIFIED ★</span><br/>
          COMPLIANCE
        </div>
      </div>

      {/* 🖋️ Header Structural Alignment */}
      <div style={{ marginBottom: '50px', borderBottom: '4px double #9f1239', paddingBottom: '20px', paddingRight: '110px' }}>
        <h1 style={{ margin: 0, fontSize: '32px', fontWeight: '700', letterSpacing: '-0.02em', color: '#0f172a', lineHeight: '1.1' }}>{company}</h1>
        <p style={{ margin: '8px 0 0', fontSize: '11px', color: '#be123c', fontWeight: '700', letterSpacing: '3px', textTransform: 'uppercase' }}>OFFER OF EMPLOYMENT & EXECUTIVE CONTRACT</p>
      </div>

      {/* 📊 High-end Double Column Metadata Panel */}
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
          <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>DOCUMENT REF:</span> <span style={{ fontFamily: 'monospace', fontWeight: '700', marginLeft: '6px' }}>LOS-ENT/2026/EXEC_{role.toUpperCase().replace(/[^A-Z]/g, '')}</span></div>
          <div><span style={{ color: '#64748b', fontWeight: '600' }}>ISSUED ON:</span> <span style={{ fontWeight: '700', marginLeft: '6px', color: '#334155' }}>{new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>SECURITY STATUS:</span> <span style={{ fontWeight: '700', color: '#be123c', marginLeft: '6px' }}>STRICTLY CONFIDENTIAL</span></div>
          <div><span style={{ color: '#64748b', fontWeight: '600' }}>GOVERNANCE LEVEL:</span> <span style={{ fontWeight: '700', color: '#334155', marginLeft: '6px' }}>TIER-1 ARCHITECTURE</span></div>
        </div>
      </div>

      {/* 📄 Elegant Corporate Body Mechanics */}
      <div style={{ fontSize: '15.5px', lineHeight: '1.85', textAlign: 'justify', position: 'relative', zIndex: 1, padding: '0 4px' }}>
        <p style={{ marginBottom: '24px' }}>Dear <strong>{name}</strong>,</p>
        
        <p style={{ marginBottom: '20px', textIndent: '30px' }}>Following our exhaustive evaluations and technical alignments, we are deeply pleased to extend this formal offer of employment for you to join the core executive ecosystem at <strong>{company}</strong>. Our panel recognizes your outstanding track record, architectural depth, and structural engineering expertise as pivotal assets for our next generation deployment strategies.</p>
        
        <p style={{ marginBottom: '20px' }}>Under the terms of this contractual protocol, you shall be securely instated into the corporate ecosystem as the <strong>{role}</strong>. In this capacity, your operations, administrative alignment, and strategic ownership metrics will initialize on your official start date, locked for <strong>{start}</strong>.</p>
        
        <p style={{ marginBottom: '20px' }}><strong>Remuneration Framework:</strong> Your gross annual Cost to Company (CTC) structure is established at a locked valuation scale of <strong>{ctcScale}</strong>. This financial footprint encompasses all base parameters, executive allowances, performance mappings, and insurance matrices, fully detailed inside your corporate benefits charter.</p>
        
        <p style={{ marginBottom: '24px' }}><strong>Separation Protocols:</strong> To ensure business continuity, infrastructure stability, and complete workflow handovers, this tenure requires a mandatory mutual notice cycle configuration of <strong>{notice}</strong> prior to any separation operations.</p>

        <p style={{ marginBottom: '35px' }}>Kindly review the strict corporate compliance metrics detailed below. Your signature onto this execution map serves as full legal consensus to the operational frameworks of the organization.</p>

        {/* ⚖️ Enterprise Legal Inset Block */}
        <div style={{ 
          background: 'linear-gradient(180deg, #fafafa 0%, #f8fafc 100%)', 
          borderLeft: '4px solid #be123c', 
          borderTop: '1px solid #e2e8f0',
          borderRight: '1px solid #e2e8f0',
          borderBottom: '1px solid #e2e8f0',
          padding: '22px 24px', 
          borderRadius: '0 6px 6px 0', 
          marginTop: '35px', 
          fontStyle: 'italic', 
          fontSize: '13.5px', 
          color: '#334155', 
          boxShadow: '0 4px 12px -8px rgba(0,0,0,0.05)'
        }}>
          <strong style={{ color: '#9f1239', display: 'block', marginBottom: '8px', fontStyle: 'normal', fontSize: '11.5px', letterSpacing: '1px', fontWeight: '800' }}>⚖️ COMPLIANCE FRAMEWORK SECTION 14-B (ENTERPRISE):</strong>
          {data?.customClause || 'The contract nominee assumes full fiduciary accountability regarding absolute non-disclosure protocols, asset containment, and active intellectual property security. Any unauthorized data extraction, pipeline misconfigurations, or asset leakage will instantly void this offer and trigger systemic operational liabilities under standard commercial jurisdiction regulations.'}
        </div>
      </div>

      {/* 🖋️ Footer Signature Block */}
      <div style={{ marginTop: '90px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', padding: '0 10px' }}>
        <div>
          <div style={{ borderBottom: '1px solid #64748b', height: '45px', width: '85%' }}></div>
          <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#475569', letterSpacing: '0.3px' }}>Authorized Candidate Signature</p>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>Date of Acceptance</p>
        </div>
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          <div style={{ borderBottom: '1px solid #be123c', height: '45px', width: '85%' }}></div>
          <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#be123c', letterSpacing: '0.3px' }}>For {company}</p>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#64748b', fontWeight: '600' }}>{signatory}</p>
        </div>
      </div>

    </div>
  );
}