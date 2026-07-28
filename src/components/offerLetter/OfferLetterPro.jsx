import React from 'react';

function OfferLetterPro({ data, hideWatermark }) {
  const company = data?.companyName || 'LaunchOS Tech Pvt. Ltd.';
  const name = data?.fullName || '[Candidate Name]';
  const role = data?.designation || '[Job Title]';
  const ctcValue = data?.ctc || '[CTC Value e.g. ₹12,00,000 LPA]';
  const effectiveDate = data?.startDate || '[Joining Date]';
  const esopAllocation = data?.esopShares || '2,500 Equity Stock Options';
  const signatory = data?.signatoryAuthority || 'Talent Acquisition Team';

  return (
    <div style={{ 
      background: '#ffffff', 
      padding: '55px 50px', 
      minHeight: '800px', 
      boxShadow: '0 15px 35px -10px rgba(79, 70, 229, 0.08), 0 0 1px 1px rgba(79, 70, 229, 0.05)', 
      position: 'relative', 
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', 
      color: '#334155', 
      overflow: 'hidden',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      boxSizing: 'border-box'
    }}>
      
      {/* Premium Indigo High-End Tech Accent Line */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '6px', background: 'linear-gradient(90deg, #4f46e5 0%, #6366f1 50%, #818cf8 100%)' }}></div>
      
      {/* Modern Diagonal Clean Watermark */}
      {!hideWatermark && (
        <div style={{ 
          position: 'absolute', 
          top: '55%', 
          left: '50%', 
          transform: 'translate(-50%, -50%) rotate(-25deg)', 
          fontSize: '44px', 
          color: '#f8fafc', 
          fontWeight: '900', 
          pointerEvents: 'none', 
          whiteSpace: 'nowrap', 
          letterSpacing: '8px', 
          zIndex: 0,
          opacity: 0.85,
          border: '3px dashed #f1f5f9',
          padding: '12px 24px',
          borderRadius: '8px'
        }}>
          GROWTH PRO SUITE
        </div>
      )}

      {/* Modern Grid Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '35px', position: 'relative', zIndex: 1 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '26px', fontWeight: '800', letterSpacing: '-0.03em', color: '#4f46e5' }}>{company}</h1>
          <p style={{ margin: '4px 0 0', fontSize: '11px', color: '#6366f1', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px' }}>OFFER OF EMPLOYMENT</p>
        </div>
        <div style={{ textAlign: 'right', background: 'rgba(79, 70, 229, 0.06)', border: '1px solid rgba(79, 70, 229, 0.15)', padding: '6px 14px', borderRadius: '30px' }}>
          <span style={{ fontSize: '11px', fontWeight: '700', color: '#4f46e5', letterSpacing: '0.5px' }}>✓ PRO TIER VERIFIED</span>
        </div>
      </div>

      {/* Structured Modern Metadata Box */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '16px', 
        background: '#f8fafc', 
        padding: '14px 18px', 
        borderRadius: '8px', 
        marginBottom: '35px', 
        fontSize: '12.5px', 
        border: '1px solid #f1f5f9' 
      }}>
        <div><span style={{ color: '#64748b', fontWeight: '600' }}>OFFER REFERENCE:</span> <span style={{ fontFamily: 'monospace', fontWeight: '700', color: '#1e293b', marginLeft: '4px' }}>LOS-PRO/2026/TX92</span></div>
        <div style={{ textAlign: 'right' }}><span style={{ color: '#64748b', fontWeight: '600' }}>DATE OF ISSUE:</span> <strong style={{ color: '#1e293b', marginLeft: '4px' }}>{new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}</strong></div>
      </div>

      {/* Clean Tech Content Viewport */}
      <div style={{ position: 'relative', zIndex: 1, fontSize: '15px', lineHeight: '1.75', color: '#475569' }}>
        <p style={{ marginBottom: '20px' }}>Dear <strong style={{ color: '#0f172a', fontSize: '16px' }}>{name}</strong>,</p>
        
        <p style={{ marginBottom: '16px' }}>We are thrilled to extend an official offer to join us at <strong>{company}</strong>. After reviewing your background and interacting with you during our interview cycles, our team is confident that your talent, drive, and technical capabilities will play a significant role in scaling our core products and ecosystem.</p>
        
        <p style={{ marginBottom: '16px' }}>Should you accept this offer, your role will be designated as <strong>{role}</strong>. Your official onboarding timeline and day-one alignment parameters are scheduled to begin on <strong>{effectiveDate}</strong>.</p>
        
        <p style={{ marginBottom: '24px' }}><strong>Compensation Profile:</strong> Your gross annual Total Remuneration package (Cost to Company) is fixed at <strong style={{ color: '#4f46e5', fontWeight: '700' }}>{ctcValue}</strong>. This includes your basic salary structure, allocations, and corporate benefits, detailed thoroughly in the subsequent annexures.</p>

        {/* Premium Stock/ESOP Callout Card */}
        <div style={{ 
          background: 'linear-gradient(135deg, #f5f3ff 0%, #f0fdfa 100%)', 
          borderLeft: '4px solid #4f46e5', 
          padding: '20px', 
          borderRadius: '0 8px 8px 0', 
          margin: '30px 0', 
          boxShadow: '0 4px 12px -5px rgba(79, 70, 229, 0.05)',
          borderTop: '1px solid rgba(79, 70, 229, 0.05)',
          borderRight: '1px solid rgba(79, 70, 229, 0.05)',
          borderBottom: '1px solid rgba(79, 70, 229, 0.05)'
        }}>
          <h4 style={{ margin: '0 0 6px 0', color: '#4f46e5', fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>🎯</span> Equity Incentives & ESOP Framework
          </h4>
          <p style={{ margin: 0, fontSize: '13.5px', color: '#334155', lineHeight: '1.6' }}>
            In addition to your cash components, you are eligible to receive an allocation of <strong>{esopAllocation}</strong>. These units will be granted subject to board approval and will follow our standard 4-year vesting schedule with a 1-year cliff to maximize long-term wealth compounding.
          </p>
        </div>

        <p style={{ marginBottom: '16px' }}>To confirm your acceptance, please sign and return a scanned copy of this document within the specified timeline. We are looking forward to building something massive together.</p>
      </div>

      {/* Modern Bottom Sign-off Component */}
      <div style={{ marginTop: '70px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '1px solid #f1f5f9', paddingTop: '24px', position: 'relative', zIndex: 1 }}>
        <div>
          <div style={{ width: '140px', height: '40px', borderBottom: '2px dashed #cbd5e1', marginBottom: '6px' }}></div>
          <p style={{ margin: 0, fontSize: '13px', fontWeight: '700', color: '#0f172a' }}>Candidate Signature Acceptance</p>
          <p style={{ margin: '2px 0 0', fontSize: '11px', color: '#94a3b8' }}>Date</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <p style={{ margin: 0, fontSize: '11px', color: '#64748b', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Issued Authority</p>
          <p style={{ margin: '4px 0 0', fontSize: '14px', fontWeight: '700', color: '#4f46e5' }}>{company}</p>
          <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#64748b', fontWeight: '500' }}>{signatory}</p>
        </div>
      </div>
    </div>
  );
}

export default OfferLetterPro;