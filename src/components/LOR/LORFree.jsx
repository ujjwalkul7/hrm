import React from 'react';

export default function LORFree({ data, hideWatermark }) {
  return (
    <div style={{ background: '#fff', padding: '50px 45px', minHeight: '842px', position: 'relative', fontFamily: 'system-ui, sans-serif', fontSize: '14px', color: '#334155', lineHeight: '1.6' }}>
      {!hideWatermark && <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(-25deg)', fontSize: '40px', color: '#fff5f5', fontWeight: '900', zIndex: 0 }}>LAUNCHOS LOR</div>}
      
      <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '15px', marginBottom: '30px' }}>
        <h3 style={{ margin: 0, color: '#be185d', fontSize: '20px' }}>{data.companyName}</h3>
      </div>

      <p style={{ textAlign: 'right' }}><strong>Date:</strong> {data.startDate || '06-07-2026'}</p>
      <p style={{ fontWeight: '700', color: '#0f172a', marginTop: '20px' }}>TO WHOMSOEVER IT MAY CONCERN</p>

      <p style={{ marginTop: '20px' }}>
        I am writing this to enthusiastically recommend <strong>{data.fullName || 'The Candidate'}</strong> for prospective roles. They worked with us as a <strong>{data.designation || 'Team Member'}</strong> and continuously demonstrated strong execution ownership.
      </p>
      <p>
        During their stay, their focus on development frameworks and collaborative problem-solving was highly valuable to our product tracks. They hold excellent communication traits.
      </p>
      <p>We wish them the absolute best in their next professional destination.</p>

      <div style={{ marginTop: '80px' }}>
        <p style={{ margin: 0 }}>Sincerely,</p>
        <p style={{ margin: '5px 0 0', fontWeight: '700', color: '#0f172a' }}>{data.signatoryAuthority}</p>
      </div>
    </div>
  );
}