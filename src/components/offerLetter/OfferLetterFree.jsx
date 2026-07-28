import React from 'react';

export default function OfferLetterFree({ data, hideWatermark }) {
  return (
    <div style={{ background: '#fff', padding: '40px', minHeight: '650px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', position: 'relative', fontFamily: 'serif', color: '#334155', lineHeight: '1.6' }}>
      {!hideWatermark && (
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-30deg)', fontSize: '40px', color: 'rgba(241,245,249,0.9)', fontWeight: 'bold', pointerEvents: 'none', letterSpacing: '4px', zIndex: 0 }}>
          LAUNCHOS STANDARD PLATFORM
        </div>
      )}
      <div style={{ borderBottom: '1px solid #cbd5e1', paddingBottom: '12px', marginBottom: '24px' }}>
        <h2 style={{ margin: 0, color: '#1e293b' }}>{data.companyName || 'Company Identity'}</h2>
        <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#64748b' }}>Standard Free Plain Document Generation Template</p>
      </div>
      <p style={{ fontSize: '14px', textAlign: 'right' }}>Date: {new Date().toLocaleDateString()}</p>
      <p style={{ fontSize: '15px' }}>Dear <strong>{data.fullName || '[Candidate Name]'}</strong>,</p>
      <p style={{ fontSize: '15px' }}>We are pleased to offer you employment for the position of <strong>{data.designation || '[Job Title]'}</strong>. Your gross package value will compute to <strong>{data.ctc || '[CTC Amount]'}</strong> annually.</p>
      <p style={{ fontSize: '15px' }}>Your onboarding track will execute formally on <strong>{data.startDate || '[Effective Date]'}</strong>.</p>
      <div style={{ marginTop: '80px', fontSize: '15px' }}>
        <p>Regards,</p>
        <p style={{ marginTop: '20px', fontWeight: 'bold' }}>Human Resources Team</p>
      </div>
    </div>
  );
}