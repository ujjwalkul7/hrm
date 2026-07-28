import React from 'react';

export default function NDAEnterprise({ data, hideWatermark }) {
  const company = data?.companyName || "LaunchOS Corporation";
  const partyTwo = data?.fullName || "[Disclosing Party/Contractor Name]";
  const effectiveDate = data?.startDate || "[Effective Date]";
  const jurisdiction = data?.jurisdiction || "State Commercial Court Jurisdiction";
  const signatory = data?.signatoryAuthority || "Legal Counsel & Governance Board";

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
      border: '1px solid #b45309',
      borderRadius: '4px',
      boxSizing: 'border-box'
    }}>
      
      {/* 🏛️ Outer Geometric Frame Insets */}
      <div style={{ position: 'absolute', top: '12px', left: '12px', right: '12px', bottom: '12px', border: '1px solid #fde68a', pointerEvents: 'none', zIndex: 5 }}></div>
      <div style={{ position: 'absolute', top: '16px', left: '16px', right: '16px', bottom: '16px', border: '1px solid #fef3c7', pointerEvents: 'none', zIndex: 5 }}></div>
      
      {/* Top Premium Color Bar (Deep Amber/Gold Crest) */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '10px', background: 'linear-gradient(90deg, #78350f 0%, #b45309 50%, #d97706 100%)' }}></div>

      {/* 💮 Premium Security Watermark */}
      {!hideWatermark && (
        <div style={{ 
          position: 'absolute', 
          top: '52%', 
          left: '50%', 
          transform: 'translate(-50%, -50%) rotate(-28deg)', 
          fontSize: '46px', 
          color: 'rgba(254, 243, 199, 0.55)', 
          fontWeight: '900', 
          pointerEvents: 'none', 
          whiteSpace: 'nowrap', 
          letterSpacing: '12px', 
          border: '4px double rgba(252, 211, 77, 0.6)', 
          padding: '24px 40px', 
          borderRadius: '2px', 
          zIndex: 0,
          boxShadow: '0 0 0 12px rgba(254, 243, 199, 0.3)'
        }}>
          RESTRICTED MUTUAL NDA
        </div>
      )}

      {/* 🏅 Class-A Corporate Medal */}
      <div style={{ 
        position: 'absolute', 
        top: '45px', 
        right: '65px', 
        width: '85px', 
        height: '85px', 
        borderRadius: '50%', 
        border: '1px solid #b45309', 
        outline: '3px double #78350f',
        outlineOffset: '-5px',
        display: 'flex', 
        justify: 'center', 
        alignItems: 'center', 
        background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)', 
        transform: 'rotate(-4deg)', 
        boxShadow: '0 8px 20px -6px rgba(217, 119, 6, 0.15)'
      }}>
        <div style={{ fontSize: '8px', fontWeight: '800', color: '#78350f', textAlign: 'center', lineHeight: '1.3', letterSpacing: '0.5px' }}>
          LEGAL<br/>
          <span style={{ fontSize: '11px', color: '#b45309' }}>★ ENFORCED ★</span><br/>
          PROPRIETARY
        </div>
      </div>

      {/* 🖋️ Header Alignment */}
      <div style={{ marginBottom: '50px', borderBottom: '4px double #78350f', paddingBottom: '20px', paddingRight: '110px' }}>
        <h1 style={{ margin: 0, fontSize: '32px', fontWeight: '700', letterSpacing: '-0.02em', color: '#0f172a', lineHeight: '1.1' }}>{company}</h1>
        <p style={{ margin: '8px 0 0', fontSize: '11px', color: '#b45309', fontWeight: '700', letterSpacing: '3px', textTransform: 'uppercase' }}>MUTUAL NON-DISCLOSURE & PROPRIETARY COVENANT</p>
      </div>

      {/* 📊 Metadata Panel */}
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
          <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>REGISTRATION CASE:</span> <span style={{ fontFamily: 'monospace', fontWeight: '700', marginLeft: '6px' }}>NDA-ENT/2026/REG_{Math.floor(1000 + Math.random() * 9000)}</span></div>
          <div><span style={{ color: '#64748b', fontWeight: '600' }}>LOCK DATE:</span> <span style={{ fontWeight: '700', marginLeft: '6px', color: '#334155' }}>{effectiveDate}</span></div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ marginBottom: '4px' }}><span style={{ color: '#64748b', fontWeight: '600' }}>SECURITY CLASS:</span> <span style={{ fontWeight: '700', color: '#78350f', marginLeft: '6px' }}>CLASS-1 ASSET LOCK</span></div>
          <div><span style={{ color: '#64748b', fontWeight: '600' }}>STATUTORY TERMS:</span> <span style={{ fontWeight: '700', color: '#334155', marginLeft: '6px' }}>5 YEARS POST-SEPARATION</span></div>
        </div>
      </div>

      {/* 📄 Corporate Body */}
      <div style={{ fontSize: '15.5px', lineHeight: '1.85', textAlign: 'justify', position: 'relative', zIndex: 1, padding: '0 4px' }}>
        <p style={{ marginBottom: '24px' }}>This Binding Proprietary Agreement is entered into by and between <strong>{company}</strong> (hereinafter "Disclosing Party") and <strong>{partyTwo}</strong> (hereinafter "Receiving Party") to guarantee absolute containment of transactional software systems, pipeline operations, and intellectual mechanics.</p>
        
        <p style={{ marginBottom: '20px', textIndent: '30px' }}><strong>1. Definition of Confidential Matter:</strong> For purposes of this contract layout framework, any data repositories, schema files, access tokens, customer blueprints, or administrative properties shared under this node shall be classified as Protected Core Properties.</p>
        
        <p style={{ marginBottom: '20px', textIndent: '30px' }}><strong>2. Non-Disclosure Obligations:</strong> The Receiving Party agrees to preserve all such metrics with standard institutional safeguards. No assets or logic trees may be leaked, extracted, or duplicated without written authorization from the primary governance counsel.</p>
        
        {/* ⚖️ Inset Legal Block */}
        <div style={{ 
          background: 'linear-gradient(180deg, #fafafa 0%, #fdfaf2 100%)', 
          borderLeft: '4px solid #b45309', 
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
          <strong style={{ color: '#78350f', display: 'block', marginBottom: '8px', fontStyle: 'normal', fontSize: '11.5px', letterSpacing: '1px', fontWeight: '800' }}>⚖️ RECOVERY & LIQUIDATION CLAUSE (JURISDICTION):</strong>
          Any confirmed breach of this instrument automatically enables the Disclosing Party to claim statutory injunction reliefs and direct financial liquidations under the governance of <strong>{jurisdiction}</strong>, excluding general tort thresholds.
        </div>
      </div>

      {/* 🖋️ Footer Signatures */}
      <div style={{ marginTop: '90px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', padding: '0 10px' }}>
        <div>
          <div style={{ borderBottom: '1px solid #64748b', height: '45px', width: '85%' }}></div>
          <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#475569', letterSpacing: '0.3px' }}>Receiving Party Signature</p>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>Full Legal Execution</p>
        </div>
        <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          <div style={{ borderBottom: '1px solid #b45309', height: '45px', width: '85%' }}></div>
          <p style={{ margin: '8px 0 0', fontSize: '12px', fontWeight: '700', color: '#b45309', letterSpacing: '0.3px' }}>For {company}</p>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#64748b', fontWeight: '600' }}>{signatory}</p>
        </div>
      </div>

    </div>
  );
}